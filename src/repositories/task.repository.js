/**
 * MODEL (data access) — the only place that knows where tasks are stored.
 * Swap localStorage for a REST/GraphQL client here and nothing else changes.
 */

const STORAGE_KEY = 'tasks'

export const taskRepository = {
  async getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  },

  async saveAll(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    return tasks
  },
}
