function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${
        task.done
          ? "bg-green-50 border-green-200 opacity-75"
          : "bg-white border-slate-200 shadow-sm hover:shadow-md"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
          task.done
            ? "bg-green-500 border-green-500 text-white"
            : "border-slate-300 hover:border-indigo-400"
        }`}
        aria-label={task.done ? "Mark incomplete" : "Mark complete"}
      >
        {task.done && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Task text */}
      <span className={`flex-1 text-sm md:text-base transition-all duration-200 ${
        task.done ? "line-through text-slate-400" : "text-slate-700"
      }`}>
        {task.text}
      </span>

      {/* Priority badge */}
      <span className={`hidden sm:inline-block text-xs px-2 py-0.5 rounded-full font-medium ${
        task.priority === "high"
          ? "bg-red-100 text-red-600"
          : task.priority === "medium"
          ? "bg-amber-100 text-amber-600"
          : "bg-slate-100 text-slate-500"
      }`}>
        {task.priority}
      </span>

      {/* Delete button */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-slate-300 hover:text-red-400 transition-colors duration-150 opacity-0 group-hover:opacity-100 focus:opacity-100"
        aria-label="Delete task"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export default TaskCard;
