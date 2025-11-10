"use client"

import type { Movement } from "@/context/inventory-context"

interface MovimientoListProps {
  movimientos: Movement[]
}

export default function MovimientoList({ movimientos }: MovimientoListProps) {
  const sortedMovimientos = [...movimientos].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow">
      {movimientos.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No hay movimientos registrados</div>
      ) : (
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Tipo</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Cantidad</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Fecha</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Motivo</th>
            </tr>
          </thead>
          <tbody>
            {sortedMovimientos.map((m) => (
              <tr key={m.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded text-sm font-semibold ${
                      m.tipo === "entrada"
                        ? "bg-green-100 text-green-800"
                        : m.tipo === "salida"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {m.tipo.charAt(0).toUpperCase() + m.tipo.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-3 font-semibold">{m.cantidad}</td>
                <td className="px-6 py-3">{new Date(m.fecha).toLocaleString("es-ES")}</td>
                <td className="px-6 py-3">{m.motivo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
