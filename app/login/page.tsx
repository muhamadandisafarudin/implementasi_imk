"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulasi login
    setTimeout(() => {
      localStorage.setItem("lms_user", JSON.stringify({ username, name: "Ellish", kelas: "IX C" }))
      router.push("/home")
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center px-6 py-12 max-w-md mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold text-black italic">Selamat Datang</h1>
        <h2 className="text-lg font-bold text-black italic">Di LMS MTS ISLAMIYAH SAYANG</h2>
        <h3 className="text-lg font-bold text-black italic">CIANJUR</h3>
      </div>

      <div className="mb-10">
        <SchoolLogo size="lg" />
      </div>

      <form onSubmit={handleLogin} className="w-full space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-white text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-white text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-6 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:brightness-95 transition-all disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "LOGIN"}
          </button>
        </div>
      </form>
    </main>
  )
}
