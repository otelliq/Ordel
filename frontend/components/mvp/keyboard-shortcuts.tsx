'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useToast } from './toast'

export function useKeyboardShortcuts() {
  const router = useRouter()
  const { addToast } = useToast()

  React.useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K - Quick search (future feature)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        addToast({
          type: 'info',
          message: 'Quick search coming soon!',
          duration: 2000
        })
      }

      // Cmd/Ctrl + D - Dashboard
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault()
        router.push('/mvp/dashboard')
      }

      // Cmd/Ctrl + O - Orders
      if ((e.metaKey || e.ctrlKey) && e.key === 'o') {
        e.preventDefault()
        router.push('/mvp/orders')
      }

      // Cmd/Ctrl + U - Customers (Users)
      if ((e.metaKey || e.ctrlKey) && e.key === 'u') {
        e.preventDefault()
        router.push('/mvp/customers')
      }

      // Cmd/Ctrl + , - Settings
      if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault()
        router.push('/mvp/settings')
      }

      // ? - Show shortcuts help
      if (e.key === '?' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const activeElement = document.activeElement
        const isTyping = activeElement?.tagName === 'INPUT' || 
                        activeElement?.tagName === 'TEXTAREA' ||
                        activeElement?.hasAttribute('contenteditable')
        
        if (!isTyping) {
          e.preventDefault()
          addToast({
            type: 'info',
            message: 'Shortcuts: ⌘D Dashboard, ⌘O Orders, ⌘U Customers, ⌘, Settings',
            duration: 5000
          })
        }
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [router, addToast])
}
