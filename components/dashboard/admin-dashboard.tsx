"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, TrendingUp, FileText, Settings, UserPlus, Trash2, Award, BarChart3, Shield, Clock, Activity } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

interface User {
  _id: string
  name: string
  email: string
  role: string
  department?: string
}

export default function AdminDashboard({ user }: { user: User }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState({
    totalUsers: 0,
    teachers: 0,
    students: 0,
    deptHeads: 0,
    evaluationProgress: 0,
  })
  const { toast } = useToast()

  useEffect(() => {
    loadUsers()
    loadStats()
  }, [])

  async function loadUsers() {
    try {
      const res = await fetch("/api/admin/users")
      if (res.ok) {
        const data = await res.json()
        setUsers(data.users || [])
      }
    } catch (error) {
      console.error("Failed to load users:", error)
    }
  }

  async function loadStats() {
    try {
      const res = await fetch("/api/admin/stats")
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to load stats:", error)
    }
  }

  async function deleteUser(userId: string) {
    if (!confirm("Are you sure you want to delete this user?")) return

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      })

      if (res.ok) {
        toast({
          title: "Success",
          description: "User deleted successfully",
        })
        loadUsers()
        loadStats()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete user",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Welcome back, {user.name}</p>
            <p className="text-sm text-slate-500">System overview and management</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Link href="/auth/register">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Users</CardTitle>
              <div className="p-2 bg-blue-500 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stats.totalUsers}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Active system users</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">Teachers</CardTitle>
              <div className="p-2 bg-green-500 rounded-lg">
                <Award className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900 dark:text-green-100">{stats.teachers}</div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">Faculty members</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Students</CardTitle>
              <div className="p-2 bg-purple-500 rounded-lg">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">{stats.students}</div>
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Enrolled students</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">Progress</CardTitle>
              <div className="p-2 bg-orange-500 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">{stats.evaluationProgress}%</div>
              <Progress value={stats.evaluationProgress} className="mt-2 h-2" />
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">Evaluation completion</p>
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
                <TabsTrigger value="users" className="flex items-center gap-2 py-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Users</span>
                </TabsTrigger>
                <TabsTrigger value="reports" className="flex items-center gap-2 py-2">
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Reports</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center gap-2 py-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden sm:inline">Settings</span>
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent className="pt-0">
              <TabsContent value="overview" className="space-y-6 mt-0">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-blue-600" />
                        System Status
                      </CardTitle>
                      <CardDescription>Current system health and activity</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">System Health</span>
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Active Sessions</span>
                        <span className="text-sm font-bold">24</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Last Backup</span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">2 hours ago</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-purple-600" />
                        Quick Actions
                      </CardTitle>
                      <CardDescription>Frequently used administrative tasks</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Link href="/dashboard/reports" className="block">
                        <Button className="w-full justify-start" variant="outline">
                          <FileText className="mr-2 h-4 w-4" />
                          Generate Reports
                        </Button>
                      </Link>
                      <Link href="/auth/register" className="block">
                        <Button className="w-full justify-start" variant="outline">
                          <UserPlus className="mr-2 h-4 w-4" />
                          Add New User
                        </Button>
                      </Link>
                      <Button className="w-full justify-start" variant="outline">
                        <Settings className="mr-2 h-4 w-4" />
                        System Settings
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="users" className="mt-0">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">User Management</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Manage all system users and their permissions</p>
                    </div>
                    <Link href="/auth/register">
                      <Button size="sm">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add User
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="rounded-lg border bg-white dark:bg-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-50 dark:bg-slate-700">
                            <TableHead className="font-semibold">Name</TableHead>
                            <TableHead className="font-semibold">Email</TableHead>
                            <TableHead className="font-semibold">Role</TableHead>
                            <TableHead className="font-semibold hidden sm:table-cell">Department</TableHead>
                            <TableHead className="font-semibold text-center">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {users.map((u: any) => (
                            <TableRow key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-700">
                              <TableCell className="font-medium">{u.name}</TableCell>
                              <TableCell className="text-sm">{u.email}</TableCell>
                              <TableCell>
                                <Badge 
                                  variant="outline" 
                                  className={`capitalize ${
                                    u.role === 'admin' ? 'border-red-200 text-red-700 bg-red-50' :
                                    u.role === 'teacher' ? 'border-blue-200 text-blue-700 bg-blue-50' :
                                    u.role === 'student' ? 'border-green-200 text-green-700 bg-green-50' :
                                    'border-purple-200 text-purple-700 bg-purple-50'
                                  }`}
                                >
                                  {u.role.replace("_", " ")}
                                </Badge>
                              </TableCell>
                              <TableCell className="hidden sm:table-cell text-sm">{u.department || "N/A"}</TableCell>
                              <TableCell className="text-center">
                                <Button 
                                  size="sm" 
                                  variant="destructive" 
                                  onClick={() => deleteUser(u._id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <Trash2 className="h-4 w-4" />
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

              <TabsContent value="reports" className="mt-0">
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Reports & Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    Generate comprehensive system reports and view detailed analytics
                  </p>
                  <Link href="/dashboard/reports">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      <FileText className="mr-2 h-4 w-4" />
                      Go to Reports
                    </Button>
                  </Link>
                </div>
              </TabsContent>

              <TabsContent value="settings" className="mt-0">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">System Configuration</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Configure system parameters and preferences</p>
                  </div>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Academic Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Current Semester</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400">2024 Semester 1</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Change
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Evaluation Period</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400">Active</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Manage
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">System Maintenance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Database Backup</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400">Last: 2 hours ago</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Backup Now
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">System Logs</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400">View activity logs</p>
                          </div>
                          <Button variant="outline" size="sm">
                            View Logs
                          </Button>
                        </div>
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
