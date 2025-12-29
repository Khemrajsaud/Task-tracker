import { useEffect, useState } from "react";

export default function TaskForm({ onSave, task, onClose }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDate(task.dueDate);
      setStatus(task.status);
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: task?.id || Date.now(),
      title,
      dueDate: date,
      status
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded w-80 space-y-3">
        <h2 className="font-bold">{task ? "Edit Task" : "Add Task"}</h2>

        <input
          className="border w-full p-2"
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <input
          type="date"
          className="border w-full p-2"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        <select
          className="border w-full p-2"
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>Done</option>
        </select>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose}>Cancel</button>
          <button className="bg-blue-600 text-white px-3 py-1 rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
