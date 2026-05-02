import { Trash2 } from "lucide-react";

const categoryColors = {
  Urgent: "bg-red-200 text-red-800",
  Important: "bg-green-200 text-green-800",
  Normal: "bg-blue-200 text-blue-800",
};

const TaskCard = ({ task, onToggle, onDelete }) => {
  return (
    <div className="bg-white grid grid-cols-[24px_1fr_120px_140px_32px] items-center gap-4 p-4 rounded-xl border border-slate-200 shadow-sm">
      {/* Column 1 - Checkbox - always same position */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, task.completed)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer"
      />

      {/* Column 2 - Title - takes remaining space, truncates if too long */}
      <span
        className={`text-sm truncate ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}
      >
        {task.title}
      </span>

      {/* Column 3 - Badge - fixed 120px */}
      <span
        className={`text-xs font-medium px-2 py-1 rounded-full text-center ${categoryColors[task.category] || categoryColors.Normal}`}
      >
        {task.category}
      </span>

      {/* Column 4 - Due date - fixed 140px */}
      <span className="text-xs text-slate-400 text-right">
        {task.due_date ? `Due: ${task.due_date}` : "—"}
      </span>

      {/* Column 5 - Delete - fixed 32px */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-400 hover:text-red-600 transition-colors flex justify-center"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
};

export default TaskCard;
