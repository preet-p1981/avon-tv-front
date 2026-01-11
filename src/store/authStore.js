import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../services/api'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,

      login: async (email, password) => {
        try {
          set({ loading: true })
          const response = await api.post('/auth/login', { email, password })
          const { token, user } = response.data
          localStorage.setItem('token', token)
          set({ user, token, isAuthenticated: true, loading: false })
          return true
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      register: async (userData) => {
        try {
          set({ loading: true })
          const response = await api.post('/auth/register', userData)
          const { token, user } = response.data
          localStorage.setItem('token', token)
          set({ user, token, isAuthenticated: true, loading: false })
          return true
        } catch (error) {
          set({ loading: false })
          throw error
        }
      },

      logout: () => {
        localStorage.removeItem('token')
        set({ user: null, token: null, isAuthenticated: false })
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token')
        if (token) {
          try {
            set({ loading: true })
            const response = await api.get('/auth/me')
            set({ user: response.data, token, isAuthenticated: true, loading: false })
          } catch (error) {
            localStorage.removeItem('token')
            set({ user: null, token: null, isAuthenticated: false, loading: false })
          }
        } else {
          set({ loading: false })
        }
      },

      updateProfile: async (userData) => {
        try {
          const response = await api.put('/auth/profile', userData)
          set({ user: response.data })
          return response.data
        } catch (error) {
          throw error
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token, user: state.user })
    }
  )
)
