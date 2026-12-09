import PostsPage from "@/views/posts/pages/PostsPage";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";


const { vm } = vi.hoisted(() => ({
  vm: {
    posts: [],
    query: '',
    loading: false,
    loaded: false,
    submitting: false,
    error: null,
    fetchPosts: vi.fn(),
    addPost: vi.fn(),
    removePost: vi.fn(),
    setQuery: vi.fn(),
    dismissError: vi.fn(),
  },
}))


vi.mock('@/viewmodels/usePostViewModel.js', () => ({
  usePostViewModel: () => vm,
}))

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

beforeEach(() => {
  vm.posts = []
  vm.query = ''
  vm.loading = false
  vm.loaded = false
  vm.submitting = false
  vm.error = null
  vi.clearAllMocks()
})

function renderPostPage() {
  return render(
    <MemoryRouter>
      <PostsPage />
    </MemoryRouter>
  )
}

describe('PostsPage', () => {
  it('displays an error from the view model', () => {
    vm.error = 'Failed to load posts'
    renderPostPage()
    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load posts')
  })

  it('retries the fetch from the error alert', async () => {
    vm.error = 'Could not load posts.'
    const user = userEvent.setup()
    renderPostPage()

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(vm.fetchPosts).toHaveBeenCalledTimes(1)
  })

  it('shows a loader while posts are loading', () => {
    vm.loading = true

    const { rerender } = renderPostPage()
    expect(screen.getByRole('status')).toHaveTextContent('Loading posts')
    expect(screen.queryByText('Learning React Testing')).not.toBeInTheDocument()

    vm.loading = false
    vm.posts = mockPosts
    rerender(
      <MemoryRouter>
        <PostsPage />
      </MemoryRouter>
    )
    expect(screen.queryByText('Loading posts…')).not.toBeInTheDocument()
    expect(screen.getByText('Learning React Testing')).toBeInTheDocument()
  })

  it('displays the posts from the view model', () => {
    vm.posts = mockPosts
    renderPostPage()
    expect(screen.getByText('Learning React Testing')).toBeInTheDocument()
    expect(screen.getByText('Understanding Vitest')).toBeInTheDocument()
  })

  it('navigates to post detail on click', async () => {
    vm.posts = mockPosts
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/posts']}>
        <Routes>
          <Route path="/posts" element={<PostsPage />} />
          <Route
            path="/posts/:id"
            element={<h1>Post detail</h1>}
          />
        </Routes>
      </MemoryRouter>
    )

    await user.click(screen.getByRole('link', { name: 'Learning React Testing' }))

    expect(screen.getByRole('heading', { name: 'Post detail' })).toBeInTheDocument()
  })

})
