"use client"

import { DashboardLayout } from "@/components/mvp/dashboard-layout"

export default function MVPLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardLayout>{children}</DashboardLayout>
}
