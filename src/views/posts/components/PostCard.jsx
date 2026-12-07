import { Link } from 'react-router'

export default function PostCard({ post, onDelete }) {
  return (
    <li className="relative rounded-md border border-slate-200 bg-white p-4 hover:border-slate-300 hover:bg-slate-50">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-sm font-semibold capitalize">
          {/* The ::after overlay makes the whole card clickable while keeping a real link. */}
          <Link
            to={`/posts/${post.id}`}
            className="after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-indigo-600"
          >
            {post.title}
          </Link>
        </h2>
        <button
          onClick={() => onDelete(post.id)}
          aria-label={`Delete "${post.title}"`}
          className="relative z-10 rounded px-2 py-1 text-xs text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600"
        >
          Delete
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-600">{post.body}</p>
    </li>
  )
}