"use client"

import { createContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "usuario"
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => void
  register: (name: string, email: string, password: string, role: "admin" | "usuario") => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  register: () => {},
  logout: () => {},
})

const MOCK_USERS = [
  { id: "1", name: "Admin", email: "admin@sigi.com", password: "123456", role: "admin" as const },
  { id: "2", name: "Usuario Test", email: "user@sigi.com", password: "123456", role: "usuario" as const },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("sigi_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = (email: string, password: string) => {
    const mockUser = MOCK_USERS.find((u) => u.email === email && u.password === password)
    if (mockUser) {
      const user: User = { id: mockUser.id, name: mockUser.name, email: mockUser.email, role: mockUser.role }
      setUser(user)
      localStorage.setItem("sigi_user", JSON.stringify(user))
    } else {
      alert("Credenciales inválidas")
    }
  }

  const register = (name: string, email: string, password: string, role: "admin" | "usuario") => {
    const newUser: User = { id: Math.random().toString(), name, email, role }
    setUser(newUser)
    localStorage.setItem("sigi_user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("sigi_user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
