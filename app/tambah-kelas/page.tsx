"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"

interface Kelas {
  id: number
  nama: string
  tahun: string
}

export default function TambahKelasPage() {
  const router = useRouter()
  const [kelasList, setKelasList] = useState<Kelas[]>([
    // { id: 1, nama: "IX C", tahun: "2024-2025" },
  ])
  const [showForm, setShowForm] = useState(false)
  const [newKelas, setNewKelas] = useState({ nama: "", tahun: "" })

  const handleAddKelas = (e: React.FormEvent) => {
    e.preventDefault()
    const kelas: Kelas = {
      id: kelasList.length + 1,
      nama: newKelas.nama,
      tahun: newKelas.tahun,
    }
    setKelasList([...kelasList, kelas])
    setNewKelas({ nama: "", tahun: "" })
    setShowForm(false)
  }

  const handleDeleteKelas = (id: number) => {
    setKelasList(kelasList.filter((k) => k.id !== id))
  }

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <button
          onClick={() => router.back()}
          className="text-white hover:text-white/80 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white font-bold text-lg">Tambah Kelas</h1>
      </header>

      <div className="px-4 mb-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium hover:brightness-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          Tambah Kelas Baru
        </button>
      </div>

      {showForm && (
        <div className="px-4 mb-4">
          <form onSubmit={handleAddKelas} className="bg-card rounded-2xl p-4 space-y-3">
            <h3 className="font-bold text-card-foreground text-center">Kelas Baru</h3>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Nama Kelas
              </label>
              <input
                type="text"
                value={newKelas.nama}
                onChange={(e) => setNewKelas({ ...newKelas, nama: e.target.value })}
                placeholder=""
                className="w-full px-4 py-2 rounded-full bg-white border border-border text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Tahun Ajaran
              </label>
              <input
                type="text"
                value={newKelas.tahun}
                onChange={(e) => setNewKelas({ ...newKelas, tahun: e.target.value })}
                placeholder=" "
                className="w-full px-4 py-2 rounded-full bg-white border border-border text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-2 px-4 rounded-full bg-muted text-muted-foreground font-medium hover:bg-muted/80 transition-all"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-2 px-4 rounded-full bg-primary text-primary-foreground font-medium hover:brightness-95 transition-all"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex-1 px-4 space-y-3">
        <div className="bg-primary rounded-2xl p-4 mb-4">
          <h2 className="text-center font-bold text-primary-foreground">Daftar Kelas</h2>
        </div>

        {kelasList.length === 0 ? (
          <div className="bg-card rounded-2xl p-6 text-center">
            <p className="text-muted-foreground">Belum ada kelas</p>
          </div>
        ) : (
          kelasList.map((kelas) => (
            <div key={kelas.id} className="bg-card rounded-2xl p-4 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-bold text-card-foreground">{kelas.nama}</h3>
                <p className="text-sm text-muted-foreground">Tahun {kelas.tahun}</p>
              </div>
              <button
                onClick={() => handleDeleteKelas(kelas.id)}
                className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </main>
  )
}
