import { useTaskViewModel } from '@/viewmodels/useTaskViewModel'
import TaskForm from '@/views/tasks/components/TaskForm'
import FilterBar from '@/views/tasks/components/FilterBar'
import TaskList from '@/views/tasks/components/TaskList'

/**
 * VIEW (page) — binds to the ViewModel and composes components.
 * No business logic here, only layout and wiring.
 */
export default function TasksPage() {
  const vm = useTaskViewModel()

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Tasks</h1>
        <p className="mt-1 text-sm text-slate-600">
          {vm.remaining === 0
            ? 'Nothing left to do.'
            : `${vm.remaining} ${vm.remaining === 1 ? 'task' : 'tasks'} left`}
        </p>

        <div className="mt-6">
          <TaskForm onAdd={vm.addTask} />
        </div>

        {vm.error && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between rounded-md bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            <span>{vm.error}</span>
            <button
              onClick={vm.dismissError}
              className="font-medium underline focus-visible:outline-2 focus-visible:outline-red-600"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-6">
          <FilterBar
            filter={vm.filter}
            onChange={vm.setFilter}
            hasCompleted={vm.hasCompleted}
            onClearCompleted={vm.clearCompleted}
          />
        </div>

        <div className="mt-3">
          {vm.loading ? (
            <p className="py-8 text-center text-sm text-slate-500">Loading tasks…</p>
          ) : (
            <TaskList
              tasks={vm.tasks}
              isEmpty={vm.isEmpty}
              onToggle={vm.toggleTask}
              onRemove={vm.removeTask}
            />
          )}
        </div>
      </div>
    </main>
  )
}
