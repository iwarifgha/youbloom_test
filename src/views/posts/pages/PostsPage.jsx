import { usePostViewModel } from '@/viewmodels/usePostViewModel'
import PostCard from '../components/PostCard'
import SearchBar from '../components/SearchBar'

export default function PostsPage() {
  const vm = usePostViewModel()

  return (
    <section>
      <div className="mx-auto max-w-xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Posts</h1>

        {vm.error && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between rounded-md bg-red-50 px-3 py-2 text-sm text-red-800"
          >
            <span>{vm.error}</span>
            <span className="flex gap-3">
              <button onClick={vm.fetchPosts} className="font-medium underline">
                Retry
              </button>
              <button onClick={vm.dismissError} className="underline">
                Dismiss
              </button>
            </span>
          </div>
        )}

        <SearchBar
          value={vm.query}
          onChange={vm.setQuery}
          placeholder="Search posts"
          className="mt-6"
          disabled={vm.loading}
        />

        <div role="status" className="mt-4">
          {vm.loading && (
            <p className="py-8 text-center text-sm text-slate-500">Loading posts…</p>
          )}

          {!vm.loading && vm.isEmpty && !vm.error && (
            <p className="py-8 text-center text-sm text-slate-500">
              {vm.query.trim()
                ? `No posts match “${vm.query.trim()}”.`
                : 'No posts yet.'}
            </p>
          )}

          <ul className="space-y-3">
            {vm.posts.map((post) => (
              <PostCard key={post.id} post={post} onDelete={vm.removePost} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}