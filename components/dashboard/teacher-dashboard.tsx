"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, FileCheck, AlertTriangle, TrendingUp, Users, BookOpen, Calendar, Award } from "lucide-react"
import { t, type Language } from "@/lib/i18n"
import { EvaluationDetailsDialog } from "@/components/evaluation/evaluation-details-dialog"
import { ComplaintDialog } from "@/components/evaluation/complaint-dialog"

interface TeacherDashboardProps {
  user: {
    _id: string
    name: string
    email: string
    role: string
    language?: "en" | "am"
  }
}

export function TeacherDashboard({ user }: TeacherDashboardProps) {
  const [language, setLanguage] = useState<Language>((user.language as Language) || "en")
  const [evaluations, setEvaluations] = useState<any[]>([])
  const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0, complained: 0, averageScore: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedEvaluation, setSelectedEvaluation] = useState<any>(null)
  const [showComplaint, setShowComplaint] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    fetchEvaluations()
  }, [])

  const fetchEvaluations = async () => {
    try {
      const res = await fetch("/api/teacher/evaluations")
      const data = await res.json()
      setEvaluations(data.evaluations || [])
      setStats(data.stats || { total: 0, pending: 0, accepted: 0, complained: 0, averageScore: 0 })
    } catch (error) {
      console.error("[v0] Error fetching evaluations:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async (evaluationId: string) => {
    try {
      const res = await fetch("/api/teacher/accept-evaluation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ evaluationId }),
      })

      if (res.ok) {
        fetchEvaluations()
      }
    } catch (error) {
      console.error("[v0] Error accepting evaluation:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Header Section */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                {t("dashboard.welcome", language)}, {user.name}
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                {language === "en" ? "Teacher Evaluation Dashboard" : "የመምህር ግምገማ ዳሽቦርድ"}
              </p>
              <p className="text-sm text-slate-500">Manage your evaluations and performance metrics</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                {language === "en" ? "Teacher" : "መምህር"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {language === "en" ? "Total Evaluations" : "ጠቅላላ ግምገማዎች"}
              </CardTitle>
              <div className="p-2 bg-blue-500 rounded-lg">
                <BarChart className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.total}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                {language === "en" ? "All evaluations" : "ሁሉም ግምገማዎች"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
                {t("dashboard.pending", language)}
              </CardTitle>
              <div className="p-2 bg-orange-500 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{stats.pending}</div>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                {language === "en" ? "Require review" : "ግምገማ ያስፈልጋል"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
                {language === "en" ? "Accepted" : "ተቀባይነት ያገኙ"}
              </CardTitle>
              <div className="p-2 bg-green-500 rounded-lg">
                <FileCheck className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900 dark:text-green-100">{stats.accepted}</div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                {language === "en" ? "Confirmed evaluations" : "የተረጋገጡ ግምገማዎች"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                {language === "en" ? "Average Score" : "አማካይ ነጥብ"}
              </CardTitle>
              <div className="p-2 bg-purple-500 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{stats.averageScore.toFixed(1)}%</div>
              <Progress value={stats.averageScore} className="mt-2 h-2" />
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Performance rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Card className="shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 h-auto p-1">
                <TabsTrigger value="overview" className="flex items-center gap-2 py-2">
                  <Award className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="evaluations" className="flex items-center gap-2 py-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">Evaluations</span>
                </TabsTrigger>
                <TabsTrigger value="performance" className="flex items-center gap-2 py-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="hidden sm:inline">Performance</span>
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent className="pt-0">
              <TabsContent value="overview" className="space-y-6 mt-0">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        Recent Activity
                      </CardTitle>
                      <CardDescription>Your latest evaluation activities</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Pending Reviews</span>
                        <Badge variant="outline" className="bg-orange-100 text-orange-800">{stats.pending}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">This Month</span>
                        <span className="text-sm font-bold">{stats.total}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Success Rate</span>
                        <span className="text-sm text-green-600 font-bold">{((stats.accepted / Math.max(stats.total, 1)) * 100).toFixed(0)}%</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-purple-600" />
                        Quick Actions
                      </CardTitle>
                      <CardDescription>Common tasks and shortcuts</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("evaluations")}>
                        <BookOpen className="mr-2 h-4 w-4" />
                        Review Evaluations
                      </Button>
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("performance")}>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        View Performance
                      </Button>
                      <Button className="w-full justify-start" variant="outline">
                        <FileCheck className="mr-2 h-4 w-4" />
                        Download Reports
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="evaluations" className="mt-0">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{language === "en" ? "Student Evaluations" : "የተማሪዎች ግምገማዎች"}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {language === "en"
                          ? "Review and accept or reject your evaluations (maximum 2 rejections)"
                          : "ግምገማዎችዎን ይገምግሙ እና ይቀበሉ ወይም ይምቱ (ከፍተኛው 2 ውድቅ)"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border bg-white dark:bg-slate-800 overflow-hidden">
                    {loading ? (
                      <div className="text-center py-12 text-slate-600 dark:text-slate-400">
                        {t("common.loading", language)}
                      </div>
                    ) : evaluations.length === 0 ? (
                      <div className="text-center py-12">
                        <BookOpen className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Evaluations Yet</h3>
                        <p className="text-slate-600 dark:text-slate-400">
                          {language === "en" ? "No evaluations have been submitted yet" : "እስካሁን ምንም ግምገማዎች አልቀረቡም"}
                        </p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-slate-50 dark:bg-slate-700">
                              <TableHead className="font-semibold">{language === "en" ? "Course" : "ኮርስ"}</TableHead>
                              <TableHead className="font-semibold">{language === "en" ? "Score" : "ነጥብ"}</TableHead>
                              <TableHead className="font-semibold hidden sm:table-cell">{language === "en" ? "Date" : "ቀን"}</TableHead>
                              <TableHead className="font-semibold">{language === "en" ? "Status" : "ሁኔታ"}</TableHead>
                              <TableHead className="font-semibold hidden sm:table-cell">{language === "en" ? "Rejections" : "ውድቅ"}</TableHead>
                              <TableHead className="font-semibold text-center">{language === "en" ? "Action" : "ተግባር"}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {evaluations.map((evaluation) => (
                              <TableRow key={evaluation._id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                                <TableCell className="font-medium">{evaluation.courseName}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold">{evaluation.totalScore.toFixed(1)}%</span>
                                    <Progress value={evaluation.totalScore} className="w-16 h-2" />
                                  </div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell text-sm">
                                  {new Date(evaluation.submittedAt).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  {evaluation.status === "accepted" && (
                                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                      {language === "en" ? "Accepted" : "ተቀባይነት አግኝቷል"}
                                    </Badge>
                                  )}
                                  {evaluation.status === "pending" && (
                                    <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                                      {language === "en" ? "Pending" : "በመጠባበቅ ላይ"}
                                    </Badge>
                                  )}
                                  {evaluation.status === "complained" && (
                                    <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                                      {language === "en" ? "Complained" : "ቅሬታ"}
                                    </Badge>
                                  )}
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                  <span className={evaluation.rejectionCount >= 2 ? "text-red-600 font-semibold" : ""}>
                                    {evaluation.rejectionCount || 0} / 2
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <div className="flex gap-1 justify-center">
                                    {evaluation.status === "pending" && evaluation.rejectionCount < 2 && (
                                      <>
                                        <Button size="sm" variant="outline" onClick={() => setSelectedEvaluation(evaluation)}>
                                          {language === "en" ? "View" : "ይመልከቱ"}
                                        </Button>
                                        <Button size="sm" onClick={() => handleAccept(evaluation._id)}>
                                          {language === "en" ? "Accept" : "ተቀበል"}
                                        </Button>
                                        <Button size="sm" variant="destructive" onClick={() => setShowComplaint(evaluation)}>
                                          {language === "en" ? "Reject" : "ውድቅ አድርግ"}
                                        </Button>
                                      </>
                                    )}
                                    {evaluation.status === "pending" && evaluation.rejectionCount >= 2 && (
                                      <Button size="sm" onClick={() => handleAccept(evaluation._id)}>
                                        {language === "en" ? "Must Accept" : "መቀበል አለበት"}
                                      </Button>
                                    )}
                                    {evaluation.status === "accepted" && (
                                      <Button size="sm" variant="outline" onClick={() => setSelectedEvaluation(evaluation)}>
                                        {language === "en" ? "View Details" : "ዝርዝር ይመልከቱ"}
                                      </Button>
                                    )}
                                    {evaluation.status === "complained" && (
                                      <Button size="sm" variant="outline" onClick={() => setSelectedEvaluation(evaluation)}>
                                        {language === "en" ? "View Complaint" : "ቅሬታ ይመልከቱ"}
                                      </Button>
                                    )}
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="mt-0">
                <div className="text-center py-12">
                  <TrendingUp className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Performance Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    Detailed performance metrics and trends will be available here
                  </p>
                  <div className="grid gap-4 md:grid-cols-3 max-w-2xl mx-auto">
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-blue-600">{stats.averageScore.toFixed(1)}%</div>
                        <p className="text-sm text-slate-600">Overall Rating</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-green-600">{stats.accepted}</div>
                        <p className="text-sm text-slate-600">Accepted</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
                        <p className="text-sm text-slate-600">Pending</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>

        {selectedEvaluation && (
          <EvaluationDetailsDialog
            evaluation={selectedEvaluation}
            language={language}
            onClose={() => setSelectedEvaluation(null)}
          />
        )}

        {showComplaint && (
          <ComplaintDialog
            evaluation={showComplaint}
            language={language}
            onClose={() => setShowComplaint(null)}
            onSubmit={fetchEvaluations}
          />
        )}
      </div>
    </div>
  )
}
