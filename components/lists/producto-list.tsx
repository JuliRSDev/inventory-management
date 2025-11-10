"use client"

import { useContext, useState } from "react"
import { InventoryContext, type Product } from "@/context/inventory-context"

interface ProductoListProps {
  productos: Product[]
}

export default function ProductoList({ productos }: ProductoListProps) {
  const { updateProducto, deleteProducto } = useContext(InventoryContext)
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow">
      {productos.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No hay productos registrados</div>
      ) : (
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Producto</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Categoría</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Cantidad</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Precio</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Total</th>
              <th className="px-6 py-3 text-center text-sm font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">
                  <div>
                    <p className="font-semibold">{p.nombre}</p>
                    <p className="text-xs text-gray-500">{p.descripcion}</p>
                  </div>
                </td>
                <td className="px-6 py-3">{p.categoria}</td>
                <td className="px-6 py-3 text-right">
                  <span
                    className={`px-2 py-1 rounded text-sm font-semibold ${
                      p.cantidad === 0
                        ? "bg-red-100 text-red-800"
                        : p.cantidad < 10
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                    }`}
                  >
                    {p.cantidad}
                  </span>
                </td>
                <td className="px-6 py-3 text-right">${p.precio.toFixed(2)}</td>
                <td className="px-6 py-3 text-right font-semibold">${(p.cantidad * p.precio).toFixed(2)}</td>
                <td className="px-6 py-3 text-center flex gap-2 justify-center">
                  <button
                    onClick={() => setEditingId(p.id)}
                    className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-sm rounded transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => deleteProducto(p.id)}
                    className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 text-sm rounded transition"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
