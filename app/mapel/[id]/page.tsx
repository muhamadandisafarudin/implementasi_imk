"use client"

import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ChevronUp } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"
import { MenuButton } from "@/components/menu-button"
import { BottomNav } from "@/components/bottom-nav"

const mataPelajaranData: Record<string, string> = {
  "1": "Matematika",
  "2": "Bahasa Indonesia",
  "3": "Fiqih",
  "4": "Akidah akhlak",
  "5": "PWL",
  "6": "JARKOM",
}

const pertemuanList = [
  { id: 1, nama: "Pertemuan 1" },
  { id: 2, nama: "Pertemuan 2" },
  { id: 3, nama: "Pertemuan 3" },
  { id: 4, nama: "Pertemuan 4" },
  { id: 5, nama: "Pertemuan 5" },
  { id: 6, nama: "Pertemuan 6" },
]

export default function MapelDetailPage() {
  const params = useParams()
  const router = useRouter()
  const mapelId = params.id as string
  const mapelName = mataPelajaranData[mapelId] || "Mata Pelajaran"

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <SchoolLogo size="sm" />
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Pencarian"
            className="w-full px-4 py-2 rounded-full bg-white text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-10"
          />
        </div>
      </header>

      <div className="px-4 mb-4">
        <button 
          onClick={() => router.back()}
          className="text-white hover:text-white/80 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 px-4 space-y-3">
        <MenuButton 
          label="Absensi" 
          href={`/mapel/${mapelId}/absensi`}
          variant="primary"
        />
        
        {pertemuanList.map((pertemuan) => (
          <MenuButton 
            key={pertemuan.id} 
            label={pertemuan.nama} 
            href={`/mapel/${mapelId}/pertemuan/${pertemuan.id}`}
          />
        ))}
      </div>

      <div className="flex justify-center py-4">
        <ChevronUp className="w-6 h-6 text-white" />
      </div>

      <BottomNav />
    </main>
  )
}
