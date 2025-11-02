const mongoose = require("mongoose");
const Appareil = require("../models/appareil.model");

// Create appareil
exports.createAppareil = async (req, res, next) => {
    try {
        const { name, status } = req.body;
        if (!name) return res.status(400).json({ message: 'Name is required' });

        const appareil = new Appareil({ name, status });
        const saved = await appareil.save();
        res.status(201).json(saved);
    } catch (err) {
        next(err);
    }
};

// Read: list appareils
exports.getAppareils = async (req, res, next) => {
    try {
        const appareils = await Appareil.find().sort({ createdAt: -1 });
        res.json(appareils);
    } catch (err) {
        next(err);
    }
};

// Update name
exports.updateAppareilName = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid id' })

        const updates = req.body;
        const appareil = await Appareil.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        if (!appareil) return res.status(404).json({ message: 'Device not found' });
        res.json(appareil);
    } catch (err) {
        next(err);
    }
};

// Update only status (endpoint for toggling / quick update)
exports.updateStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid id' });

        const { status } = req.body;
        if (typeof status !== 'boolean') return res.status(400).json({ message: 'Status must be boolean' });

        const appareil = await Appareil.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });
        if (!appareil) return res.status(404).json({ message: 'Device not found' });
        res.json(appareil);
    } catch (err) {
        next(err);
    }
};

// Delete appareil
exports.deleteAppareil = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid id' });

        const appareil = await Appareil.findByIdAndDelete(id);
        if (!appareil) return res.status(404).json({ message: 'Appareil not found' });
        res.json({ message: 'Appareil deleted', id: appareil._id });
    } catch (err) {
        next(err);
    }
};