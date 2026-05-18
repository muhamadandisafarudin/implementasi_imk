"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Check, X } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"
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
  { id: 1, tanggal: "01/10/2026" },
  { id: 2, tanggal: "08/10/2026" },
  { id: 3, tanggal: "15/10/2026" },
  { id: 4, tanggal: "22/10/2026" },
  { id: 5, tanggal: "29/10/2026" },
  { id: 6, tanggal: "05/11/2026" },
]

type StatusAbsen = "hadir" | "izin" | "sakit" | "mancing" | null

export default function AbsensiPage() {
  const params = useParams()
  const router = useRouter()
  const mapelId = params.id as string
  const mapelName = mataPelajaranData[mapelId] || "Mata Pelajaran"

  const [absensi, setAbsensi] = useState<Record<number, StatusAbsen>>({})

  const handleAbsen = (pertemuanId: number, status: StatusAbsen) => {
    setAbsensi((prev) => ({
      ...prev,
      [pertemuanId]: prev[pertemuanId] === status ? null : status,
    }))
  }

  const handleSimpan = () => {
    alert("Absensi berhasil disimpan!")
    router.back()
  }

  const getStatusColor = (pertemuanId: number, status: StatusAbsen) => {
    if (absensi[pertemuanId] === status) {
      switch (status) {
        case "hadir":
          return "bg-green-500 text-white"
        case "izin":
          return "bg-blue-500 text-white"
        case "sakit":
          return "bg-yellow-500 text-white"
        case "mancing":
          return "bg-red-500 text-white"
        default:
          return "bg-white text-card-foreground"
      }
    }
    return "bg-white text-card-foreground hover:bg-muted"
  }

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <SchoolLogo size="sm" />
        <div className="flex-1">
          <h1 className="text-white font-bold">Absensi - {mapelName}</h1>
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

      <div className="flex-1 px-4 space-y-3 overflow-y-auto">
        <div className="bg-primary rounded-2xl p-4 mb-4">
          <h2 className="text-center font-bold text-primary-foreground">Input Kehadiran</h2>
        </div>

        {pertemuanList.map((pertemuan) => (
          <div key={pertemuan.id} className="bg-card rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-card-foreground">Pertemuan {pertemuan.id}</span>
              <span className="text-sm text-muted-foreground">{pertemuan.tanggal}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => handleAbsen(pertemuan.id, "hadir")}
                className={`px-2 py-2 rounded-full text-xs font-medium transition-all ${getStatusColor(pertemuan.id, "hadir")}`}
              >
                Hadir
              </button>
              <button
                onClick={() => handleAbsen(pertemuan.id, "izin")}
                className={`px-2 py-2 rounded-full text-xs font-medium transition-all ${getStatusColor(pertemuan.id, "izin")}`}
              >
                Izin
              </button>
              <button
                onClick={() => handleAbsen(pertemuan.id, "sakit")}
                className={`px-2 py-2 rounded-full text-xs font-medium transition-all ${getStatusColor(pertemuan.id, "sakit")}`}
              >
                Sakit
              </button>
              <button
                onClick={() => handleAbsen(pertemuan.id, "mancing")}
                className={`px-2 py-2 rounded-full text-xs font-medium transition-all ${getStatusColor(pertemuan.id, "mancing")}`}
              >
                mancing
              </button>
            </div>
          </div>
        ))}

        <div className="pt-4">
          <button
            onClick={handleSimpan}
            className="w-full py-3 px-6 rounded-full bg-primary text-primary-foreground font-bold hover:brightness-95 transition-all"
          >
            Simpan Absensi
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
