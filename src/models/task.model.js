/**
 * MODEL — domain entities and rules.
 * Pure JavaScript: no React, no Zustand, no browser APIs.
 */

export const TaskFilter = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
})

/** @typedef {{ id: string, title: string, completed: boolean, createdAt: number }} Task */

/** Creates a valid Task. Throws if the title is empty. */
export function createTask(title) {
  const trimmed = String(title ?? '').trim()
  if (!trimmed) throw new Error('A task needs a title.')

  return {
    id: crypto.randomUUID(),
    title: trimmed,
    completed: false,
    createdAt: Date.now(),
  }
}

export function toggleTask(task) {
  return { ...task, completed: !task.completed }
}

export function filterTasks(tasks, filter) {
  switch (filter) {
    case TaskFilter.ACTIVE:
      return tasks.filter((t) => !t.completed)
    case TaskFilter.COMPLETED:
      return tasks.filter((t) => t.completed)
    default:
      return tasks
  }
}
