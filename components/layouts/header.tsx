"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, Globe } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface HeaderProps {
  user?: {
    name: string
    role: string
  }
  language?: "en" | "am"
  onLanguageChange?: (lang: "en" | "am") => void
}

export function Header({ user, language = "en", onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/woldia-logo.jpg" alt="Woldia University Logo" width={48} height={48} className="rounded-full" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              {language === "en" ? "Woldia University" : "ወልድያ ዩኒቨርሲቲ"}
            </span>
            <span className="text-xs text-muted-foreground">
              {language === "en" ? "Teacher Evaluation System" : "የመምህራን ግምገማ ስርዓት"}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {onLanguageChange && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Globe className="h-4 w-4 mr-2" />
                  {language === "en" ? "EN" : "አማ"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onLanguageChange("en")}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onLanguageChange("am")}>አማርኛ (Amharic)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {user && (
            <>
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-medium text-foreground">{user.name}</span>
                <span className="text-xs text-muted-foreground capitalize">{user.role.replace("_", " ")}</span>
              </div>
              <form action="/api/auth/logout" method="POST">
                <Button variant="ghost" size="sm" type="submit">
                  <LogOut className="h-4 w-4 mr-2" />
                  {language === "en" ? "Logout" : "ውጣ"}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
