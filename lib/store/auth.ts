import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  name: string
  email: string
}

export interface AuthState {
  isAuthenticated: boolean
  user: User | null
  login: (email: string, name?: string) => void
  logout: () => void
  signup: (name: string, email: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (email, name) => set({ isAuthenticated: true, user: { name: name || 'Admin User', email } }),
      logout: () => set({ isAuthenticated: false, user: null }),
      signup: (name, email) => set({ isAuthenticated: true, user: { name, email } }),
    }),
    {
      name: 'auth-store',
    }
  )
)
