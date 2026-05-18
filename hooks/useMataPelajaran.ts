"use client"

import { useState, useEffect } from "react"

export interface MataPelajaran {
  id: number
  nama: string
}

const STORAGE_KEY = "lms_mata_pelajaran"

const DEFAULT_MAPEL: MataPelajaran[] = [
  { id: 1, nama: "Matematika" },
  { id: 2, nama: "Bahasa Indonesia" },
  { id: 3, nama: "Fiqih" },
  { id: 4, nama: "Akidah akhlak" },
  { id: 5, nama: "PWL" },
  { id: 6, nama: "JARKOM" },
]

export function useMataPelajaran() {
  const [mataPelajaran, setMataPelajaran] = useState<MataPelajaran[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setMataPelajaran(JSON.parse(stored))
      } else {
        setMataPelajaran(DEFAULT_MAPEL)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_MAPEL))
      }
    } catch {
      setMataPelajaran(DEFAULT_MAPEL)
    }
    setIsLoaded(true)
  }, [])

  const simpan = (list: MataPelajaran[]) => {
    setMataPelajaran(list)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  }

  const tambah = (nama: string) => {
    const baru: MataPelajaran = {
      id: Date.now(),
      nama: nama.trim(),
    }
    simpan([...mataPelajaran, baru])
  }

  const hapus = (id: number) => {
    simpan(mataPelajaran.filter((m) => m.id !== id))
  }

  return { mataPelajaran, tambah, hapus, isLoaded }
}