"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"

const pages = [
  { path: "/commercial", label: "Commercial" },
  { path: "/directing", label: "Indie" },
  { path: "/performing-arts", label: "Performing Arts" },
  { path: "/other", label: "Other" },
  { path: "/about", label: "About" },
]

export default function PageNavigation() {
  const pathname = usePathname()
  const currentIndex = pages.findIndex(p => p.path === pathname)

  if (currentIndex === -1) return null

  const prev = pages[(currentIndex - 1 + pages.length) % pages.length]
  const next = pages[(currentIndex + 1) % pages.length]

  return (
    <>
      <Link
        href={prev.path}
        className="fixed left-2 md:left-8 top-1/2 -translate-y-1/2 z-40 group flex items-center gap-1 text-black hover:text-gray-500 transition-colors"
        aria-label={`Previous: ${prev.label}`}
      >
        <ChevronLeft size={20} strokeWidth={1.5} />
        <span className="hidden group-hover:block text-xs tracking-wide uppercase">
          {prev.label}
        </span>
      </Link>

      <Link
        href={next.path}
        className="fixed right-2 md:right-8 top-1/2 -translate-y-1/2 z-40 group flex items-center gap-1 text-black hover:text-gray-500 transition-colors"
        aria-label={`Next: ${next.label}`}
      >
        <span className="hidden group-hover:block text-xs tracking-wide uppercase">
          {next.label}
        </span>
        <ChevronRight size={20} strokeWidth={1.5} />
      </Link>
    </>
  )
}
