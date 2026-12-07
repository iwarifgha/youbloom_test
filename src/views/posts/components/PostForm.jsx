import { useState } from 'react'

export default function PostForm({ onSubmit, submitting }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  async function handleSubmit() {
    const ok = await onSubmit({ title, body })
    if (ok) {
      setTitle('')
      setBody('')
    }
  }

  const field =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600'

  return (
    <div className="space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
        aria-label="Post title"
        className={field}
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What do you want to say?"
        aria-label="Post content"
        rows={3}
        className={field}
      />
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        {submitting ? 'Publishing…' : 'Publish post'}
      </button>
    </div>
  )
}