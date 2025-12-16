/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type ReactNode } from 'react'
import { getAuthToken, setAuthToken, clearAuthToken } from '../lib/storage'

// Simple password-based auth for personal use
// In production, use proper auth with hashing
const SIMPLE_PASSWORD = 'dailydash2024'

export interface AuthContextType {
  isAuthenticated: boolean
  login: (password: string) => boolean
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

function getInitialAuthState(): boolean {
  const token = getAuthToken()
  return token === 'authenticated'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(getInitialAuthState)

  const login = (password: string): boolean => {
    if (password === SIMPLE_PASSWORD) {
      setAuthToken('authenticated')
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    clearAuthToken()
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
