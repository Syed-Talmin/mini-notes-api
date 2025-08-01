const express = require("express");
const connectToDb = require("./src/db/db");
const note = require("./src/models/notes.model");
require('dotenv').config();

const app = express();

connectToDb();

app.use(express.json());

app.post("/notes", async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const createdNote = await note.create({
    title,
    content,
  });

  res.json({
    message: "Note created successfully",
    createdNote,
  });
});

app.get("/notes", async (req, res) => {
  const notes = await note.find({});

  res.json({
    message: "fetched all notes succesfully",
    notes,
  });
});

app.patch("/notes/:id", async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  if (id < 0 || id >= note.length) {
    return res.status(404).json({ message: "Note not found" });
  }
  const updatedNote = await note.findOneAndUpdate(
    {
      _id: id,
    },
    {
      title,
      content,
    }
  );
  res.json({
    massege: "Note Updated Succesfully",
    updatedNote,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const { id } = req.params;
  if (id < 0 || id >= note.length) {
    return res.status(404).json({ message: "Note not found" });
  }
  const deletedNote = await note.findOneAndDelete({ _id: id });
  res.json({
    massege: "Note deleted Succesfully",
    deletedNote,
  });
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
