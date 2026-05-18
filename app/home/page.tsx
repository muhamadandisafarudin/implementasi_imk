"use client"

import { useState } from "react"
import { Search, ChevronUp } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"
import { MenuButton } from "@/components/menu-button"
import { BottomNav } from "@/components/bottom-nav"

const mataPelajaran = [
  { id: 1, nama: "Matematika" },
  { id: 2, nama: "Bahasa Indonesia" },
  { id: 3, nama: "Fiqih" },
  { id: 4, nama: "Akidah akhlak" },
  { id: 5, nama: "PWL" },
  { id: 6, nama: "JARKOM" },
]

export default function HomePage() {
  const [search, setSearch] = useState("")

  const filtered = mataPelajaran.filter((mp) =>
    mp.nama.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <SchoolLogo size="sm" />
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Pencarian"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-full bg-white text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-10"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
      </header>

      <div className="px-4 mb-6">
        <h1 className="text-lg font-bold text-white italic">Mata Pelajaran Tahun 2024-2025</h1>
      </div>

      <div className="flex-1 px-4 space-y-3">
        {filtered.map((mp) => (
          <MenuButton key={mp.id} label={mp.nama} href={`/mapel/${mp.id}`} />
        ))}
      </div>

      <div className="flex justify-center py-4">
        <ChevronUp className="w-6 h-6 text-white" />
      </div>

      <BottomNav />
    </main>
  )
}
