import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()

    const totalUsers = await db.collection("users").countDocuments()
    const teachers = await db.collection("users").countDocuments({ role: "teacher" })
    const students = await db.collection("users").countDocuments({ role: "student" })
    const deptHeads = await db.collection("users").countDocuments({ role: "department_head" })

    const totalEvaluations = await db.collection("evaluations").countDocuments()
    const expectedEvaluations = teachers * 3 // Student, Peer, Dept Head per teacher
    const evaluationProgress = expectedEvaluations > 0 ? (totalEvaluations / expectedEvaluations) * 100 : 0

    return NextResponse.json({
      totalUsers,
      teachers,
      students,
      deptHeads,
      evaluationProgress: evaluationProgress.toFixed(1),
    })
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
