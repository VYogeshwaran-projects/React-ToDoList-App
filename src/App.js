import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch tasks from server
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task) return;

    if (editId) {
      await axios.put(`http://localhost:5000/tasks/${editId}`, { name: task });
    } else {
      await axios.post("http://localhost:5000/tasks", { name: task });
    }

    setTask("");
    setEditId(null);

    // Refresh tasks
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  const handleEdit = (id, name) => {
    setTask(name);
    setEditId(id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>✅ To-Do List with MySQL</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
        />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            {t.name}
            <button onClick={() => handleEdit(t.id, t.name)}>Edit</button>
            <button onClick={() => handleDelete(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
