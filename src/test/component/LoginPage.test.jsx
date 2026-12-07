import LoginPage from '@/views/auth/pages/LoginPage'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
 
const { vm } = vi.hoisted(() => ({
  vm: {
    isLoggedIn: false,
    submitting: false,
    error: null,
    login: vi.fn(),
    logout: vi.fn(),
    clearError: vi.fn(),
  },
}))

vi.mock('@/viewmodels/useAuthViewModel', () => ({
  useAuthViewModel: () => vm,
}))

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route path="posts" element={<h1>Posts</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vm.isLoggedIn = false
  vm.submitting = false
  vm.error = null
  vm.login.mockReset()
  vm.clearError.mockReset()
})

describe('LoginPage', () => {
  it('shows the phone form', () => {
    renderLogin()

    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    expect(screen.getByLabelText('Phone number')).toBeInTheDocument()
    expect(screen.getByText(/Demo number: \+254712345678/)).toBeInTheDocument()
  })

  it('submits the typed number', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Phone number'), '+254712345678')
    await user.click(screen.getByRole('button', { name: 'Log in' }))

    expect(vm.login).toHaveBeenCalledWith('+254712345678')
  })

  it('shows an error and clears it when the number changes', async () => {
    vm.error = 'We could not find an account with that number.'
    const user = userEvent.setup()
    renderLogin()

    const input = screen.getByLabelText('Phone number')
    expect(screen.getByRole('alert')).toHaveTextContent(vm.error)
    expect(input).toHaveAttribute('aria-invalid', 'true')

    await user.type(input, '1')
    expect(vm.clearError).toHaveBeenCalled()
  })

  it('disables the button while logging in', () => {
    vm.submitting = true
    renderLogin()

    expect(screen.getByRole('button', { name: 'Logging in…' })).toBeDisabled()
  })

  it('sends a logged-in user to posts', () => {
    vm.isLoggedIn = true
    renderLogin()

    expect(screen.getByRole('heading', { name: 'Posts' })).toBeInTheDocument()
  })
})
