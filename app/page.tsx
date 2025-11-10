"use client"

import { useContext } from "react"
import { AuthContext } from "@/context/auth-context"
import LoginPage from "@/components/login-page"
import DashboardLayout from "@/components/dashboard-layout"

export default function Home() {
  const { user } = useContext(AuthContext)

  if (!user) {
    return <LoginPage />
  }

  return <DashboardLayout />
}
