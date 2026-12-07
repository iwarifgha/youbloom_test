import { usePostStore } from '@/store/post_store'
import { useEffect, useMemo } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { filterPosts } from '@/models/post_model'

export function usePostViewModel() {
  const vm = usePostStore(
    useShallow((s) => ({
      posts: s.posts,
      query: s.query,
      loading: s.loading,
      loaded: s.loaded,
      submitting: s.submitting,
      error: s.error,
      fetchPosts: s.fetchPosts,
      addPost: s.addPost,
      removePost: s.removePost,
      setQuery: s.setQuery,
      dismissError: s.dismissError,
    })),
  )

  useEffect(() => {
    if (!vm.loaded) vm.fetchPosts()
    // The ViewModel intentionally loads once; subsequent searches are local.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const visiblePosts = useMemo(
    () => filterPosts(vm.posts, vm.query),
    [vm.posts, vm.query],
  )

  return {
    ...vm,
    posts: visiblePosts,
    isEmpty: !vm.loading && visiblePosts.length === 0,
  }
}