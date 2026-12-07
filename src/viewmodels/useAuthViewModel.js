import { useAuthStore } from '@/store/auth_store'
import { useShallow } from 'zustand/react/shallow'
 
export function useAuthViewModel() {
  return useAuthStore(
    useShallow((s) => ({
      isLoggedIn: s.isLoggedIn,
      submitting: s.submitting,
      error: s.error,
      login: s.login,
      logout: s.logout,
      clearError: s.clearError,
    })),
  )
}