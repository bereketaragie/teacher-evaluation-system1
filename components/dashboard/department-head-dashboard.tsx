"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { FileText, Users, AlertCircle, TrendingUp, CheckCircle, XCircle, Award, Building, Calendar, Activity } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { departmentHeadCriteria } from "@/lib/evaluation-criteria"
import { useToast } from "@/hooks/use-toast"

interface User {
  _id: string
  name: string
  email: string
  role: string
  department?: string
}

export default function DepartmentHeadDashboard({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [teachers, setTeachers] = useState([])
  const [complaints, setComplaints] = useState([])
  const [evaluationDialog, setEvaluationDialog] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null)
  const [responses, setResponses] = useState<Record<string, number>>({})
  const { toast } = useToast()

  useEffect(() => {
    loadTeachers()
    loadComplaints()
  }, [])

  async function loadTeachers() {
    try {
      const res = await fetch(`/api/department-head/teachers?department=${user.department}`)
      if (res.ok) {
        const data = await res.json()
        setTeachers(data.teachers || [])
      }
    } catch (error) {
      console.error("Failed to load teachers:", error)
    }
  }

  async function loadComplaints() {
    try {
      const res = await fetch(`/api/department-head/complaints?department=${user.department}`)
      if (res.ok) {
        const data = await res.json()
        setComplaints(data.complaints || [])
      }
    } catch (error) {
      console.error("Failed to load complaints:", error)
    }
  }

  async function handleEvaluate(teacher: any) {
    setSelectedTeacher(teacher)
    setResponses({})
    setEvaluationDialog(true)
  }

  async function submitEvaluation() {
    const allAnswered = departmentHeadCriteria.questions.every((q) => responses[q.id])

    if (!allAnswered) {
      toast({
        title: "Incomplete Form",
        description: "Please answer all questions",
        variant: "destructive",
      })
      return
    }

    try {
      const res = await fetch("/api/department-head/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teacherId: selectedTeacher._id,
          responses,
          evaluatorId: user._id,
        }),
      })

      if (res.ok) {
        toast({
          title: "Success",
          description: "Evaluation submitted successfully",
        })
        setEvaluationDialog(false)
        loadTeachers()
      } else {
        throw new Error("Failed to submit evaluation")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit evaluation",
        variant: "destructive",
      })
    }
  }

  async function handleComplaint(complaintId: string, decision: "approved" | "rejected", comment: string) {
    try {
      const res = await fetch("/api/department-head/complaint-decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ complaintId, decision, comment }),
      })

      if (res.ok) {
        toast({
          title: "Success",
          description: `Complaint ${decision}`,
        })
        loadComplaints()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process complaint",
        variant: "destructive",
      })
    }
  }

  const pendingComplaints = complaints.filter((c: any) => c.status === "pending").length
  const completedEvaluations = teachers.filter((t: any) => t.hasEvaluation).length
  const evaluationProgress = teachers.length > 0 ? (completedEvaluations / teachers.length) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Header Section */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Department Head Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-400">Welcome back, {user.name}</p>
              <p className="text-sm text-slate-500">Manage evaluations and review complaints for {user.department}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                <Building className="mr-1 h-3 w-3" />
                {user.department || "Department Head"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Teachers</CardTitle>
              <div className="p-2 bg-blue-500 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{teachers.length}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">In your department</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">Pending Complaints</CardTitle>
              <div className="p-2 bg-orange-500 rounded-lg">
                <AlertCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{pendingComplaints}</div>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Require review</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Completed Evaluations</CardTitle>
              <div className="p-2 bg-green-500 rounded-lg">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900 dark:text-green-100">{completedEvaluations}</div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">Teachers evaluated</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Progress</CardTitle>
              <div className="p-2 bg-purple-500 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{evaluationProgress.toFixed(0)}%</div>
              <Progress value={evaluationProgress} className="mt-2 h-2" />
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Evaluation completion</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Card className="shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1">
                <TabsTrigger value="overview" className="flex items-center gap-2 py-2">
                  <Activity className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="teachers" className="flex items-center gap-2 py-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Teachers</span>
                </TabsTrigger>
                <TabsTrigger value="complaints" className="flex items-center gap-2 py-2">
                  <AlertCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Complaints</span>
                </TabsTrigger>
                <TabsTrigger value="reports" className="flex items-center gap-2 py-2">
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Reports</span>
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
                      <CardDescription>Latest evaluations and complaints</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {complaints.slice(0, 3).map((complaint: any) => (
                        <div key={complaint._id} className="flex items-center justify-between border-b pb-2 last:border-b-0">
                          <div>
                            <p className="font-medium text-sm">{complaint.teacherName}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">{complaint.reason}</p>
                          </div>
                          <Badge 
                            variant="outline"
                            className={complaint.status === "pending" ? "bg-orange-100 text-orange-800" : "bg-gray-100 text-gray-800"}
                          >
                            {complaint.status}
                          </Badge>
                        </div>
                      ))}
                      {complaints.length === 0 && (
                        <p className="text-sm text-slate-500 text-center py-4">No recent complaints</p>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-purple-600" />
                        Quick Actions
                      </CardTitle>
                      <CardDescription>Common department head tasks</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("teachers")}>
                        <Users className="mr-2 h-4 w-4" />
                        Evaluate Teachers
                      </Button>
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("complaints")}>
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Review Complaints ({pendingComplaints})
                      </Button>
                      <Button className="w-full justify-start" variant="outline" onClick={() => setActiveTab("reports")}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Reports
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="teachers" className="mt-0">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">Department Teachers</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Evaluate teachers in your department</p>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border bg-white dark:bg-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-50 dark:bg-slate-700">
                            <TableHead className="font-semibold">Name</TableHead>
                            <TableHead className="font-semibold">Email</TableHead>
                            <TableHead className="font-semibold hidden sm:table-cell">ID Code</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold text-center">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {teachers.map((teacher: any) => (
                            <TableRow key={teacher._id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                              <TableCell className="font-medium">{teacher.name}</TableCell>
                              <TableCell className="text-sm">{teacher.email}</TableCell>
                              <TableCell className="hidden sm:table-cell text-sm">{teacher.idCode || "N/A"}</TableCell>
                              <TableCell>
                                {teacher.hasEvaluation ? (
                                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                    <CheckCircle className="mr-1 h-3 w-3" />
                                    Evaluated
                                  </Badge>
                                ) : (
                                  <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                                    Pending
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell className="text-center">
                                <Button 
                                  size="sm" 
                                  onClick={() => handleEvaluate(teacher)} 
                                  disabled={teacher.hasEvaluation}
                                  className={teacher.hasEvaluation ? "" : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"}
                                >
                                  {teacher.hasEvaluation ? "Completed" : "Evaluate"}
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="complaints" className="mt-0">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">Teacher Complaints</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Review and respond to evaluation complaints</p>
                  </div>
                  
                  <div className="space-y-4">
                    {complaints.length === 0 ? (
                      <div className="text-center py-12">
                        <AlertCircle className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Complaints</h3>
                        <p className="text-slate-600 dark:text-slate-400">No teacher complaints have been submitted yet</p>
                      </div>
                    ) : (
                      complaints.map((complaint: any) => (
                        <Card key={complaint._id} className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg">{complaint.teacherName}</CardTitle>
                              <Badge
                                className={
                                  complaint.status === "pending"
                                    ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                                    : complaint.status === "approved"
                                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                }
                              >
                                {complaint.status}
                              </Badge>
                            </div>
                            <CardDescription>Submitted: {new Date(complaint.createdAt).toLocaleDateString()}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label className="font-semibold">Reason:</Label>
                              <p className="text-sm mt-1 bg-white dark:bg-slate-800 p-3 rounded border">{complaint.reason}</p>
                            </div>
                            <div>
                              <Label className="font-semibold">Evaluation Score:</Label>
                              <p className="text-sm mt-1">{complaint.evaluationScore?.toFixed(2)}%</p>
                            </div>
                            {complaint.status === "pending" && (
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  onClick={() => handleComplaint(complaint._id, "approved", "")}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleComplaint(complaint._id, "rejected", "")}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Reject
                                </Button>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reports" className="mt-0">
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Performance Reports</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    Generate comprehensive department performance reports
                  </p>
                  <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Department Report
                  </Button>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>

        <Dialog open={evaluationDialog} onOpenChange={setEvaluationDialog}>
          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl">Evaluate Teacher: {selectedTeacher?.name}</DialogTitle>
              <DialogDescription>Department Head Evaluation (35% weight) - Rate each criterion from 1-5</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {departmentHeadCriteria.questions.map((question, index) => (
                <div key={question.id} className="space-y-3 border-b pb-4 last:border-b-0">
                  <Label className="text-base font-medium">
                    {index + 1}. {question.text}
                  </Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{question.textEn}</p>
                  <RadioGroup
                    value={responses[question.id]?.toString()}
                    onValueChange={(value) => setResponses({ ...responses, [question.id]: Number.parseInt(value) })}
                  >
                    <div className="flex gap-6">
                      {Array.from({ length: question.maxScore }, (_, i) => i + 1).map((score) => (
                        <div key={score} className="flex items-center space-x-2">
                          <RadioGroupItem value={score.toString()} id={`${question.id}-${score}`} />
                          <Label htmlFor={`${question.id}-${score}`} className="font-medium">{score}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setEvaluationDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={submitEvaluation} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                  Submit Evaluation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
