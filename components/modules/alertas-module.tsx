"use client"

import { useContext } from "react"
import { InventoryContext } from "@/context/inventory-context"

export default function AlertasModule() {
  const { productos } = useContext(InventoryContext)

  const lowStockProducts = productos.filter((p) => p.cantidad < 10)
  const criticalStockProducts = productos.filter((p) => p.cantidad === 0)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Alertas de Stock</h2>

      {/* Critical Stock Alert */}
      {criticalStockProducts.length > 0 && (
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🚨</span>
            <div>
              <h3 className="text-lg font-bold text-red-900 mb-3">Stock Crítico - Acción Inmediata Requerida</h3>
              <div className="space-y-2">
                {criticalStockProducts.map((p) => (
                  <div key={p.id} className="bg-white rounded p-3">
                    <p className="font-semibold text-red-900">{p.nombre}</p>
                    <p className="text-sm text-red-700">Cantidad: {p.cantidad} unidades</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="text-lg font-bold text-yellow-900 mb-3">Stock Bajo</h3>
              <div className="space-y-2">
                {lowStockProducts
                  .filter((p) => p.cantidad > 0)
                  .map((p) => (
                    <div key={p.id} className="bg-white rounded p-3">
                      <p className="font-semibold text-yellow-900">{p.nombre}</p>
                      <p className="text-sm text-yellow-700">Cantidad: {p.cantidad} unidades</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Good */}
      {lowStockProducts.length === 0 && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✅</span>
            <div>
              <h3 className="text-lg font-bold text-green-900">Todo en Orden</h3>
              <p className="text-green-700">Todos los productos tienen stock suficiente</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
