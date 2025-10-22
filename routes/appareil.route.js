const express = require('express');
const router = express.Router();
const Appareil = require('../models/appareil.model');

// Lister tous les appareils
router.get('/', (req, res) => {
    Appareil.find()
        .then((appareils) => res.status(200).json(appareils))
        .catch((error) => res.status(400).json({ error }));
});

// Allumer un appareil spécifique par ID
router.put('/:id/allumer', (req, res) => {
    Appareil.findById(req.params.id)
        .then((appareil) => {
            if (!appareil) return res.status(404).json({ error: 'Appareil non trouvé' });
            appareil.status = 'Allumé';
            return appareil.save();
        })
        .then((updatedAppareil) => res.status(200).json(updatedAppareil))
        .catch((error) => res.status(400).json({ error }));
});

// Éteindre un appareil spécifique par ID
router.put('/:id/eteindre', (req, res) => {
    Appareil.findById(req.params.id)
        .then((appareil) => {
            if (!appareil) return res.status(404).json({ error: 'Appareil non trouvé' });
            appareil.status = 'Éteint';
            return appareil.save();
        })
        .then((updatedAppareil) => res.status(200).json(updatedAppareil))
        .catch((error) => res.status(400).json({ error }));
});

module.exports = router;