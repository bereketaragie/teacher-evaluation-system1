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

export default function RegisterPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<Language>("en")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "teacher" | "department_head" | "dean" | "admin",
    department: "",
    chair: "",
    studentId: "",
    teacherId: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError(language === "en" ? "Passwords do not match" : "የይለፍ ቃሎች አይዛመዱም")
      return
    }

    if (formData.password.length < 6) {
      setError(language === "en" ? "Password must be at least 6 characters" : "የይለፍ ቃል ቢያንስ 6 ቁምፊዎች መሆን አለበት")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Registration failed")
        setLoading(false)
        return
      }

      router.push("/auth/login?registered=true")
    } catch (err) {
      setError("An error occurred. Please try again.")
      setLoading(false)
    }
  }

  const departments = [
    { value: "computing", label: language === "en" ? "Computing" : "ኮምፒውቲንግ" },
    { value: "engineering", label: language === "en" ? "Engineering" : "ምህንድስና" },
    { value: "natural_science", label: language === "en" ? "Natural Science" : "ተፈጥሮ ሳይንስ" },
    { value: "social_science", label: language === "en" ? "Social Science" : "ማህበራዊ ሳይንስ" },
  ]

  const chairs = [
    { value: "networking", label: language === "en" ? "Networking" : "ኔትወርኪንግ" },
    { value: "programming", label: language === "en" ? "Programming" : "ፕሮግራሚንግ" },
    { value: "database", label: language === "en" ? "Database" : "ዳታቤዝ" },
    { value: "project_management", label: language === "en" ? "Project Management" : "ፕሮጀክት ማኔጅመንት" },
    { value: "system_development", label: language === "en" ? "System Development" : "ሲስተም ዲቨሎፕመንት" },
    { value: "ai", label: language === "en" ? "Artificial Intelligence" : "አርቲፊሻል ኢንተለጀንስ" },
  ]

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

      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <Card className="w-full max-w-2xl shadow-lg">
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
              <CardTitle className="text-2xl font-bold">{t("auth.register.title", language)}</CardTitle>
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

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("auth.name", language)}</Label>
                  <Input
                    id="name"
                    placeholder={language === "en" ? "Full Name" : "ሙሉ ስም"}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{t("auth.email", language)}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={language === "en" ? "Email" : "ኢሜይል"}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">{t("auth.password", language)}</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder={language === "en" ? "Password" : "የይለፍ ቃል"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{language === "en" ? "Confirm Password" : "የይለፍ ቃልን ያረጋግጡ"}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder={language === "en" ? "Confirm Password" : "የይለፍ ቃልን ያረጋግጡ"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">{t("auth.role", language)}</Label>
                <Select value={formData.role} onValueChange={(val: any) => setFormData({ ...formData, role: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">{t("auth.student", language)}</SelectItem>
                    <SelectItem value="teacher">{t("auth.teacher", language)}</SelectItem>
                    <SelectItem value="department_head">{t("auth.department_head", language)}</SelectItem>
                    <SelectItem value="dean">{t("auth.dean", language)}</SelectItem>
                    <SelectItem value="admin">{t("auth.admin", language)}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.role !== "admin" && (
                <div className="space-y-2">
                  <Label htmlFor="department">{t("auth.department", language)}</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(val) => setFormData({ ...formData, department: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={language === "en" ? "Select Department" : "ክፍል ይምረጡ"} />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.value} value={dept.value}>
                          {dept.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {(formData.role === "teacher" || formData.role === "department_head") && (
                <div className="space-y-2">
                  <Label htmlFor="chair">{language === "en" ? "Chair" : "ሊቀ መንበር"}</Label>
                  <Select value={formData.chair} onValueChange={(val) => setFormData({ ...formData, chair: val })}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === "en" ? "Select Chair" : "ሊቀ መንበር ይምረጡ"} />
                    </SelectTrigger>
                    <SelectContent>
                      {chairs.map((chair) => (
                        <SelectItem key={chair.value} value={chair.value}>
                          {chair.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.role === "student" && (
                <div className="space-y-2">
                  <Label htmlFor="studentId">{language === "en" ? "Student ID" : "የተማሪ መለያ"}</Label>
                  <Input
                    id="studentId"
                    placeholder={language === "en" ? "Student ID" : "የተማሪ መለያ"}
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    required
                  />
                </div>
              )}

              {(formData.role === "teacher" || formData.role === "department_head") && (
                <div className="space-y-2">
                  <Label htmlFor="teacherId">{language === "en" ? "Teacher ID" : "የመምህር መለያ"}</Label>
                  <Input
                    id="teacherId"
                    placeholder={language === "en" ? "Teacher ID" : "የመምህር መለያ"}
                    value={formData.teacherId}
                    onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                    required
                  />
                </div>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("common.loading", language) : t("common.register", language)}
              </Button>

              <div className="text-center text-sm text-muted-foreground">
                {language === "en" ? "Already have an account? " : "መለያ አለዎት? "}
                <Link href="/auth/login" className="text-primary hover:underline font-medium">
                  {t("common.login", language)}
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
