import { usePostStore } from '@/store/post_store'
import { useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
 
export function usePostDetailsViewModel(id) {
  const postId = Number(id)

  const vm = usePostStore(
    useShallow((s) => ({
      selectedPost: s.selectedPost,
      detailsLoading: s.detailsLoading,
      detailsError: s.detailsError,
      fetchPostById: s.fetchPostById,
    })),
  )

  useEffect(() => {
    vm.fetchPostById(postId)
   }, [postId])

  // Ignore a stale post left over from a previously opened id.
  const post = vm.selectedPost?.id === postId ? vm.selectedPost : null

  return {
    post,
    error: vm.detailsError,
    // Also true on the first render, before the effect has started the request.
    loading: vm.detailsLoading || (!post && !vm.detailsError),
    retry: () => vm.fetchPostById(postId),
  }
}