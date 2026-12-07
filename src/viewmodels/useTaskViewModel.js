import { useEffect, useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useTaskStore } from '@/store/task.store'
import { filterTasks } from '@/models/task.model'

/**
 * VIEWMODEL (view-facing hook) — the single thing Views import.
 * Exposes ready-to-render data and intent-named actions.
 */
export function useTaskViewModel() {
  const state = useTaskStore(
    useShallow((s) => ({
      tasks: s.tasks,
      filter: s.filter,
      loading: s.loading,
      error: s.error,
      load: s.load,
      addTask: s.addTask,
      toggleTask: s.toggleTask,
      removeTask: s.removeTask,
      clearCompleted: s.clearCompleted,
      setFilter: s.setFilter,
      dismissError: s.dismissError,
    })),
  )

  useEffect(() => {
    state.load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const visibleTasks = useMemo(
    () => filterTasks(state.tasks, state.filter),
    [state.tasks, state.filter],
  )

  const remaining = useMemo(
    () => state.tasks.filter((t) => !t.completed).length,
    [state.tasks],
  )

  return {
    // data
    tasks: visibleTasks,
    filter: state.filter,
    loading: state.loading,
    error: state.error,
    remaining,
    hasCompleted: state.tasks.some((t) => t.completed),
    isEmpty: state.tasks.length === 0,
    // actions
    addTask: state.addTask,
    toggleTask: state.toggleTask,
    removeTask: state.removeTask,
    clearCompleted: state.clearCompleted,
    setFilter: state.setFilter,
    dismissError: state.dismissError,
  }
}
