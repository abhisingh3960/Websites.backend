import express from "express";
import Layout from "../models/Layout.js";

const router = express.Router();

// GET layout by userId
router.get("/:userId", async (req, res) => {
  const layout = await Layout.findOne({ userId: req.params.userId });
  res.json(layout || {});
});

// SAVE or UPDATE layout
router.post("/:userId", async (req, res) => {
  const { sections, elements } = req.body;
  const saved = await Layout.findOneAndUpdate(
    { userId: req.params.userId },
    { sections, elements },
    { new: true, upsert: true }
  );
  res.json(saved);
});

export default router;
