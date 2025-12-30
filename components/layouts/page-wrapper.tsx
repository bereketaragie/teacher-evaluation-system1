import type React from "react"
import { Header } from "./header"
import { Footer } from "./footer"

interface PageWrapperProps {
  children: React.ReactNode
  user?: {
    name: string
    role: string
  }
  language?: "en" | "am"
  onLanguageChange?: (lang: "en" | "am") => void
  showHeader?: boolean
  showFooter?: boolean
}

export function PageWrapper({
  children,
  user,
  language = "en",
  onLanguageChange,
  showHeader = true,
  showFooter = true,
}: PageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showHeader && <Header user={user} language={language} onLanguageChange={onLanguageChange} />}
      <main className="flex-1">{children}</main>
      {showFooter && <Footer language={language} />}
    </div>
  )
}
