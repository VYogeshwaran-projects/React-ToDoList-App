// server.js
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// ✅ Middleware
app.use(cors());            // allow frontend http://localhost:3000 to access API
app.use(express.json());    // parse JSON request bodies

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",                  // change if your MySQL username differs
  password: "mersal097531",      // your MySQL password
  database: "todo_app"           // make sure this DB exists
});

// ✅ Connect to MySQL
db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection error:", err);
    return;
  }
  console.log("✅ Connected to MySQL Database!");
});

// ✅ Routes
// Get all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// Add a task
app.post("/tasks", (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO tasks (name) VALUES (?)", [name], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId, name });
  });
});

// Update a task
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query("UPDATE tasks SET name=? WHERE id=?", [name, id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Task updated" });
  });
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM tasks WHERE id=?", [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Task deleted" });
  });
});

// ✅ Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
