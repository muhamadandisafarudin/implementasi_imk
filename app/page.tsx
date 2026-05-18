"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { SchoolLogo } from "@/components/school-logo"

export default function SplashPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      router.push("/login")
    }, 2500)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <main className="min-h-screen bg-background flex items-center justify-center max-w-md mx-auto">
      <div className={`transition-opacity duration-500 ${mounted ? "opacity-100" : "opacity-0"}`}>
        <SchoolLogo size="lg" />
      </div>
    </main>
  )
}
