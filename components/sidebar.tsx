"use client"

import { useContext } from "react"
import { AuthContext } from "@/context/auth-context"

interface SidebarProps {
  activeModule: string
  setActiveModule: (module: string) => void
}

export default function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  const { user } = useContext(AuthContext)

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "productos", label: "Productos", icon: "📦" },
    { id: "movimientos", label: "Movimientos", icon: "📈" },
    { id: "alertas", label: "Alertas", icon: "⚠️" },
    { id: "reportes", label: "Reportes", icon: "📄" },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold">SI</div>
          <div>
            <h2 className="font-bold text-lg">SIGI</h2>
            <p className="text-xs text-gray-400">Inventarios</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
              activeModule === item.id ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-sm mb-3">
          <p className="text-gray-400">Conectado como</p>
          <p className="font-semibold">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.role === "admin" ? "Administrador" : "Usuario"}</p>
        </div>
      </div>
    </aside>
  )
}
