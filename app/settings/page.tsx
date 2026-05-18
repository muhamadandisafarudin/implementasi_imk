"use client"

import { useRouter } from "next/navigation"
import { SchoolLogo } from "@/components/school-logo"
import { BottomNav } from "@/components/bottom-nav"

export default function SettingsPage() {
  const router = useRouter()

  const menuItems = [
    { label: "Tentang kami", href: "/tentang" },
    { label: "Edit Profile", href: "/edit-profile" },
    { label: "Tambah Kelas", href: "/tambah-kelas" },
  ]

  const handleLogout = () => {
    localStorage.removeItem("lms_user")
    router.push("/login")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <div className="flex justify-center py-8">
        <SchoolLogo size="lg" />
      </div>

      <div className="flex-1 px-6 space-y-4">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => router.push(item.href)}
            className="w-full bg-card rounded-full px-6 py-3 text-card-foreground font-medium shadow-sm hover:bg-muted transition-colors"
          >
            {item.label}
          </button>
        ))}

        <button
          onClick={handleLogout}
          className="w-full bg-primary rounded-full px-6 py-3 text-primary-foreground font-medium shadow-sm hover:brightness-95 transition-all"
        >
          Logout
        </button>
      </div>

      <BottomNav />
    </main>
  )
}
