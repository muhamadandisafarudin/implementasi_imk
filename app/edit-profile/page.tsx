"use client"

import { useRef } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Camera } from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"
import { useProfile } from "@/hooks/useProfile"

export default function EditProfilePage() {
  const router = useRouter()
  const { profile, simpan } = useProfile()
  const fotoInputRef = useRef<HTMLInputElement>(null)

  // Ubah field teks
  const handleChange = (field: string, value: string) => {
    simpan({ ...profile, [field]: value })
  }

  // Ubah foto → konversi ke base64 agar tersimpan di localStorage
  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      simpan({ ...profile, avatar: reader.result as string })
    }
    reader.readAsDataURL(file)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/profile")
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
        <h1 className="text-white font-bold text-lg">Edit Profile</h1>
      </header>

      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Tombol ganti foto */}
          <button
            type="button"
            onClick={() => fotoInputRef.current?.click()}
            className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg"
          >
            <Camera className="w-4 h-4" />
          </button>
          <input
            ref={fotoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFotoChange}
          />
        </div>
      </div>

      <form onSubmit={handleSave} className="flex-1 px-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">Nama</label>
          <input
            type="text"
            value={profile.nama}
            onChange={(e) => handleChange("nama", e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-card text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Kelas</label>
          <input
            type="text"
            value={profile.kelas}
            onChange={(e) => handleChange("kelas", e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-card text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Hobi</label>
          <input
            type="text"
            value={profile.hobi}
            onChange={(e) => handleChange("hobi", e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-card text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Status</label>
          <input
            type="text"
            value={profile.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-card text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full py-3 px-6 rounded-full bg-primary text-primary-foreground font-bold hover:brightness-95 transition-all"
          >
            Simpan
          </button>
        </div>
      </form>

      <BottomNav />
    </main>
  )
}