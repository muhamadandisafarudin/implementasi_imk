"use client"

import { useState, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Plus, FileText, Calendar, Upload, X, FileImage, File } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"
import { BottomNav } from "@/components/bottom-nav"
// import { useMataPelajaran } from "@/hooks/useMataPelajaran"

interface Tugas {
  id: number
  judul: string
  deskripsi: string
  deadline: string
  status: "belum" | "selesai"
}

interface FileTugas {
  id: number
  nama: string
  ukuran: string
  tipe: string
  url: string // object URL untuk preview
}

const initialTugas: Tugas[] = [
  {
    id: 1,
    judul: "Latihan Soal Bab 1",
    deskripsi: "Kerjakan latihan soal halaman 25-30",
    deadline: "15/10/2024",
    status: "selesai",
  },
  {
    id: 2,
    judul: "Resume Materi",
    deskripsi: "Buat resume materi pertemuan ini",
    deadline: "18/10/2024",
    status: "belum",
  },
]

function formatUkuran(bytes: number): string {
  if (bytes < 1024) return bytes + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

function getFileIcon(tipe: string) {
  if (tipe.startsWith("image/")) return <FileImage className="w-5 h-5 text-blue-500" />
  if (tipe === "application/pdf") return <FileText className="w-5 h-5 text-red-500" />
  return <File className="w-5 h-5 text-gray-500" />
}

export default function PertemuanPage() {
  const params = useParams()
  const router = useRouter()
  const mapelId = params.id as string
  const pertemuanId = params.pertemuanId as string

  // // Ambil nama mapel dari localStorage via hook
  // const { mataPelajaran } = useMataPelajaran()
  // const mapel = mataPelajaran.find((m) => String(m.id) === mapelId)
  // const mapelName = mapel?.nama ?? "Mata Pelajaran"

  const [tugasList, setTugasList] = useState<Tugas[]>(initialTugas)
  const [showForm, setShowForm] = useState(false)
  const [newTugas, setNewTugas] = useState({ judul: "", deskripsi: "", deadline: "" })

  // State untuk file yang sudah diupload
  const [fileList, setFileList] = useState<FileTugas[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAddTugas = (e: React.FormEvent) => {
    e.preventDefault()
    const tugas: Tugas = {
      id: tugasList.length + 1,
      judul: newTugas.judul,
      deskripsi: newTugas.deskripsi,
      deadline: newTugas.deadline,
      status: "belum",
    }
    setTugasList([...tugasList, tugas])
    setNewTugas({ judul: "", deskripsi: "", deadline: "" })
    setShowForm(false)
  }

  const handleToggleStatus = (id: number) => {
    setTugasList(
      tugasList.map((t) =>
        t.id === id ? { ...t, status: t.status === "belum" ? "selesai" : "belum" } : t
      )
    )
  }

  // Proses file yang dipilih / di-drop
  const prosesFile = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const baru: FileTugas[] = Array.from(files).map((file) => ({
      id: Date.now() + Math.random(),
      nama: file.name,
      ukuran: formatUkuran(file.size),
      tipe: file.type,
      url: URL.createObjectURL(file),
    }))
    setFileList((prev) => [...prev, ...baru])
  }

  const hapusFile = (id: number) => {
    setFileList((prev) => {
      const file = prev.find((f) => f.id === id)
      if (file) URL.revokeObjectURL(file.url) // bebaskan memori
      return prev.filter((f) => f.id !== id)
    })
  }

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <SchoolLogo size="sm" />
        {/* <div className="flex-1">
          <h1 className="text-white font-bold">{mapelName}</h1>
          <p className="text-white/80 text-sm">Pertemuan {pertemuanId}</p>
        </div> */}
      </header>

      <div className="px-4 mb-4 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="text-white hover:text-white/80 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium hover:brightness-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          Tambah Tugas
        </button>
      </div>

      {showForm && (
        <div className="px-4 mb-4">
          <form onSubmit={handleAddTugas} className="bg-card rounded-2xl p-4 space-y-3">
            <h3 className="font-bold text-card-foreground text-center">Input Tugas Baru</h3>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Judul Tugas
              </label>
              <input
                type="text"
                value={newTugas.judul}
                onChange={(e) => setNewTugas({ ...newTugas, judul: e.target.value })}
                className="w-full px-4 py-2 rounded-full bg-white border border-border text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Deskripsi
              </label>
              <textarea
                value={newTugas.deskripsi}
                onChange={(e) => setNewTugas({ ...newTugas, deskripsi: e.target.value })}
                className="w-full px-4 py-2 rounded-2xl bg-white border border-border text-card-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={3}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Deadline
              </label>
              <input
                type="date"
                value={newTugas.deadline}
                onChange={(e) => setNewTugas({ ...newTugas, deadline: e.target.value })}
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

      <div className="flex-1 px-4 space-y-3 overflow-y-auto">
        <div className="bg-primary rounded-2xl p-4 mb-4">
          <h2 className="text-center font-bold text-primary-foreground">Daftar Tugas</h2>
        </div>

        {tugasList.length === 0 ? (
          <div className="bg-card rounded-2xl p-6 text-center">
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
            <p className="text-muted-foreground">Belum ada tugas</p>
          </div>
        ) : (
          tugasList.map((tugas) => (
            <div key={tugas.id} className="bg-card rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-card-foreground">{tugas.judul}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tugas.status === "selesai"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {tugas.status === "selesai" ? "Selesai" : "Belum"}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{tugas.deskripsi}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Deadline: {tugas.deadline}</span>
                </div>
                <button
                  onClick={() => handleToggleStatus(tugas.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    tugas.status === "selesai"
                      ? "bg-muted text-muted-foreground hover:bg-muted/80"
                      : "bg-primary text-primary-foreground hover:brightness-95"
                  }`}
                >
                  {tugas.status === "selesai" ? "Batalkan" : "Selesai"}
                </button>
              </div>
            </div>
          ))
        )}

        {/* Upload Tugas */}
        <div className="bg-card rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold text-card-foreground mb-3 flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload Tugas
          </h3>

          {/* Drop zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
              prosesFile(e.dataTransfer.files)
            }}
            className="border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors"
            style={{ borderColor: isDragging ? "hsl(var(--primary))" : undefined }}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.jpg,.png"
              multiple
              onChange={(e) => prosesFile(e.target.files)}
            />
            <FileText className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Klik atau drag file ke sini</p>
            <p className="text-xs mt-1 text-muted-foreground">PDF, DOC, JPG, PNG (Max 5MB)</p>
          </div>

          {/* Daftar file yang sudah diupload */}
          {fileList.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                File Terupload ({fileList.length})
              </p>
              {fileList.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-3 bg-muted/50 rounded-xl px-3 py-2.5"
                >
                  {/* Icon berdasarkan tipe */}
                  <div className="flex-shrink-0">{getFileIcon(file.tipe)}</div>

                  {/* Preview gambar kecil jika tipe image */}
                  {file.tipe.startsWith("image/") && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={file.url}
                      alt={file.nama}
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                  )}

                  {/* Info file */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-card-foreground truncate">{file.nama}</p>
                    <p className="text-xs text-muted-foreground">{file.ukuran}</p>
                  </div>

                  {/* Tombol hapus */}
                  <button
                    onClick={() => hapusFile(file.id)}
                    className="flex-shrink-0 p-1 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label="Hapus file"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </main>
  )
}