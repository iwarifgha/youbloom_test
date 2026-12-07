import { usePostDetailsViewModel } from '@/viewmodels/usePostDetailVm'
import { Link, useParams } from 'react-router'
 
export default function PostDetailsPage() {
  const { id } = useParams()
  const vm = usePostDetailsViewModel(id)

  return (
    <section>
      <div className="mx-auto max-w-xl px-4 py-12">
        <Link
          to="/posts"
          className="text-sm text-slate-600 underline hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          Back to posts
        </Link>

        {vm.error && (
          <div
            role="alert"
            className="mt-6 flex items-center justify-between rounded-md bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            <span>{vm.error}</span>
            <button onClick={vm.retry} className="font-medium underline">
              Retry
            </button>
          </div>
        )}

        {vm.loading && !vm.error && (
          <p className="py-8 text-center text-sm text-slate-500">Loading post…</p>
        )}

        {vm.post && (
          <article className="mt-6">
            <h1 className="text-3xl font-semibold capitalize tracking-tight">
              {vm.post.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">Posted by user {vm.post.userId}</p>
            <p className="mt-6 whitespace-pre-line leading-relaxed text-slate-700">
              {vm.post.body}
            </p>
          </article>
        )}
      </div>
    </section>
  )
}