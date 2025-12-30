"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Users, CheckCircle, Clock } from "lucide-react"
import { t, type Language } from "@/lib/i18n"
import Link from "next/link"

interface PeerEvaluationDashboardProps {
  user: {
    _id: string
    name: string
    email: string
    role: string
    chair?: string
    language?: "en" | "am"
  }
}

export function PeerEvaluationDashboard({ user }: PeerEvaluationDashboardProps) {
  const [language, setLanguage] = useState<Language>((user.language as Language) || "en")
  const [peerGroup, setPeerGroup] = useState<any>(null)
  const [evaluations, setEvaluations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPeerData()
  }, [])

  const fetchPeerData = async () => {
    try {
      const res = await fetch("/api/peer/assignments")
      const data = await res.json()
      setPeerGroup(data.peerGroup)
      setEvaluations(data.evaluations || [])
    } catch (error) {
      console.error("[v0] Error fetching peer data:", error)
    } finally {
      setLoading(false)
    }
  }

  const pendingCount = evaluations.filter((e) => e.status === "pending").length
  const completedCount = evaluations.filter((e) => e.status === "completed").length

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{t("eval.peer.title", language)}</h1>
        <p className="text-muted-foreground mt-2">
          {language === "en"
            ? "Evaluate your peer teachers within your chair"
            : "በእርስዎ ሊቀ መንበር ውስጥ ባሉ እኩዮች ላይ ግምገማ ያድርጉ"}
        </p>
      </div>

      {!peerGroup ? (
        <Alert>
          <AlertDescription>
            {language === "en"
              ? "No peer evaluation group assigned yet. Please contact your department head."
              : "እስካሁን ምንም የእኩዮች ግምገማ ቡድን አልተመደበም። እባክዎ የክፍል ኃላፊዎን ያነጋግሩ።"}
          </AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{language === "en" ? "Peer Group" : "የእኩዮች ቡድን"}</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{peerGroup.members.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {language === "en" ? "Members in your group" : "በቡድንዎ ውስጥ ያሉ አባላት"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{t("dashboard.pending", language)}</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{pendingCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {language === "en" ? "Evaluations to complete" : "ሊጠናቀቁ ያለባቸው ግምገማዎች"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{t("dashboard.completed", language)}</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-4">{completedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {language === "en" ? "Evaluations submitted" : "የቀረቡ ግምገማዎች"}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{language === "en" ? "Your Peer Group" : "የእርስዎ የእኩዮች ቡድን"}</CardTitle>
              <CardDescription>
                {language === "en"
                  ? `Chair: ${peerGroup.chair} - Evaluation Period: ${peerGroup.periodName}`
                  : `ሊቀ መንበር: ${peerGroup.chair} - የግምገማ ጊዜ: ${peerGroup.periodName}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {peerGroup.members.map((member: any) => {
                  const evaluation = evaluations.find((e) => e.teacherId === member._id)
                  const isCurrentUser = member._id === user._id

                  return (
                    <Card key={member._id} className={isCurrentUser ? "border-primary" : ""}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-foreground">
                              {member.name}
                              {isCurrentUser && (
                                <Badge variant="outline" className="ml-2">
                                  {language === "en" ? "You" : "አንተ"}
                                </Badge>
                              )}
                            </h3>
                            <p className="text-sm text-muted-foreground">{member.email}</p>
                          </div>
                          {!isCurrentUser && (
                            <div>
                              {evaluation?.status === "completed" ? (
                                <Badge variant="secondary" className="bg-chart-4/10 text-chart-4">
                                  {language === "en" ? "Completed" : "ተጠናቅቋል"}
                                </Badge>
                              ) : (
                                <Badge variant="secondary" className="bg-primary/10 text-primary">
                                  {language === "en" ? "Pending" : "በመጠባበቅ ላይ"}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>

                        {!isCurrentUser && (
                          <div className="mt-4">
                            {evaluation?.status === "pending" || !evaluation ? (
                              <Link href={`/dashboard/teacher/peer/evaluate/${member._id}`}>
                                <Button size="sm" className="w-full">
                                  {language === "en" ? "Start Evaluation" : "ግምገማ ጀምር"}
                                </Button>
                              </Link>
                            ) : (
                              <Button size="sm" variant="outline" className="w-full bg-transparent" disabled>
                                {language === "en" ? "Evaluation Submitted" : "ግምገማ ቀርቧል"}
                              </Button>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
