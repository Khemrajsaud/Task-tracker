import { useEffect, useState } from "react";
import { getTasks, saveTasks } from "./api/taskApi"
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskSearch from "./components/TaskSearch";
import useDebounce from "./hook/useDebounce";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("date");
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const handleSave = (task) => {
    const updated = tasks.some(taskIteam => taskIteam.id === task.id)
      ? tasks.map(taskIteam => taskIteam.id === task.id ? task : taskIteam)
      : [...tasks, task];

    setTasks(updated);
    saveTasks(updated);
  };

  const handleDelete = (id) => {
    const updated = tasks.filter(taskIteam => taskIteam.id !== id);
    setTasks(updated);
    saveTasks(updated);
  };

  const filteredTasks = tasks
    .filter(taskIteam=> status === "All" || taskIteam.status === status)
    .filter(taskIteam => taskIteam.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
    .sort((a, b) =>
      sort === "date"
        ? new Date(a.dueDate) - new Date(b.dueDate)
        : a.title.localeCompare(b.title)
    );

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <h1 className="text-xl font-bold">📝 Task Tracker</h1>

      <TaskSearch value={search} onChange={setSearch} />
      <TaskFilter status={status} setStatus={setStatus} sort={sort} setSort={setSort} />

      <button
        className="bg-green-600 text-white px-3 py-1 rounded"
        onClick={() => { setEditTask(null); setOpenForm(true); }}
      >
        + Add Task
      </button>

      <TaskList
        tasks={filteredTasks}
        onEdit={(task) => { setEditTask(task); setOpenForm(true); }}
        onDelete={handleDelete}
      />

      {openForm && (
        <TaskForm
          task={editTask}
          onSave={handleSave}
          onClose={() => setOpenForm(false)}
        />
      )}
    </div>
  );
}
