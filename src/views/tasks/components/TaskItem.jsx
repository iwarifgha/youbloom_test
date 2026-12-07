export default function TaskItem({ task, onToggle, onRemove }) {
  return (
    <li className="flex items-center gap-3 px-3 py-2.5">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'not done' : 'done'}`}
        className="size-4 accent-indigo-600"
      />
      <span
        className={`flex-1 text-sm ${task.completed ? 'text-slate-400 line-through' : ''}`}
      >
        {task.title}
      </span>
      <button
        onClick={() => onRemove(task.id)}
        aria-label={`Delete "${task.title}"`}
        className="rounded px-2 py-1 text-xs text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600"
      >
        Delete
      </button>
    </li>
  )
}
