import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || !["admin", "department_head", "dean"].includes(user.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { department, semester } = await request.json()

    const db = await getDatabase()

    // Get all teachers in department
    const query: any = { role: "teacher" }
    if (department && department !== "all") {
      query.department = department
    }

    const teachers = await db.collection("users").find(query).toArray()

    // Calculate aggregate statistics
    const stats = {
      totalTeachers: teachers.length,
      evaluated: 0,
      totalScore: 0,
      scoreDistribution: {
        excellent: 0,
        veryGood: 0,
        good: 0,
        fair: 0,
        needsImprovement: 0,
      },
    }

    for (const teacher of teachers) {
      const evaluations = await db
        .collection("evaluations")
        .find({
          teacherId: teacher._id.toString(),
          semester,
        })
        .toArray()

      if (evaluations.length > 0) {
        stats.evaluated++
        const avgScore = evaluations.reduce((sum, e) => sum + e.totalScore, 0) / evaluations.length
        stats.totalScore += avgScore

        if (avgScore >= 90) stats.scoreDistribution.excellent++
        else if (avgScore >= 80) stats.scoreDistribution.veryGood++
        else if (avgScore >= 70) stats.scoreDistribution.good++
        else if (avgScore >= 60) stats.scoreDistribution.fair++
        else stats.scoreDistribution.needsImprovement++
      }
    }

    // Generate simple summary report (in production, create a proper PDF)
    const summary = {
      department: department || "All Departments",
      semester,
      stats,
      averageScore: stats.evaluated > 0 ? stats.totalScore / stats.evaluated : 0,
      completionRate: stats.totalTeachers > 0 ? (stats.evaluated / stats.totalTeachers) * 100 : 0,
    }

    return NextResponse.json({ summary })
  } catch (error) {
    console.error("[v0] Error generating department summary:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
