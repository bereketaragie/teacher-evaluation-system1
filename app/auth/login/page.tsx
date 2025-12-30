"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"
import { t, type Language } from "@/lib/i18n"

export default function LoginPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<Language>("en")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Login failed")
        setLoading(false)
        return
      }

      // Redirect based on role
      const roleRoutes = {
        admin: '/dashboard/admin',
        student: '/dashboard/student', 
        teacher: '/dashboard/teacher',
        department_head: '/dashboard/department-head'
      }
      
      const redirectPath = roleRoutes[data.user.role as keyof typeof roleRoutes] || '/dashboard'
      window.location.href = redirectPath
    } catch (err) {
      setError("An error occurred. Please try again.")
      setLoading(false)
    }
  }

  const quickLogin = async (role: string) => {
    setError("")
    setLoading(true)
    
    const credentials = {
      admin: { email: "admin@woldia.edu.et", password: "admin123456" },
      student: { email: "student@woldia.edu.et", password: "student123" },
      teacher: { email: "teacher@woldia.edu.et", password: "teacher123" },
      department_head: { email: "head@woldia.edu.et", password: "head123" }
    }[role]

    if (!credentials) return

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Login failed")
        setLoading(false)
        return
      }

      const roleRoutes = {
        admin: '/dashboard/admin',
        student: '/dashboard/student',
        teacher: '/dashboard/teacher', 
        department_head: '/dashboard/department-head'
      }
      
      const redirectPath = roleRoutes[data.user.role as keyof typeof roleRoutes] || '/dashboard'
      window.location.href = redirectPath
    } catch (err) {
      setError("Demo login failed. Please use manual login.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="absolute top-4 right-4">
        <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
          <SelectTrigger className="w-[140px]">
            <Globe className="h-4 w-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="am">አማርኛ</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="space-y-4 text-center">
            <div className="flex justify-center">
              <Image
                src="/woldia-logo.jpg"
                alt="Woldia University Logo"
                width={80}
                height={80}
                className="rounded-full"
              />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold">{t("auth.login.title", language)}</CardTitle>
              <CardDescription className="mt-2">{t("system.university", language)}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">{t("auth.email", language)}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={language === "en" ? "your.email@woldia.edu.et" : "ኢሜይልዎ"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t("auth.password", language)}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={language === "en" ? "Enter your password" : "የይለፍ ቃልዎን ያስገቡ"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("common.loading", language) : t("common.login", language)}
              </Button>

              <div className="mt-6 pt-4 border-t">
                <p className="text-center text-sm text-muted-foreground mb-3">
                  {language === "en" ? "Quick Demo Login:" : "ፈጣን ሙከራ መግቢያ:"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => quickLogin("admin")}
                    disabled={loading}
                  >
                    Admin
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => quickLogin("student")}
                    disabled={loading}
                  >
                    Student
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => quickLogin("teacher")}
                    disabled={loading}
                  >
                    Teacher
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={() => quickLogin("department_head")}
                    disabled={loading}
                  >
                    Dept Head
                  </Button>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                {language === "en" ? "Don't have an account? " : "መለያ የለዎትም? "}
                <Link href="/auth/register" className="text-primary hover:underline font-medium">
                  {t("common.register", language)}
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {t("system.university", language)} - {t("system.title", language)}
      </footer>
    </div>
  )
}
