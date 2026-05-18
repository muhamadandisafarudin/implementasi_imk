import { Images } from "lucide-react"
import Image from "next/image"

interface SchoolLogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function SchoolLogo({ size = "md", className = "" }: SchoolLogoProps) {
  const sizes = {
    sm: 50,
    md: 80,
    lg: 150,
  }

  return (
    <Image
      src="/images/logo-sekolah.png"
      alt="Logo MTS Islamiyah Sayang"
      width={sizes[size]}
      height={sizes[size]}
      className={`object-contain ${className}`}
      priority
    />
  )
}
