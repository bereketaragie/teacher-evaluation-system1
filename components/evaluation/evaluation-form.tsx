"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Save } from "lucide-react"
import { t, type Language } from "@/lib/i18n"
import Link from "next/link"

interface EvaluationFormProps {
  assignmentId: string
  criteria: any[]
  evaluationType: "student" | "peer" | "department_head"
  user: {
    language?: "en" | "am"
  }
}

export function EvaluationForm({ assignmentId, criteria, evaluationType, user }: EvaluationFormProps) {
  const router = useRouter()
  const [language, setLanguage] = useState<Language>((user.language as Language) || "en")
  const [responses, setResponses] = useState<Record<string, number>>({})
  const [comments, setComments] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const totalQuestions = criteria.reduce((acc, cat) => acc + cat.questions.length, 0)
  const answeredQuestions = Object.keys(responses).length
  const progress = (answeredQuestions / totalQuestions) * 100

  const handleSubmit = async () => {
    if (answeredQuestions < totalQuestions) {
      setError(language === "en" ? "Please answer all questions before submitting" : "ከማስረከቡ በፊት ሁሉንም ጥያቄዎች ይመልሱ")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/evaluation/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId,
          evaluationType,
          responses,
          comments,
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to submit evaluation")
      }

      router.push(`/dashboard/${evaluationType}?success=true`)
    } catch (err) {
      setError(language === "en" ? "Failed to submit evaluation" : "ግምገማ ማስረከብ አልተቻለም")
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href={`/dashboard/${evaluationType}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {language === "en" ? "Back" : "ተመለስ"}
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("eval.submit", language)}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {language === "en"
              ? "Please rate each criterion on a scale of 1-5"
              : "እባክዎ እያንዳንዱን መመዘኛ ከ 1-5 ባለው መለኪያ ይገምግሙ"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{language === "en" ? "Progress" : "እድገት"}</CardTitle>
              <CardDescription>
                {answeredQuestions} / {totalQuestions} {language === "en" ? "questions answered" : "ጥያቄዎች ተመልሰዋል"}
              </CardDescription>
            </div>
            <span className="text-2xl font-bold text-primary">{Math.round(progress)}%</span>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} />
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-6">
        {criteria.map((category, catIndex) => (
          <Card key={catIndex}>
            <CardHeader>
              <CardTitle className="text-lg">
                {language === "en" ? category.category : category.categoryAmharic}
              </CardTitle>
              <CardDescription>
                {language === "en" ? "Weight" : "ክብደት"}: {category.weight}%
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {category.questions.map((question: any, qIndex: number) => (
                <div key={question.id} className="space-y-3 pb-6 border-b last:border-0 last:pb-0">
                  <Label className="text-base font-medium leading-relaxed">
                    {qIndex + 1}. {language === "en" ? question.question : question.questionAmharic}
                  </Label>
                  <RadioGroup
                    value={responses[question.id]?.toString()}
                    onValueChange={(val) => setResponses({ ...responses, [question.id]: Number.parseInt(val) })}
                  >
                    <div className="flex gap-4 flex-wrap">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <div key={score} className="flex items-center space-x-2">
                          <RadioGroupItem value={score.toString()} id={`${question.id}-${score}`} />
                          <Label htmlFor={`${question.id}-${score}`} className="cursor-pointer">
                            {score} - {getRatingLabel(score, language)}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{language === "en" ? "Additional Comments" : "ተጨማሪ አስተያየቶች"}</CardTitle>
          <CardDescription>
            {language === "en"
              ? "Optional: Provide any additional feedback or suggestions"
              : "አማራጭ: ማናቸውንም ተጨማሪ አስተያየት ወይም ምክሮችን ይስጡ"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder={language === "en" ? "Enter your comments here..." : "አስተያየቶችዎን እዚህ ያስገቡ..."}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={5}
          />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Link href={`/dashboard/${evaluationType}`}>
          <Button variant="outline">{t("common.cancel", language)}</Button>
        </Link>
        <Button onClick={handleSubmit} disabled={loading || answeredQuestions < totalQuestions}>
          <Save className="h-4 w-4 mr-2" />
          {loading ? t("common.loading", language) : t("common.submit", language)}
        </Button>
      </div>
    </div>
  )
}

function getRatingLabel(score: number, language: Language): string {
  const labels = {
    en: ["Poor", "Fair", "Good", "Very Good", "Excellent"],
    am: ["ደካማ", "መካከለኛ", "ጥሩ", "በጣム ጥሩ", "በጣም ጥሩ"],
  }
  return labels[language][score - 1]
}
