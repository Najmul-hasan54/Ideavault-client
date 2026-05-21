import express from "express";

import Idea from "../models/Idea.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const idea = new Idea(req.body);

    await idea.save();

    res.status(201).json({
      message: "Idea Added",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const ideas = await Idea.find().sort({
      createdAt: -1,
    });

    res.json(ideas);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    res.json(idea);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Idea.findByIdAndDelete(req.params.id);

    res.json({
      message: "Idea Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

export default router;