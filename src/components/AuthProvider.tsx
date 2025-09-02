'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  token: string
  name: string
  username: string
  email: string
  expiresAt: string
}

interface AuthContextType {
  user: User | null
  login: (token: string, userData: Omit<User, 'token'>) => void
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user data on mount
    const storedUser = localStorage.getItem('prison_user')
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        // Check if token is still valid
        if (new Date(userData.expiresAt) > new Date()) {
          setUser(userData)
        } else {
          localStorage.removeItem('prison_user')
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error)
        localStorage.removeItem('prison_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = (token: string, userData: Omit<User, 'token'>) => {
    const user: User = {
      token,
      ...userData
    }
    setUser(user)
    localStorage.setItem('prison_user', JSON.stringify(user))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('prison_user')
  }

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
