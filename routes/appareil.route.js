const express = require("express");
const router = express.Router();
const controller = require("../controllers/appareil.controller");

// Create a appareil
router.post('/', controller.createAppareil);


// Get all appareils
router.get('/', controller.getAppareils);


// Update appareil's name
router.patch('/:id', controller.updateAppareilName);


// Update only status
router.patch('/:id/status', controller.updateStatus);


// Delete appareil
router.delete('/:id', controller.deleteAppareil);


module.exports = router;