const express = require("express");
const router = express.Router();
const {
  createIdea,
  getAllIdeas,
  getIdeaById,
  deleteIdea,
} = require("../controllers/ideasController");

router.post("/", createIdea);
router.get("/", getAllIdeas);
router.get("/:id", getIdeaById);
router.delete("/:id", deleteIdea);

module.exports = router;
