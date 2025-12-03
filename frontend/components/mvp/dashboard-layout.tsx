"use client"

import { ReactNode } from "react"
import { Sidebar } from "@/components/mvp/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ToastProvider } from "@/components/mvp/toast"
import { useKeyboardShortcuts } from "@/components/mvp/keyboard-shortcuts"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <ToastProvider>
      <DashboardContent>{children}</DashboardContent>
    </ToastProvider>
  )
}

function DashboardContent({ children }: DashboardLayoutProps) {
  useKeyboardShortcuts()
  
  return (
    <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 border-b border-border bg-background/95 backdrop-blur-sm flex items-center justify-between px-6 lg:px-8">
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      </div>
  )
}
