"use client"

import { createContext, useState, useEffect, type ReactNode } from "react"

export interface Product {
  id: string
  nombre: string
  cantidad: number
  precio: number
  descripcion: string
  categoria: string
}

export interface Movement {
  id: string
  tipo: "entrada" | "salida" | "ajuste"
  cantidad: number
  fecha: string
  id_producto: string
  id_usuario: string
  motivo: string
}

interface InventoryContextType {
  productos: Product[]
  movimientos: Movement[]
  addProducto: (producto: Product) => void
  updateProducto: (id: string, producto: Partial<Product>) => void
  deleteProducto: (id: string) => void
  addMovimiento: (movimiento: Movement) => void
  getProductoById: (id: string) => Product | undefined
  getMovimientosByProducto: (id_producto: string) => Movement[]
}

export const InventoryContext = createContext<InventoryContextType>({
  productos: [],
  movimientos: [],
  addProducto: () => {},
  updateProducto: () => {},
  deleteProducto: () => {},
  addMovimiento: () => {},
  getProductoById: () => undefined,
  getMovimientosByProducto: () => [],
})

const MOCK_PRODUCTOS: Product[] = [
  {
    id: "1",
    nombre: "Laptop HP",
    cantidad: 15,
    precio: 899.99,
    descripcion: 'Laptop HP 15.6"',
    categoria: "Electrónica",
  },
  {
    id: "2",
    nombre: "Mouse Logitech",
    cantidad: 45,
    precio: 29.99,
    descripcion: "Mouse inalámbrico",
    categoria: "Accesorios",
  },
  {
    id: "3",
    nombre: "Teclado Mecánico",
    cantidad: 3,
    precio: 149.99,
    descripcion: "Teclado RGB",
    categoria: "Accesorios",
  },
  {
    id: "4",
    nombre: 'Monitor LG 24"',
    cantidad: 8,
    precio: 199.99,
    descripcion: "Monitor Full HD",
    categoria: "Pantallas",
  },
]

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [productos, setProductos] = useState<Product[]>([])
  const [movimientos, setMovimientos] = useState<Movement[]>([])

  useEffect(() => {
    const savedProductos = localStorage.getItem("sigi_productos")
    const savedMovimientos = localStorage.getItem("sigi_movimientos")

    if (savedProductos) {
      setProductos(JSON.parse(savedProductos))
    } else {
      setProductos(MOCK_PRODUCTOS)
      localStorage.setItem("sigi_productos", JSON.stringify(MOCK_PRODUCTOS))
    }

    if (savedMovimientos) {
      setMovimientos(JSON.parse(savedMovimientos))
    }
  }, [])

  const addProducto = (producto: Product) => {
    const newProductos = [...productos, producto]
    setProductos(newProductos)
    localStorage.setItem("sigi_productos", JSON.stringify(newProductos))
  }

  const updateProducto = (id: string, updates: Partial<Product>) => {
    const newProductos = productos.map((p) => (p.id === id ? { ...p, ...updates } : p))
    setProductos(newProductos)
    localStorage.setItem("sigi_productos", JSON.stringify(newProductos))
  }

  const deleteProducto = (id: string) => {
    const newProductos = productos.filter((p) => p.id !== id)
    setProductos(newProductos)
    localStorage.setItem("sigi_productos", JSON.stringify(newProductos))
  }

  const addMovimiento = (movimiento: Movement) => {
    const newMovimientos = [...movimientos, movimiento]
    setMovimientos(newMovimientos)
    localStorage.setItem("sigi_movimientos", JSON.stringify(newMovimientos))

    const producto = productos.find((p) => p.id === movimiento.id_producto)
    if (producto) {
      let nuevaCantidad = producto.cantidad
      if (movimiento.tipo === "entrada") nuevaCantidad += movimiento.cantidad
      if (movimiento.tipo === "salida") nuevaCantidad -= movimiento.cantidad
      if (movimiento.tipo === "ajuste") nuevaCantidad = movimiento.cantidad
      updateProducto(movimiento.id_producto, { cantidad: nuevaCantidad })
    }
  }

  const getProductoById = (id: string) => productos.find((p) => p.id === id)

  const getMovimientosByProducto = (id_producto: string) => movimientos.filter((m) => m.id_producto === id_producto)

  return (
    <InventoryContext.Provider
      value={{
        productos,
        movimientos,
        addProducto,
        updateProducto,
        deleteProducto,
        addMovimiento,
        getProductoById,
        getMovimientosByProducto,
      }}
    >
      {children}
    </InventoryContext.Provider>
  )
}
