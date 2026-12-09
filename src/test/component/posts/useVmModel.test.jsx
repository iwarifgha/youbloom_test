import { usePostStore } from "@/store/post_store";
import { usePostViewModel } from "@/viewmodels/usePostViewModel";
import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { postRepo } = vi.hoisted(() => ({
    postRepo: {
        getAll: vi.fn(),
        getById: vi.fn(),
        create: vi.fn(),
        remove: vi.fn(),
    }
}))

vi.mock('@/repositories/post_repository.js', () => ({
    postRepository: postRepo,
}))

beforeEach(() => {
  usePostStore.setState({
    posts: [],
    query: '',
    loaded: false,
    loading: false,
    submitting: false,
    error: null,
  })
  vi.resetAllMocks()
})

const mockPosts = [
    {
        id: 1,
        title: 'Learning React Testing',
        body: 'Understanding component testing.',
    },
    {
        id: 2,
        title: 'Understanding Vitest',
        body: 'Writing automated tests.',
    },
]

describe('usePostViewModel', () => {
    it('fetches posts when it mounts', async () => {
        postRepo.getAll.mockResolvedValue(mockPosts)

        const { result } = renderHook(() => usePostViewModel())

        await waitFor(() => {
            expect(result.current.posts).toEqual(mockPosts)
        })

        expect(postRepo.getAll).toHaveBeenCalledTimes(1)
    })
})