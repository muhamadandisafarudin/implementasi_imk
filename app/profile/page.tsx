"use client"

import { ChevronUp } from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"
import { useProfile } from "@/hooks/useProfile"

export default function ProfilePage() {
  const { profile, isLoaded } = useProfile()

  return (
    <main className="min-h-screen bg-background flex flex-col max-w-md mx-auto pb-20">
      <header className="text-center py-6">
        <h1 className="text-2xl font-bold text-white italic tracking-wider">PROFILE</h1>
      </header>

      <div className="flex justify-center mb-8">
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/30">
          {isLoaded && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatar}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      <div className="flex-1 px-6 space-y-4">
        <div className="bg-card rounded-full px-6 py-3 shadow-sm">
          <p className="text-card-foreground">
            <span className="font-semibold">Nama : </span>{profile.nama}
          </p>
        </div>

        <div className="bg-card rounded-full px-6 py-3 shadow-sm">
          <p className="text-card-foreground">
            <span className="font-semibold">Kelas : </span>{profile.kelas}
          </p>
        </div>

        <div className="bg-card rounded-full px-6 py-3 shadow-sm">
          <p className="text-card-foreground">
            <span className="font-semibold">Hobi : </span>{profile.hobi}
          </p>
        </div>

        <div className="bg-card rounded-full px-6 py-3 shadow-sm">
          <p className="text-card-foreground">
            <span className="font-semibold">Status : </span>{profile.status}
          </p>
        </div>
      </div>

      <div className="flex justify-center py-4">
        <ChevronUp className="w-6 h-6 text-white" />
      </div>

      <BottomNav />
    </main>
  )
}