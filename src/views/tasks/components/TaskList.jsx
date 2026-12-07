import TaskItem from '@/views/tasks/components/TaskItem'

export default function TaskList({ tasks, isEmpty, onToggle, onRemove }) {
  if (tasks.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">
        {isEmpty ? 'No tasks yet. Add your first one above.' : 'No tasks match this filter.'}
      </p>
    )
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </ul>
  )
}
