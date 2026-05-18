"use client"

import { useState, useEffect } from "react"

export interface Profile {
  nama: string
  kelas: string
  hobi: string
  status: string
  avatar: string // base64 string atau path default
}

const STORAGE_KEY = "lms_profile"

const DEFAULT_PROFILE: Profile = {
  nama: "andi",
  kelas: "IX C",
  hobi: "main ml",
  status: "siswa",
  avatar: "/images/logo-sekolah.png",
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setProfile(JSON.parse(stored))
      }
    } catch {
      // pakai default
    }
    setIsLoaded(true)
  }, [])

  const simpan = (data: Profile) => {
    setProfile(data)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  return { profile, simpan, isLoaded }
}