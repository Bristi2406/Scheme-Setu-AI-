import { createContext, useContext, useState, ReactNode } from 'react'
import { User } from '../types'
import { clearToken, getToken, loginRequest, registerRequest, saveToken } from '../lib/api'

const USER_KEY = 'Scheme Setu_auth_user'

interface AuthContextValue {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, _password: string) => Promise<void>
  register: (name: string, email: string, _password: string) => Promise<void>
  updateUser: (user: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem(USER_KEY)
      return storedUser ? JSON.parse(storedUser) as User : null
    } catch {
      localStorage.removeItem(USER_KEY)
      return null
    }
  })
  const [token, setToken] = useState<string | null>(() => getToken())

  const persistUser = (nextUser: User) => {
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const updateUser = (nextUser: User) => {
    persistUser(nextUser)
  }

  const login = async (email: string, password: string) => {
    const authUser = await loginRequest(email, password)
    saveToken(authUser.token)
    setToken(authUser.token)
    persistUser({
      id: authUser.id || authUser._id || '',
      name: authUser.name,
      email: authUser.email,
      role: authUser.role,
    })
  }

  const register = async (name: string, email: string, password: string) => {
    const authUser = await registerRequest(name, email, password)
    saveToken(authUser.token)
    setToken(authUser.token)
    persistUser({
      id: authUser.id || authUser._id || '',
      name: authUser.name,
      email: authUser.email,
      role: authUser.role,
    })
  }

  const logout = () => {
    clearToken()
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!user && !!token, login, register, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
