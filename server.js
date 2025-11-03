const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const routeAppareil = require('./routes/appareil.route');
const cors = require("cors");
const dotenv = require('dotenv');
const fileRequestLogger = require('./middlewares/fileRequestLogger');

dotenv.config(); // reads .env into process.env

const app = express();

// Middleware pour parser les requêtes JSON
app.use(express.json());
app.use(cors());

// Servir les fichiers statiques (par exemple, le build Angular)
app.use(express.static(path.join(__dirname, 'public')));

// Connexion à MongoDB Atlas
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connexion à MongoDB réussie !'))
    .catch(() => console.log('Connexion à MongoDB échouée !'));

// Attach file logger (place before routes)
app.use(fileRequestLogger({
    // optional: pass options here
    // redactFields: ['password','secret'],
}));

// Utilisation des routes pour les appareils
app.use('/api/appareils', routeAppareil);

// Lancer le serveur
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Serveur en écoute sur le port ${PORT}...`);
});