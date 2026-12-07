import { beforeEach, describe, expect, it, vi } from 'vitest'
import { authRepository } from '@/repositories/auth_repository'
import { useAuthStore } from '@/store/auth_store'

vi.mock('@/repositories/auth_repository', () => ({
    authRepository: {
        getLoggedIn: vi.fn(() => false),
        setLoggedIn: vi.fn(),
        login: vi.fn(),
    },
}))

beforeEach(() => {
    useAuthStore.setState({ isLoggedIn: false, submitting: false, error: null })
    vi.clearAllMocks()
})

describe('useAuthStore.login', () => {
    it('rejects an empty number without calling the repository', async () => {
        const ok = await useAuthStore.getState().login('   ')

        expect(ok).toBe(false)
        expect(useAuthStore.getState().error).toBe('Enter your phone number.')
        expect(authRepository.login).not.toHaveBeenCalled()
    })

    it('logs in a known number', async () => {
        vi.mocked(authRepository.login).mockResolvedValue(undefined)
        const ok = await useAuthStore.getState().login('+254 712 345 678')

        expect(ok).toBe(true)
        expect(authRepository.login).toHaveBeenCalledWith('+254712345678')
        expect(authRepository.setLoggedIn).toHaveBeenCalledWith(true)
        expect(useAuthStore.getState().isLoggedIn).toBe(true)
    })

    it('stores the repository error', async () => {
        vi.mocked(authRepository.login).mockRejectedValue(
            new Error('We could not find an account with that number.'),
        )

        const ok = await useAuthStore.getState().login('+254700000000')

        expect(ok).toBe(false)
        expect(useAuthStore.getState().isLoggedIn).toBe(false)
        expect(useAuthStore.getState().error).toBe(
            'We could not find an account with that number.',
        )
    })
})
