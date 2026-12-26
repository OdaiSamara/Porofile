import { create } from 'zustand'
import { persist } from 'zustand/middleware'
export const useStore = create(
  persist(
    (set) => ({
      theme: window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
      filter: 'all',
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setFilter: (filter) => set({ filter })
    }),
    { name: 'portfolio', partialize: (s) => ({ theme: s.theme }) }
  )
)
