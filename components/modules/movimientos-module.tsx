"use client"

import { useContext, useState } from "react"
import { InventoryContext } from "@/context/inventory-context"
import MovimientoForm from "../forms/movimiento-form"
import MovimientoList from "../lists/movimiento-list"

export default function MovimientosModule() {
  const { movimientos } = useContext(InventoryContext)
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Movimientos de Inventario</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
        >
          {showForm ? "Cancelar" : "+ Nuevo Movimiento"}
        </button>
      </div>

      {showForm && <MovimientoForm onClose={() => setShowForm(false)} />}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatBox label="Total Movimientos" value={movimientos.length.toString()} color="blue" />
        <StatBox
          label="Entradas"
          value={movimientos.filter((m) => m.tipo === "entrada").length.toString()}
          color="green"
        />
        <StatBox label="Salidas" value={movimientos.filter((m) => m.tipo === "salida").length.toString()} color="red" />
      </div>

      <MovimientoList movimientos={movimientos} />
    </div>
  )
}

function StatBox({ label, value, color }: any) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
  }
  return (
    <div className={`${colors[color as keyof typeof colors]} rounded-lg p-4`}>
      <p className="text-sm font-medium opacity-75">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}
