"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileDown, FileText, TrendingUp, Users, Award, Filter } from "lucide-react"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

interface User {
  _id: string
  name: string
  email: string
  role: string
  department?: string
}

export default function ReportsPage({ user }: { user: User }) {
  const [teachers, setTeachers] = useState([])
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [selectedSemester, setSelectedSemester] = useState("2024-1")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadTeachers()
  }, [selectedDepartment, selectedSemester])

  async function loadTeachers() {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        semester: selectedSemester,
        ...(selectedDepartment !== "all" && { department: selectedDepartment }),
      })

      const res = await fetch(`/api/reports/teachers?${params}`)
      if (res.ok) {
        const data = await res.json()
        setTeachers(data.teachers || [])
      }
    } catch (error) {
      console.error("Failed to load teachers:", error)
    } finally {
      setLoading(false)
    }
  }

  async function generatePDF(teacherId: string, teacherName: string) {
    try {
      const res = await fetch(`/api/reports/generate-pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teacherId,
          semester: selectedSemester,
        }),
      })

      if (res.ok) {
        const blob = await res.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `${teacherName.replace(/\s+/g, "_")}_Evaluation_Report_${selectedSemester}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)

        toast({
          title: "Success",
          description: "PDF report generated successfully",
        })
      } else {
        throw new Error("Failed to generate PDF")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate PDF report",
        variant: "destructive",
      })
    }
  }

  async function generateDepartmentReport() {
    try {
      const res = await fetch(`/api/reports/department-summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department: selectedDepartment,
          semester: selectedSemester,
        }),
      })

      if (res.ok) {
        const blob = await res.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `Department_Report_${selectedDepartment}_${selectedSemester}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)

        toast({
          title: "Success",
          description: "Department report generated successfully",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate department report",
        variant: "destructive",
      })
    }
  }

  function getPerformanceLevel(score: number): { label: string; color: string } {
    if (score >= 90) return { label: "Excellent", color: "bg-green-500" }
    if (score >= 80) return { label: "Very Good", color: "bg-blue-500" }
    if (score >= 70) return { label: "Good", color: "bg-yellow-500" }
    if (score >= 60) return { label: "Fair", color: "bg-orange-500" }
    return { label: "Needs Improvement", color: "bg-red-500" }
  }

  const stats = {
    total: teachers.length,
    evaluated: teachers.filter((t: any) => t.finalScore).length,
    avgScore: teachers.length
      ? (teachers.reduce((sum: number, t: any) => sum + (t.finalScore || 0), 0) / teachers.length).toFixed(2)
      : 0,
    topPerformers: teachers.filter((t: any) => t.finalScore >= 90).length,
  }

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Performance Reports</h1>
          <p className="text-muted-foreground">Generate and view teacher evaluation reports</p>
        </div>
        <Button onClick={generateDepartmentReport}>
          <FileDown className="mr-2 h-4 w-4" />
          Export Department Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Evaluated</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.evaluated}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? ((stats.evaluated / stats.total) * 100).toFixed(1) : 0}% completion
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgScore}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.topPerformers}</div>
            <p className="text-xs text-muted-foreground">Score ≥ 90%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter teachers by department and semester</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Chemical Engineering">Chemical Engineering</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger id="semester">
                  <SelectValue placeholder="Select semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-1">2024 Semester 1</SelectItem>
                  <SelectItem value="2024-2">2024 Semester 2</SelectItem>
                  <SelectItem value="2023-1">2023 Semester 1</SelectItem>
                  <SelectItem value="2023-2">2023 Semester 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button onClick={loadTeachers} className="w-full">
                <Filter className="mr-2 h-4 w-4" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Teacher Evaluation Results</CardTitle>
          <CardDescription>View and download individual teacher reports</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>ID Code</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Student (50%)</TableHead>
                <TableHead>Peer (15%)</TableHead>
                <TableHead>Dept Head (35%)</TableHead>
                <TableHead>Final Score</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : teachers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                    No teachers found
                  </TableCell>
                </TableRow>
              ) : (
                teachers.map((teacher: any) => {
                  const performance = getPerformanceLevel(teacher.finalScore || 0)
                  return (
                    <TableRow key={teacher._id}>
                      <TableCell className="font-medium">{teacher.name}</TableCell>
                      <TableCell>{teacher.idCode || "N/A"}</TableCell>
                      <TableCell>{teacher.department}</TableCell>
                      <TableCell>{teacher.studentScore ? `${teacher.studentScore.toFixed(1)}%` : "-"}</TableCell>
                      <TableCell>{teacher.peerScore ? `${teacher.peerScore.toFixed(1)}%` : "-"}</TableCell>
                      <TableCell>{teacher.deptHeadScore ? `${teacher.deptHeadScore.toFixed(1)}%` : "-"}</TableCell>
                      <TableCell className="font-bold">
                        {teacher.finalScore ? `${teacher.finalScore.toFixed(1)}%` : "-"}
                      </TableCell>
                      <TableCell>
                        {teacher.finalScore ? (
                          <Badge className={performance.color}>{performance.label}</Badge>
                        ) : (
                          <Badge variant="outline">Not Evaluated</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          onClick={() => generatePDF(teacher._id, teacher.name)}
                          disabled={!teacher.finalScore}
                        >
                          <FileDown className="mr-2 h-4 w-4" />
                          PDF
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
