"use client"

import { useContext, useState } from "react"
import { InventoryContext } from "@/context/inventory-context"

export default function ReportesModule() {
  const { productos, movimientos } = useContext(InventoryContext)
  const [reportType, setReportType] = useState("inventario")

  const handleExportPDF = () => {
    alert("PDF exportado: reporte-" + reportType + ".pdf")
  }

  const handleExportExcel = () => {
    alert("Excel exportado: reporte-" + reportType + ".xlsx")
  }

  const totalValue = productos.reduce((sum, p) => sum + p.cantidad * p.precio, 0)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Reportes</h2>

      {/* Report Type Selector */}
      <div className="bg-white rounded-lg p-4">
        <label className="block text-sm font-medium text-gray-700 mb-3">Tipo de Reporte</label>
        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="inventario">Inventario General</option>
          <option value="movimientos">Movimientos</option>
          <option value="stockbajo">Stock Bajo</option>
          <option value="valor">Valor del Inventario</option>
        </select>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleExportPDF}
          className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition flex items-center gap-2"
        >
          📄 Exportar PDF
        </button>
        <button
          onClick={handleExportExcel}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition flex items-center gap-2"
        >
          📊 Exportar Excel
        </button>
      </div>

      {/* Report Content */}
      {reportType === "inventario" && <ReporteInventario productos={productos} />}
      {reportType === "movimientos" && <ReporteMovimientos movimientos={movimientos} />}
      {reportType === "stockbajo" && <ReporteStockBajo productos={productos} />}
      {reportType === "valor" && <ReporteValor productos={productos} totalValue={totalValue} />}
    </div>
  )
}

function ReporteInventario({ productos }: any) {
  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">Producto</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Categoría</th>
            <th className="px-6 py-3 text-right text-sm font-semibold">Cantidad</th>
            <th className="px-6 py-3 text-right text-sm font-semibold">Precio</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p: any) => (
            <tr key={p.id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-3">{p.nombre}</td>
              <td className="px-6 py-3">{p.categoria}</td>
              <td className="px-6 py-3 text-right">{p.cantidad}</td>
              <td className="px-6 py-3 text-right">${p.precio.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ReporteMovimientos({ movimientos }: any) {
  return (
    <div className="bg-white rounded-lg overflow-hidden">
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
          {movimientos.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-3 text-center text-gray-500">
                Sin movimientos registrados
              </td>
            </tr>
          ) : (
            movimientos.map((m: any) => (
              <tr key={m.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">{m.tipo}</span>
                </td>
                <td className="px-6 py-3">{m.cantidad}</td>
                <td className="px-6 py-3">{m.fecha}</td>
                <td className="px-6 py-3">{m.motivo}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

function ReporteStockBajo({ productos }: any) {
  const lowStock = productos.filter((p: any) => p.cantidad < 10)
  return (
    <div className="bg-white rounded-lg overflow-hidden">
      {lowStock.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No hay productos con stock bajo</div>
      ) : (
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Producto</th>
              <th className="px-6 py-3 text-right text-sm font-semibold">Stock Actual</th>
              <th className="px-6 py-3 text-center text-sm font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody>
            {lowStock.map((p: any) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{p.nombre}</td>
                <td className="px-6 py-3 text-right">{p.cantidad}</td>
                <td className="px-6 py-3 text-center">
                  <span
                    className={
                      p.cantidad === 0
                        ? "px-2 py-1 bg-red-100 text-red-800 rounded text-sm"
                        : "px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm"
                    }
                  >
                    {p.cantidad === 0 ? "Agotado" : "Bajo"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

function ReporteValor({ productos, totalValue }: any) {
  const byCategory = productos.reduce((acc: any, p: any) => {
    const cat = p.categoria
    acc[cat] = (acc[cat] || 0) + p.cantidad * p.precio
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-lg p-6">
        <p className="text-gray-600">Valor Total del Inventario</p>
        <p className="text-4xl font-bold text-blue-600">${totalValue.toFixed(2)}</p>
      </div>

      <div className="bg-white rounded-lg p-6">
        <h3 className="font-bold mb-4">Por Categoría</h3>
        {Object.entries(byCategory).map(([cat, value]: any) => (
          <div key={cat} className="flex justify-between items-center py-2 border-b">
            <span>{cat}</span>
            <span className="font-semibold">${value.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
