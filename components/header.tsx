"use client"

import { useContext } from "react"
import { AuthContext } from "@/context/auth-context"
import type { User } from "@/context/auth-context"

export default function Header({ user }: { user: User | null }) {
  const { logout } = useContext(AuthContext)

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">SIGI</h1>
        <p className="text-sm text-gray-600">Sistema de Gestión de Inventarios</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-lg transition"
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  )
}
