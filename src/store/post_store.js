import { validatePostInput } from '@/models/post_model'
import { postRepository } from '@/repositories/post_repository'
import { create } from 'zustand'
 

export const usePostStore = create((set, get) => ({
  posts: [],
  query: '',
  loaded: false,
  loading: false,
  submitting: false,
  error: null,

  setQuery: (query) => set({ query }),

  fetchPosts: async () => {
    set({ loading: true, error: null })
    try {
      const posts = await postRepository.getAll()
      set({ posts, loaded: true, loading: false })
    } catch (e) {
      set({ loading: false, error: e.message })
    }
  },

  fetchPostById: async (id) => {
    // Use the already-loaded list when possible so navigation feels instant.
    const cached = get().posts.find((p) => p.id === id)
    if (cached) {
      set({ selectedPost: cached, detailsLoading: false, detailsError: null })
      return
    }

    set({ selectedPost: null, detailsLoading: true, detailsError: null })
    try {
      const post = await postRepository.getById(id)
      set({ selectedPost: post, detailsLoading: false })
    } catch (e) {
      set({ detailsLoading: false, detailsError: e.message })
    }
  },

  addPost: async (input) => {
    const invalid = validatePostInput(input)
    if (invalid) {
      set({ error: invalid })
      return false
    }

    set({ submitting: true, error: null })
    try {
      const created = await postRepository.create(input)
      // JSONPlaceholder fakes writes: it always returns id 101 and saves nothing.
      // We mint a unique local id so React keys stay unique. Remove this with a real API.
      const post = { ...created, id: Date.now() }
      set({ posts: [post, ...get().posts], submitting: false })
      return true
    } catch (e) {
      set({ submitting: false, error: e.message })
      return false
    }
  },

  removePost: async (id) => {
    const previous = get().posts
    set({ posts: previous.filter((p) => p.id !== id) }) // optimistic
    try {
      await postRepository.remove(id)
    } catch (e) {
      set({ posts: previous, error: e.message }) // roll back
    }
  },

  dismissError: () => set({ error: null }),
}))