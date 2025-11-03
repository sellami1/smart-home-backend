const fs = require('fs');
const path = require('path');

const LOG_DIR = process.env.LOG_DIR || path.join(__dirname, '..', 'logs');
const LOG_FILE = process.env.LOG_FILE || path.join(LOG_DIR, 'access.log');

// Ensure log directory exists
try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
} catch (err) {
    console.error('Failed to create log directory', err);
}

// Use a single append stream (non-blocking writes)
const stream = fs.createWriteStream(LOG_FILE, { flags: 'a', encoding: 'utf8' });

function safeJson(obj) {
    try { return JSON.stringify(obj); } catch (e) { return JSON.stringify({ toString: String(obj) }); }
}

function redact(obj, redactFields = ['password', 'authorization', 'token']) {
    // shallow clone and remove sensitive keys from body or headers
    if (!obj || typeof obj !== 'object') return obj;
    const out = Array.isArray(obj) ? obj.map(item => redact(item, redactFields)) : { ...obj };
    for (const k of Object.keys(out)) {
        const lower = k.toLowerCase();
        if (redactFields.includes(lower) || redactFields.includes(k)) {
            out[k] = '[REDACTED]';
        } else if (typeof out[k] === 'object' && out[k] !== null) {
            out[k] = redact(out[k], redactFields);
        }
    }
    return out;
}

module.exports = function fileRequestLogger(options = {}) {
    console.log("Begin logging...");
    const {
        fileStream = stream,
        redactFields = ['password', 'authorization', 'token'],
        skip = (req) => false, // function(req) to skip logging some paths
    } = options;

    return function (req, res, next) {
        if (skip(req)) return next();

        const start = Date.now();
        const { method, originalUrl: url, headers, params, query } = req;
        const ip = req.ip || req.connection?.remoteAddress || (headers['x-forwarded-for'] || '').split(',')[0] || null;
        const userAgent = headers['user-agent'] || null;

        // Extract user identity (prefer req.user)
        function extractUser() {
            if (req.user && typeof req.user === 'object') {
                // pick common fields
                const { id, _id, name, email } = req.user;
                return { id: id || _id || null, name: name || null, email: email || null };
            }
            const id = req.header('x-user-id') || req.header('x-user') || null;
            const name = req.header('x-user-name') || req.header('x-user-fullname') || null;
            const email = req.header('x-user-email') || null;
            if (id || name || email) return { id, name, email };
            return null;
        }

        const user = extractUser();

        // wait until response finished to capture status and duration
        res.on('finish', () => {
            const duration = Date.now() - start;
            const statusCode = res.statusCode;

            const logEntry = {
                timestamp: new Date().toISOString(),
                level: statusCode >= 500 ? 'error' : statusCode >= 400 ? 'warn' : 'info',
                message: `${method} ${url}`,
                method,
                url,
                params: params || {},
                query: query || {},
                body: redact(req.body, redactFields) || null,
                statusCode,
                ip,
                userAgent,
                user, // possibly null
                durationMs: duration,
                meta: {
                    // don't store raw auth headers
                    headers: {
                        authorization: headers.authorization ? '[REDACTED]' : undefined,
                    }
                }
            };

            const line = safeJson(logEntry) + '\n';
            // Non-blocking write
            fileStream.write(line, 'utf8', (err) => {
                if (err) console.error('Failed to write log', err);
            });
        });

        next();
    };
};
