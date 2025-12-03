"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function MVPIndexPage() {
  const router = useRouter()

  useEffect(() => {
    router.push("/mvp/dashboard")
  }, [router])

  return null
}
