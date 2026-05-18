"use client"

import { Settings, Home, Users } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/settings", icon: Settings, label: "Settings" },
    { href: "/home", icon: Home, label: "Home" },
    { href: "/profile", icon: Users, label: "Profile" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-white/20 px-8 py-4 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`p-2 rounded-lg transition-colors ${
                isActive ? "text-primary-foreground" : "text-primary-foreground/70 hover:text-primary-foreground"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="sr-only">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
