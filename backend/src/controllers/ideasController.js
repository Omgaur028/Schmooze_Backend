const Idea = require("../models/Idea");
const { analyzeIdea } = require("../services/aiService");

async function createIdea(req, res) {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required." });
  }

  const idea = new Idea({ title, description, status: "pending" });
  await idea.save();

  try {
    const report = await analyzeIdea(title, description);
    idea.report = report;
    idea.status = "completed";
    await idea.save();
    return res.status(201).json(idea);
  } catch (err) {
    idea.status = "failed";
    await idea.save();
    return res.status(500).json({ error: "AI analysis failed.", details: err.message });
  }
}

async function getAllIdeas(req, res) {
  const ideas = await Idea.find().sort({ createdAt: -1 }).select("-report");
  res.json(ideas);
}

async function getIdeaById(req, res) {
  const idea = await Idea.findById(req.params.id);
  if (!idea) return res.status(404).json({ error: "Idea not found." });
  res.json(idea);
}

async function deleteIdea(req, res) {
  const idea = await Idea.findByIdAndDelete(req.params.id);
  if (!idea) return res.status(404).json({ error: "Idea not found." });
  res.json({ message: "Idea deleted successfully." });
}

module.exports = { createIdea, getAllIdeas, getIdeaById, deleteIdea };
