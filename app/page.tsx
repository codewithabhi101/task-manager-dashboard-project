"use client";

import { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type FilterType = "all" | "completed" | "pending";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }
    if (filter === "pending") {
      return tasks.filter((task) => !task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Task Manager Dashboard</h1>
        <p className="text-slate-400 mb-8">
          Manage your daily tasks with add, complete, delete, and filter features.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
          <div className="flex gap-3 flex-col sm:flex-row">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a task..."
              className="flex-1 rounded-xl px-4 py-3 bg-slate-950 border border-slate-700 outline-none"
            />
            <button
              onClick={addTask}
              className="px-5 py-3 rounded-xl font-semibold bg-gradient-to-r from-pink-500 to-cyan-400 text-black"
            >
              Add Task
            </button>
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "all"
                ? "bg-white text-black border-white"
                : "border-slate-700 text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "pending"
                ? "bg-white text-black border-white"
                : "border-slate-700 text-white"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded-lg border ${
              filter === "completed"
                ? "bg-white text-black border-white"
                : "border-slate-700 text-white"
            }`}
          >
            Completed
          </button>
        </div>

        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-slate-400">
              No tasks found.
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h3
                    className={`font-medium text-lg ${
                      task.completed ? "line-through text-slate-500" : "text-white"
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {task.completed ? "Completed" : "Pending"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="px-4 py-2 rounded-lg border border-cyan-500 text-cyan-300"
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-2 rounded-lg border border-pink-500 text-pink-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}