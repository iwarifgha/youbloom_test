import { create } from 'zustand'
import { taskRepository } from '@/repositories/task.repository'
import { createTask, toggleTask, TaskFilter } from '@/models/task.model'

/**
 * VIEWMODEL (state + actions) — Zustand store.
 * Holds UI state, calls the Model layer, and never touches the DOM.
 */
export const useTaskStore = create((set, get) => ({
  tasks: [],
  filter: TaskFilter.ALL,
  loading: false,
  error: null,

  load: async () => {
    set({ loading: true, error: null })
    try {
      const tasks = await taskRepository.getAll()
      set({ tasks, loading: false })
    } catch {
      set({ loading: false, error: 'Could not load your tasks.' })
    }
  },

  addTask: async (title) => {
    try {
      const tasks = [createTask(title), ...get().tasks]
      set({ tasks, error: null })
      await taskRepository.saveAll(tasks)
      return true
    } catch (e) {
      set({ error: e.message })
      return false
    }
  },

  toggleTask: async (id) => {
    const tasks = get().tasks.map((t) => (t.id === id ? toggleTask(t) : t))
    set({ tasks })
    await taskRepository.saveAll(tasks)
  },

  removeTask: async (id) => {
    const tasks = get().tasks.filter((t) => t.id !== id)
    set({ tasks })
    await taskRepository.saveAll(tasks)
  },

  clearCompleted: async () => {
    const tasks = get().tasks.filter((t) => !t.completed)
    set({ tasks })
    await taskRepository.saveAll(tasks)
  },

  setFilter: (filter) => set({ filter }),
  dismissError: () => set({ error: null }),
}))
