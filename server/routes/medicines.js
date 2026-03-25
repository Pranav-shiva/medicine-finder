const express = require("express");
const router = express.Router();
const Medicine = require("../models/Medicine");

// GET /api/medicines/search?name=xyz
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;
    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Please provide a medicine name." });
    }

    const medicine = await Medicine.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    });

    if (!medicine) {
      return res.status(404).json({ error: "Medicine not found." });
    }

    res.json(medicine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// GET /api/medicines/all
router.get("/all", async (req, res) => {
  try {
    const medicines = await Medicine.find().sort({ name: 1 });
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// GET /api/medicines/categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Medicine.distinct("category");
    res.json(categories.sort());
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// POST /api/medicines/add
router.post("/add", async (req, res) => {
  try {
    const { name, category, description, alternatives, sideEffects } = req.body;

    if (!name || !category) {
      return res.status(400).json({ error: "Name and category are required." });
    }

    // Check if already exists
    const existing = await Medicine.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    });
    if (existing) {
      return res.status(409).json({ error: "Medicine already exists." });
    }

    const altArray = Array.isArray(alternatives)
      ? alternatives
      : (alternatives || "")
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean);

    const sideArray = Array.isArray(sideEffects)
      ? sideEffects
      : (sideEffects || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const medicine = new Medicine({
      name: name.trim(),
      category: category.trim(),
      description: (description || "").trim(),
      alternatives: altArray,
      sideEffects: sideArray,
    });

    await medicine.save();
    res.status(201).json({ message: "Medicine added successfully.", medicine });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// PUT /api/medicines/:id
router.put("/:id", async (req, res) => {
  try {
    const { name, category, description, alternatives, sideEffects } = req.body;

    const altArray = Array.isArray(alternatives)
      ? alternatives
      : (alternatives || "")
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean);

    const sideArray = Array.isArray(sideEffects)
      ? sideEffects
      : (sideEffects || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      { name, category, description, alternatives: altArray, sideEffects: sideArray },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ error: "Medicine not found." });
    res.json({ message: "Updated successfully.", medicine: updated });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// DELETE /api/medicines/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Medicine.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Medicine not found." });
    res.json({ message: "Deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
