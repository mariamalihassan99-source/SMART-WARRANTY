
const Maintenance = require("../models/products/maintenance");



/// Create Maintenance Record

const createMaintenance = async (req, res) => {
    try {
        const maintenance = new Maintenance(req.body);
        await maintenance.save();
        res.status(201).json(maintenance);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/// Get All Maintenance Records

const getAllMaintenance = async (req, res) => {
    try {
const maintenanceRecords = await Maintenance.find().populate("productId");        res.status(200).json(maintenanceRecords);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/// Get Maintenance Record by ID

const getMaintenanceById = async (req, res) => {
    try {
        const maintenance = await Maintenance.findById(req.params.id);
        if (!maintenance) {
            return res.status(404).json({ error: "Maintenance record not found" });
        }
        res.status(200).json(maintenance);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/// Update Maintenance Record

const updateMaintenance = async (req, res) => {
    try {
        const maintenance = await Maintenance.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!maintenance) {
            return res.status(404).json({ error: "Maintenance record not found" });
        }
        res.status(200).json(maintenance);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

/// Delete Maintenance Record

const deleteMaintenance = async (req, res) => {
    try {
        const maintenance = await Maintenance.findByIdAndDelete(req.params.id);
        if (!maintenance) {
            return res.status(404).json({ error: "Maintenance record not found" });
        }
        res.status(200).json({ message: "Maintenance record deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createMaintenance,
    getAllMaintenance,
    getMaintenanceById,
    updateMaintenance,
    deleteMaintenance,
};