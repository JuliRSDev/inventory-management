"use client"

import { useContext, useState } from "react"
import { AuthContext } from "@/context/auth-context"
import Sidebar from "./sidebar"
import Header from "./header"
import ProductosModule from "./modules/productos-module"
import MovimientosModule from "./modules/movimientos-module"
import AlertasModule from "./modules/alertas-module"
import ReportesModule from "./modules/reportes-module"

export default function DashboardLayout() {
  const { user } = useContext(AuthContext)
  const [activeModule, setActiveModule] = useState<string>("dashboard")

  const renderModule = () => {
    switch (activeModule) {
      case "productos":
        return <ProductosModule />
      case "movimientos":
        return <MovimientosModule />
      case "alertas":
        return <AlertasModule />
      case "reportes":
        return <ReportesModule />
      case "dashboard":
      default:
        return <DashboardHome />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        <main className="flex-1 overflow-auto p-6">{renderModule()}</main>
      </div>
    </div>
  )
}

function DashboardHome() {
  const { productos } = useContext(InventoryContext)
  const { movimientos } = useContext(InventoryContext)
  const lowStockProducts = productos.filter((p) => p.cantidad < 10)

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Bienvenido al SIGI</h1>
        <p>Sistema Integral de Gestión de Inventarios para tu empresa</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total de Productos" value={productos.length.toString()} icon="📦" color="bg-blue-50" />
        <StatCard title="Stock Bajo" value={lowStockProducts.length.toString()} icon="⚠️" color="bg-yellow-50" />
        <StatCard
          title="Movimientos Hoy"
          value={movimientos.filter((m) => isToday(m.fecha)).length.toString()}
          icon="📊"
          color="bg-green-50"
        />
        <StatCard
          title="Valor Total"
          value={`$${(productos.reduce((sum, p) => sum + p.cantidad * p.precio, 0)).toFixed(2)}`}
          icon="💰"
          color="bg-purple-50"
        />
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-semibold text-yellow-900 mb-3">Productos con Stock Bajo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {lowStockProducts.map((p) => (
              <div key={p.id} className="text-sm text-yellow-800">
                {p.nombre}: {p.cantidad} unidades
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className={`${color} rounded-lg p-6 border border-gray-200`}>
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-gray-600 text-sm">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  )
}

function isToday(dateString: string): boolean {
  const today = new Date().toISOString().split("T")[0]
  return dateString.startsWith(today)
}

import { InventoryContext } from "@/context/inventory-context"
