import { ChevronRight } from "lucide-react"
import Link from "next/link"

interface MenuButtonProps {
  label: string
  href: string
  variant?: "primary" | "secondary"
}

export function MenuButton({ label, href, variant = "secondary" }: MenuButtonProps) {
  const baseStyles = "flex items-center justify-between w-full px-6 py-3 rounded-full font-medium transition-all shadow-sm"
  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:brightness-95",
    secondary: "bg-card text-card-foreground hover:bg-muted",
  }

  return (
    <Link href={href} className={`${baseStyles} ${variantStyles[variant]}`}>
      <span>{label}</span>
      <ChevronRight className="w-5 h-5" />
    </Link>
  )
}
