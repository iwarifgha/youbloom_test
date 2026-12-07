import { normalizePhone, validatePhoneNumber } from '@/core/util/functions'
import { authRepository } from '@/repositories/auth_repository'
import { create } from 'zustand'
 

export const useAuthStore = create((set) => ({
  // Read once from localStorage so a page refresh keeps the user logged in.
  isLoggedIn: authRepository.getLoggedIn(),
  submitting: false,
  error: null,

  login: async (rawPhone) => {
    const invalid = validatePhoneNumber(rawPhone)
    if (invalid) {
      set({ error: invalid })
      return false
    }

    set({ submitting: true, error: null })
    try {
      await authRepository.login(normalizePhone(rawPhone))
      authRepository.setLoggedIn(true)
      set({ isLoggedIn: true, submitting: false })
      return true
    } catch (e) {
      set({ submitting: false, error: e.message })
      return false
    }
  },

  logout: () => {
    authRepository.setLoggedIn(false)
    set({ isLoggedIn: false, error: null })
  },

  clearError: () => set({ error: null }),
}))