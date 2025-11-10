import type React from "react"
import type { Metadata } from "next"
import { AuthProvider } from "@/context/auth-context"
import { InventoryProvider } from "@/context/inventory-context"
import "./globals.css"

export const metadata: Metadata = {
  title: "SIGI - Sistema Integral de Gestión de Inventarios",
  description: "Gestión de inventarios para PyMEs minoristas",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <InventoryProvider>{children}</InventoryProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
