
const Warranty = require("../models/products/warranty");

const createWarranty = async (req, res) => {
    try {
      const warranty = new Warranty({
        productId: req.body.productId,
        userId: req.body.userId,
        warrantyProvider: req.body.warrantyProvider,
        startDate: req.body.startDate,
        duration: req.body.duration,
        durationUnit: req.body.durationUnit,
        expiryDate: req.body.expiryDate,
        status: req.body.status,
        receiptUrl: req.body.receiptUrl
      });
      const newWarranty = await warranty.save();

        res.status(201).json(newWarranty);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getAllWarranties = async (req, res) => {
    try {
        const warranties = await Warranty.find();
        res.json(warranties);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getWarrantyById = async (req, res) => {
    try {
        const warranty = await Warranty.findById(req.params.id);
        if (!warranty) {
            return res.status(404).json({ message: "Warranty not found" });
        }
        res.json(warranty);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateWarranty = async (req, res) => {
    try {
        const warranty = await Warranty.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!warranty) {
            return res.status(404).json({ message: "Warranty not found" });
        }
        Object.assign(warranty, req.body);
        const updatedWarranty = await warranty.save();
        res.json(updatedWarranty);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteWarranty = async (req, res) => {
    try {
        const warranty = await Warranty.findByIdAndDelete(req.params.id);
        if (!warranty) {
            return res.status(404).json({ message: "Warranty not found" });
        }
        res.json({ message: "Warranty deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    createWarranty,
    getAllWarranties,
    getWarrantyById,
    updateWarranty,
    deleteWarranty
};