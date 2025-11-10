"use client"

import type React from "react"

import { useContext, useState } from "react"
import { InventoryContext } from "@/context/inventory-context"

interface ProductoFormProps {
  onClose: () => void
}

export default function ProductoForm({ onClose }: ProductoFormProps) {
  const { addProducto } = useContext(InventoryContext)
  const [formData, setFormData] = useState({
    nombre: "",
    cantidad: 0,
    precio: 0,
    descripcion: "",
    categoria: "General",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addProducto({
      id: Math.random().toString(),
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
      <h3 className="text-lg font-bold mb-4">Nuevo Producto</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input
            type="text"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Nombre del producto"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Categoría</label>
          <select
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option>General</option>
            <option>Electrónica</option>
            <option>Accesorios</option>
            <option>Pantallas</option>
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
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Precio</label>
          <input
            type="number"
            name="precio"
            required
            value={formData.precio}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            min="0"
            step="0.01"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Descripción</label>
          <input
            type="text"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Descripción del producto"
          />
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
          >
            Guardar Producto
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
