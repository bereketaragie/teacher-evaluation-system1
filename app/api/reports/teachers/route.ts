import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || !["admin", "department_head", "dean"].includes(user.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const semester = searchParams.get("semester") || "2024-1"
    const department = searchParams.get("department")

    const db = await getDatabase()

    // Build query
    const query: any = { role: "teacher" }
    if (department && department !== "all") {
      query.department = department
    }

    // Get all teachers
    const teachers = await db.collection("users").find(query).toArray()

    // Get evaluation data for each teacher
    const teachersWithScores = await Promise.all(
      teachers.map(async (teacher) => {
        // Get student evaluations (50% weight)
        const studentEvals = await db
          .collection("evaluations")
          .find({
            teacherId: teacher._id.toString(),
            evaluationType: "student",
            semester,
          })
          .toArray()

        const studentScore = studentEvals.length
          ? studentEvals.reduce((sum, e) => sum + e.totalScore, 0) / studentEvals.length
          : 0

        // Get peer evaluations (15% weight)
        const peerEvals = await db
          .collection("evaluations")
          .find({
            teacherId: teacher._id.toString(),
            evaluationType: "peer",
            semester,
          })
          .toArray()

        const peerScore = peerEvals.length ? peerEvals.reduce((sum, e) => sum + e.totalScore, 0) / peerEvals.length : 0

        // Get department head evaluation (35% weight)
        const deptHeadEval = await db.collection("evaluations").findOne({
          teacherId: teacher._id.toString(),
          evaluationType: "department_head",
          semester,
        })

        const deptHeadScore = deptHeadEval ? deptHeadEval.totalScore : 0

        // Calculate final score: Student 50% + Peer 15% + Dept Head 35%
        const finalScore =
          studentEvals.length && peerEvals.length && deptHeadEval
            ? studentScore * 0.5 + peerScore * 0.15 + deptHeadScore * 0.35
            : 0

        return {
          _id: teacher._id,
          name: teacher.name,
          email: teacher.email,
          idCode: teacher.idCode,
          department: teacher.department,
          studentScore,
          peerScore,
          deptHeadScore,
          finalScore,
          studentEvalCount: studentEvals.length,
          peerEvalCount: peerEvals.length,
          hasDeptHeadEval: !!deptHeadEval,
        }
      }),
    )

    return NextResponse.json({ teachers: teachersWithScores })
  } catch (error) {
    console.error("[v0] Error fetching teachers:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
