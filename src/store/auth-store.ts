import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// MOCK: this is a frontend-only stand-in for real auth. Once the backend
// exists, replace `login`/`signup` bodies with real POST /api/auth/*
// calls that return a JWT, and store that token here instead of a
// boolean flag. See README.md "Contract for Backend / ML / BI Team".

interface AuthUser {
  name: string
  email: string
}

interface AuthState {
  isAuthenticated: boolean
  user: AuthUser | null
  login: (user: AuthUser) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (user) => set({ isAuthenticated: true, user }),
      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    { name: 'arthiq-auth' }
  )
)
