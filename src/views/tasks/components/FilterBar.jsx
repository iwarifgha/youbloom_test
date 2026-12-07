import { TaskFilter } from '@/models/task.model'

const OPTIONS = [
  { value: TaskFilter.ALL, label: 'All' },
  { value: TaskFilter.ACTIVE, label: 'Active' },
  { value: TaskFilter.COMPLETED, label: 'Completed' },
]

export default function FilterBar({ filter, onChange, hasCompleted, onClearCompleted }) {
  return (
    <div className="flex items-center justify-between">
      <div role="group" aria-label="Filter tasks" className="flex gap-1">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            aria-pressed={filter === o.value}
            className={`rounded-md px-3 py-1 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600 ${
              filter === o.value
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-slate-600 underline hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          Clear completed
        </button>
      )}
    </div>
  )
}
