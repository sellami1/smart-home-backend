A small, secure, and extendable REST API to manage smart home devices (CRUD). Built with Express, Mongoose (MongoDB), and sensible defaults for production-ready features such as security headers, request logging and basic rate-limiting.

---

## Table of Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Requirements](#requirements)
- [Environment variables](#environment-variables)
- [Installation](#installation)
- [Running the server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Example `curl` requests](#example-curl-requests)
- [Project structure](#project-structure)
- [Extending this project](#extending-this-project)
- [Security & production notes](#security--production-notes)
- [License](#license)

---

## Features

- Create / Read / Update / Delete devices
- Device model: `name` (string), `status` (boolean)
- Dedicated endpoint to update device status (`PATCH /api/devices/:id/status`)
- Input validation via Mongoose schema and basic request checks
- Helmet for security headers, CORS, request logging (morgan)
- Basic IP rate limiting
- Clear error handling middleware


## Tech stack

- Node.js / Express
- MongoDB (Mongoose)
- Helmet, CORS, morgan, express-rate-limit


## Requirements

- Node.js >= 16
- npm (or yarn)
- MongoDB (local or Atlas connection URI)


## Environment variables

Copy `.env.example` to `.env` and update values:

```
MONGODB_URI=mongodb://localhost:27017/smarthome
PORT=3000
```


## Installation

```bash
# clone repository (if not already)
# cd into repo
npm install
```


## Running the server

Development (with nodemon):

```bash
npm run dev
```

Production:

```bash
npm start
```

Server will listen on `PORT` (default `3000`).


## API Endpoints

Base URL: `http://localhost:3000/api/devices`

- `POST /api/devices`
  - Create a device.
  - Body: `{ "name": "Lamp", "status": true }` (status optional)
  - Response: created device JSON (201)

- `GET /api/devices`
  - List all devices.
  - Response: array of devices (200)

- `PUT /api/devices/:id`
  - Update device fields (name, status, ...).
  - Body: any updatable fields. Returns updated document (200).

- `PATCH /api/devices/:id/status`
  - Update only the `status` boolean.
  - Body: `{ "status": true }` or `{ "status": false }`.
  - Response: updated device (200).

- `DELETE /api/devices/:id`
  - Delete a device by ID.
  - Response: `{ message: 'Device deleted', id: '<id>' }` (200)


## Example `curl` requests

Create device:

```bash
curl -X POST http://localhost:3000/api/devices \
  -H "Content-Type: application/json" \
  -d '{"name":"Bedroom Lamp","status":false}'
```

List devices:

```bash
curl http://localhost:3000/api/devices
```

Toggle status (PATCH):

```bash
curl -X PATCH http://localhost:3000/api/devices/<id>/status \
  -H "Content-Type: application/json" \
  -d '{"status":true}'
```

Update device (PUT):

```bash
curl -X PUT http://localhost:3000/api/devices/<id> \
  -H "Content-Type: application/json" \
  -d '{"name":"New name","status":false}'
```

Delete device:

```bash
curl -X DELETE http://localhost:3000/api/devices/<id>
```


## Project structure

```
├── package.json
├── .env.example
├── README.md
├── src
│   ├── index.js               # app entry point
│   ├── models
│   │   └── device.js          # Mongoose model
│   ├── controllers
│   │   └── deviceController.js
│   ├── routes
│   │   └── deviceRoutes.js
│   └── middleware
│       └── errorHandler.js
```


## Extending this project

Possible improvements:

- Add authentication (JWT) and per-user device ownership
- Add real-time updates with Socket.IO or WebSockets so UIs receive live status changes
- Add input validation with `celebrate` / `Joi` or `zod`
- Add unit & integration tests (Jest, Supertest)
- TypeScript rewrite for stronger typings
- Add Dockerfile and docker-compose for local development with MongoDB


## Security & production notes

- Use a secure MongoDB connection string (username/password) and restrict access with IP whitelisting or VPC when using Atlas
- Set `NODE_ENV=production` and run behind a process manager (pm2/systemd)
- Consider stronger rate-limiting and request validation for public deployments
- Use HTTPS (TLS) and consider adding logging aggregation & monitoring (e.g. Sentry/Datadog)


## License

No License