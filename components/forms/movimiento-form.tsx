"use client"

import type React from "react"

import { useContext, useState } from "react"
import { InventoryContext } from "@/context/inventory-context"
import { AuthContext } from "@/context/auth-context"

interface MovimientoFormProps {
  onClose: () => void
}

export default function MovimientoForm({ onClose }: MovimientoFormProps) {
  const { addMovimiento, productos } = useContext(InventoryContext)
  const { user } = useContext(AuthContext)
  const [formData, setFormData] = useState({
    tipo: "entrada",
    id_producto: "",
    cantidad: 0,
    motivo: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.id_producto) {
      alert("Debe seleccionar un producto")
      return
    }

    addMovimiento({
      id: Math.random().toString(),
      fecha: new Date().toISOString(),
      id_usuario: user?.id || "",
      ...formData,
    })
    onClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value,
    })
  }

  return (
    <div className="bg-white rounded-lg p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Nuevo Movimiento</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Tipo de Movimiento</label>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="entrada">Entrada</option>
            <option value="salida">Salida</option>
            <option value="ajuste">Ajuste</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Producto</label>
          <select
            name="id_producto"
            value={formData.id_producto}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Seleccionar producto...</option>
            {productos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Cantidad</label>
          <input
            type="number"
            name="cantidad"
            required
            value={formData.cantidad}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Motivo</label>
          <input
            type="text"
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Motivo del movimiento"
          />
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
          >
            Registrar Movimiento
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-900 font-medium rounded-lg transition"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}
