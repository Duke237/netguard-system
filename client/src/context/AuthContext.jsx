import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)


function toUserMessage(error) {
  return error?.message || String(error || 'Something went wrong. Please try again.')
}

function safeJsonParse(value, fallback) {
  try {
    if (value == null) return fallback
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function getStoredUsers() {
  const existing = localStorage.getItem('users')
  if (existing == null) {
    localStorage.setItem('users', JSON.stringify([]))
  }
  const users = safeJsonParse(existing == null ? '[]' : existing, [])
  return Array.isArray(users) ? users : []
}

function setStoredUsers(users) {
  localStorage.setItem('users', JSON.stringify(users))
}

function getStoredCurrentUser() {
  return safeJsonParse(localStorage.getItem('currentUser'), null)
}

function setStoredCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user))
}

function clearStoredCurrentUser() {
  localStorage.removeItem('currentUser')
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}


export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredCurrentUser())
  const [isLoading] = useState(false)

  // Signup: create new user in localStorage
  const signup = (email, password, metadata = {}) => {
    try {
      const normalizedEmail = normalizeEmail(email)
      const users = getStoredUsers()
      if (!normalizedEmail) {
        return { success: false, error: 'Email is required' }
      }
      if (!password) {
        return { success: false, error: 'Password is required' }
      }
      if (users.find((u) => normalizeEmail(u.email) === normalizedEmail)) {
        return { success: false, error: 'User already exists' }
      }
      const newUser = {
        id: Date.now(),
        email: normalizedEmail,
        password,
        ...metadata
      }
      const nextUsers = [...users, newUser]
      setStoredUsers(nextUsers)
      setStoredCurrentUser(newUser)
      setUser(newUser)
      return { success: true, user: newUser }
    } catch (error) {
      return { success: false, error: toUserMessage(error) }
    }
  }

  // Login: check credentials in localStorage
  const login = (email, password) => {
    try {
      const normalizedEmail = normalizeEmail(email)
      const users = getStoredUsers()
      const found = users.find((u) => normalizeEmail(u.email) === normalizedEmail && u.password === password)
      if (!found) {
        return { success: false, error: 'Invalid email or password' }
      }
      setStoredCurrentUser(found)
      setUser(found)
      return { success: true, user: found }
    } catch (error) {
      return { success: false, error: toUserMessage(error) }
    }
  }

  // Logout: remove currentUser from localStorage
  const logout = () => {
    try {
      localStorage.removeItem('remember_email')
      clearStoredCurrentUser()
      setUser(null)
      return { success: true }
    } catch (error) {
      return { success: false, error: toUserMessage(error) }
    }
  }

  const value = useMemo(() => {
    return {
      user,
      isLoading,
      isAuthenticated: !!user,
      signup,
      login,
      logout
    }
  }, [user, isLoading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export default AuthContext
