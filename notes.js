const express = require("express");
const router = express.Router();

let notes = [];
let currentId = 1;

// CREATE NOTE
router.post("/", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const newNote = {
    id: currentId++,
    title,
    content,
  };

  notes.push(newNote);
  res.status(201).json({ newNote, message: "Note created successfully" });
});

// GET ALL NOTES
router.get("/", (req, res) => {
  res.json(notes);
});

// GET NOTE BY ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  res.json(note);
});

// UPDATE NOTE
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  if (title) note.title = title;
  if (content) note.content = content;

  res.json({ note, message: "Note updated successfully" });
});

// DELETE NOTE
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Note not found" });
  }

  notes.splice(index, 1);
  res.json({ message: "Note deleted successfully" });
});

module.exports = router;
