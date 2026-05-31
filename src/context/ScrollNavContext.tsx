import { createContext, useContext, type ReactNode } from 'react'
import { useScrollNav } from '../hooks/useScrollNav'

type ScrollNavValue = ReturnType<typeof useScrollNav>

const ScrollNavContext = createContext<ScrollNavValue | null>(null)

export function ScrollNavProvider({ children }: { children: ReactNode }) {
  const value = useScrollNav()
  return <ScrollNavContext.Provider value={value}>{children}</ScrollNavContext.Provider>
}

export function useScrollNavContext() {
  const ctx = useContext(ScrollNavContext)
  if (!ctx) throw new Error('useScrollNavContext must be used within ScrollNavProvider')
  return ctx
}
