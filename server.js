const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const routeAppareil = require('./routes/appareil.route');
const cors = require("cors");

const app = express();

app.use(cors());

// Middleware pour parser les requêtes JSON
app.use(express.json());

// Servir les fichiers statiques (par exemple, le build Angular)
app.use(express.static(path.join(__dirname, 'public')));

// Connexion à MongoDB Atlas
mongoose.connect('mongodb://localhost:27017/appareilsDB')
    .then(() => console.log('Connexion à MongoDB réussie !'))
    .catch(() => console.log('Connexion à MongoDB échouée !'));

// Utilisation des routes pour les appareils
app.use('/api/appareils', routeAppareil);

// Lancer le serveur
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Serveur en écoute sur le port ${PORT}...`);
});