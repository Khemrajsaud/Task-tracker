export default function TaskItem({ task, onEdit, onDelete }) {
  return (
    <div className="border p-3 rounded flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        <p className="text-sm">📅 {task.dueDate}</p>
        <span className={`text-xs ${task.status === "Done" ? "text-green-600" : "text-orange-600"}`}>
          {task.status}
        </span>
      </div>

      <div className="flex gap-2">
        <button onClick={() => onEdit(task)} className=" cursor-pointer">Edit✏️</button>
        <button onClick={() => onDelete(task.id)} className="cursor-pointer">Delete 🗑</button>
      </div>
    </div>
  );
}
