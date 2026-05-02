import TaskCard from "../components/TaskCard";
import { useState, useEffect } from "react";

const API = "http://localhost:3000/api/tasks";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [category, setCategory] = useState("Normal");
  const [dueDate, setDueDate] = useState("");

  //fetch tasks from db
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  // add new task

  const handleAddTask = async () => {
    if (!newTask) return;
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask, category, due_date: dueDate }),
    });
    const saved = await res.json();
    setTasks([saved, ...tasks]);
    setNewTask("");
    setCategory("Normal");
    setDueDate("");
  };

  // toggle complete/incomplete
  const handleToggle = async (id, currentStatus) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    });
    const updated = await res.json();
    setTasks(tasks.map((task) => (task.id === id ? updated : task)));
  };

  //delete task
  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Tasks</h1>
        <p className="text-slate-500 text-sm mt-1">{tasks.length} tasks</p>
      </div>

      {/* Add task input */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          placeholder="Add a new task..."
          className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 "
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Urgent">Urgent </option>
          <option value="Important">Important </option>
          <option value="Normal">Normal </option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleAddTask}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
        >
          Add
        </button>
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Tasks;
