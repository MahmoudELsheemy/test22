"use client"

import { Navbar } from "./navbar"
import { useLanguageStore } from "@/lib/app-language-store"
import { getLanguageDirection } from "@/lib/i18n/config"

interface AppShellProps {
  children: React.ReactNode
  showNavbar?: boolean
}

export function AppShell({ children, showNavbar = true }: AppShellProps) {
  const language = useLanguageStore((state) => state.language)
  const hasHydrated = useLanguageStore((state) => state.hasHydrated)

  const dir = hasHydrated ? getLanguageDirection(language) : getLanguageDirection("ar")

  return (
    <div dir={dir} className="min-h-screen bg-background">
      {showNavbar && <Navbar />}
      <main>{children}</main>
    </div>
  )
}
