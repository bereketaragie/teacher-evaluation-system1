"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, FileText, BookOpen, Calendar, Target, AlertCircle } from "lucide-react"
import { t, type Language } from "@/lib/i18n"
import Link from "next/link"

interface StudentDashboardProps {
  user: {
    _id: string
    name: string
    email: string
    role: string
    department?: string
    language?: "en" | "am"
  }
}

export function StudentDashboard({ user }: StudentDashboardProps) {
  const [language, setLanguage] = useState<Language>((user.language as Language) || "en")
  const [assignments, setAssignments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    fetchAssignments()
  }, [])

  const fetchAssignments = async () => {
    try {
      const res = await fetch("/api/student/assignments")
      const data = await res.json()
      setAssignments(data.assignments || [])
    } catch (error) {
      console.error("[v0] Error fetching assignments:", error)
    } finally {
      setLoading(false)
    }
  }

  const pendingCount = assignments.filter((a) => a.status === "pending").length
  const completedCount = assignments.filter((a) => a.status === "completed").length
  const completionRate = assignments.length > 0 ? (completedCount / assignments.length) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Header Section */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {t("dashboard.welcome", language)}, {user.name}
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                {language === "en" ? "Student Evaluation Dashboard" : "የተማሪ ግምገማ ዳሽቦርድ"}
              </p>
              <p className="text-sm text-slate-500">Complete your teacher evaluations and track progress</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                {user.department || "Student"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Alert for pending evaluations */}
        {pendingCount > 0 && (
          <Alert className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800 dark:text-orange-200">
              {language === "en"
                ? `You have ${pendingCount} pending evaluation(s). Please complete them before the deadline.`
                : `${pendingCount} በመጠባበቅ ላይ ያሉ ግምገማዎች አሉዎት። እባክዎ ከጊዜው በፊት ያጠናቅሩዋቸው።`}
            </AlertDescription>
          </Alert>
        )}

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
                {t("dashboard.pending", language)}
              </CardTitle>
              <div className="p-2 bg-orange-500 rounded-lg">
                <Clock className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{pendingCount}</div>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                {language === "en" ? "Evaluations to complete" : "ሊጠናቀቁ ያለባቸው ግምገማዎች"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
                {t("dashboard.completed", language)}
              </CardTitle>
              <div className="p-2 bg-green-500 rounded-lg">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900 dark:text-green-100">{completedCount}</div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                {language === "en" ? "Evaluations submitted" : "የቀረቡ ግምገማዎች"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {language === "en" ? "Total Assigned" : "ጠቅላላ የተመደቡ"}
              </CardTitle>
              <div className="p-2 bg-blue-500 rounded-lg">
                <FileText className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{assignments.length}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                {language === "en" ? "Teachers to evaluate" : "ሊገመገሙ የሚችሉ መምህራን"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                {language === "en" ? "Progress" : "መስቀደም"}
              </CardTitle>
              <div className="p-2 bg-purple-500 rounded-lg">
                <Target className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{completionRate.toFixed(0)}%</div>
              <Progress value={completionRate} className="mt-2 h-2" />
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Completion rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Card className="shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 h-auto p-1">
                <TabsTrigger value="overview" className="flex items-center gap-2 py-2">
                  <Target className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="evaluations" className="flex items-center gap-2 py-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">Evaluations</span>
                </TabsTrigger>
                <TabsTrigger value="history" className="flex items-center gap-2 py-2">
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">History</span>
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
                        Current Status
                      </CardTitle>
                      <CardDescription>Your evaluation progress summary</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Completion Rate</span>
                        <span className="text-sm font-bold text-purple-600">{completionRate.toFixed(0)}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Pending Tasks</span>
                        <Badge variant="outline" className="bg-orange-100 text-orange-800">{pendingCount}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Completed</span>
                        <Badge variant="outline" className="bg-green-100 text-green-800">{completedCount}</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-purple-600" />
                        Quick Actions
                      </CardTitle>
                      <CardDescription>Start your evaluation tasks</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("evaluations")}>
                        <BookOpen className="mr-2 h-4 w-4" />
                        View All Evaluations
                      </Button>
                      {pendingCount > 0 && (
                        <Link href={`/dashboard/student/evaluate/${assignments.find(a => a.status === 'pending')?._id}`} className="block">
                          <Button className="w-full justify-start">
                            <Target className="mr-2 h-4 w-4" />
                            Start Next Evaluation
                          </Button>
                        </Link>
                      )}
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("history")}>
                        <Calendar className="mr-2 h-4 w-4" />
                        View History
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="evaluations" className="mt-0">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{t("dashboard.evaluations", language)}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {language === "en" ? "Complete evaluations for your assigned teachers" : "ለተመደቡ መምህራኖች ግምገማዎችን ያጠናቅቁ"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border bg-white dark:bg-slate-800 overflow-hidden">
                    {loading ? (
                      <div className="text-center py-12 text-slate-600 dark:text-slate-400">
                        {t("common.loading", language)}
                      </div>
                    ) : assignments.length === 0 ? (
                      <div className="text-center py-12">
                        <BookOpen className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Evaluations Assigned</h3>
                        <p className="text-slate-600 dark:text-slate-400">
                          {language === "en" ? "No evaluations have been assigned to you yet" : "እስካሁን ምንም ግምገማዎች አልተመደቡልም"}
                        </p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-slate-50 dark:bg-slate-700">
                              <TableHead className="font-semibold">{language === "en" ? "Teacher" : "መምህር"}</TableHead>
                              <TableHead className="font-semibold">{language === "en" ? "Course" : "ኮርስ"}</TableHead>
                              <TableHead className="font-semibold hidden sm:table-cell">{language === "en" ? "Deadline" : "የመቾረሻ ቀን"}</TableHead>
                              <TableHead className="font-semibold">{language === "en" ? "Status" : "ሁኔታ"}</TableHead>
                              <TableHead className="font-semibold text-center">{language === "en" ? "Action" : "ተግባር"}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {assignments.map((assignment) => (
                              <TableRow key={assignment._id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                                <TableCell className="font-medium">{assignment.teacherName}</TableCell>
                                <TableCell>{assignment.courseName}</TableCell>
                                <TableCell className="hidden sm:table-cell text-sm">
                                  {new Date(assignment.deadline).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  {assignment.status === "completed" ? (
                                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                      {language === "en" ? "Completed" : "ተጠናቀቁል"}
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                                      {language === "en" ? "Pending" : "በመጠባበቅ ላይ"}
                                    </Badge>
                                  )}
                                </TableCell>
                                <TableCell className="text-center">
                                  {assignment.status === "pending" ? (
                                    <Link href={`/dashboard/student/evaluate/${assignment._id}`}>
                                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                                        {language === "en" ? "Start Evaluation" : "ግምገማ ጀምር"}
                                      </Button>
                                    </Link>
                                  ) : (
                                    <Link href={`/dashboard/student/view/${assignment._id}`}>
                                      <Button size="sm" variant="outline">
                                        {language === "en" ? "View" : "ይመልከቱ"}
                                      </Button>
                                    </Link>
                                  )}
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

              <TabsContent value="history" className="mt-0">
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Evaluation History</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    View your past evaluation submissions and performance
                  </p>
                  <div className="grid gap-4 md:grid-cols-3 max-w-2xl mx-auto">
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                        <p className="text-sm text-slate-600">Completed</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
                        <p className="text-sm text-slate-600">Pending</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl font-bold text-purple-600">{completionRate.toFixed(0)}%</div>
                        <p className="text-sm text-slate-600">Success Rate</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  )
}
