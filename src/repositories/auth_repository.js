import { MOCK_PHONE, STORAGE_KEY } from "@/core/util/const"


export const authRepository = {
  // Synchronous on purpose: the store needs it to set its initial state. 
  getLoggedIn() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  },

  setLoggedIn(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value))
    } catch {
      // Storage can be unavailable (private mode, quota). The session just won't persist.
    }
  },

  // Mock login: only MOCK_PHONE is accepted. Expects a normalized number. */
  async login(phone) {
    await new Promise((resolve) => setTimeout(resolve, 600)) // simulate network latency
    if (phone !== MOCK_PHONE) {
      throw new Error('We could not find an account with that number.')
    }
  },
}