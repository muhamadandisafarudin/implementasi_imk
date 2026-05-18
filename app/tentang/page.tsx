"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { SchoolLogo } from "@/components/school-logo"
import { BottomNav } from "@/components/bottom-nav"

export default function TentangPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="flex items-center gap-3 px-4 py-4">
        <button
          onClick={() => router.back()}
          className="text-white hover:text-white/80 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-white font-bold text-lg">Tentang Kami</h1>
      </header>

      <div className="flex justify-center py-6">
        <SchoolLogo size="lg" />
      </div>

      <div className="flex-1 px-6 space-y-4">
        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-card-foreground text-lg mb-3 text-center">
            MTS Islamiyah Sayang
          </h2>
          <p className="text-muted-foreground text-sm text-center mb-4">
            Cianjur, Jawa Barat
          </p>
          <div className="space-y-3 text-sm text-card-foreground">
            <p>
              MTS Islamiyah Sayang adalah lembaga pendidikan Islam yang berlokasi di Cianjur, Jawa Barat. 
              Sekolah ini berkomitmen untuk memberikan pendidikan berkualitas dengan nilai-nilai Islami.
            </p>
            <p>
              Learning Management System (LMS) ini dibuat untuk memudahkan proses pembelajaran 
              antara guru dan siswa secara digital.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-card-foreground mb-3">Fitur LMS</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>- Akses mata pelajaran</li>
            <li>- Input dan lihat absensi</li>
            <li>- Lihat dan kumpul tugas</li>
            <li>- Manajemen profil siswa</li>
          </ul>
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-card-foreground mb-3">Kontak</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Email: Mhmdandi442@gmail.com</p>
            <p>Telepon: 08212260490</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
