const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/taskDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// Schema
const TaskSchema = new mongoose.Schema({
  title: String,
  completed: {
    type: Boolean,
    default: false // always pending first
  }
});

const Task = mongoose.model("Task", TaskSchema);

// Get all tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Add task (always pending)
app.post("/tasks", async (req, res) => {
  const task = new Task({
    title: req.body.title,
    completed: false
  });
  await task.save();
  res.json(task);
});

// Delete
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Update title only
app.put("/tasks/:id", async (req, res) => {
  const updated = await Task.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title },
    { new: true }
  );
  res.json(updated);
});

// ✅ Mark as DONE (no toggle)
app.put("/tasks/:id/done", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { completed: true },
    { new: true }
  );
  res.json(task);
});

app.listen(5001, () => {
  console.log("Server running on port 5001 🚀");
});