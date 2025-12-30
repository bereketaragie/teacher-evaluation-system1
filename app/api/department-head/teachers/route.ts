import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user || user.role !== "department_head") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const department = searchParams.get("department")

    const db = await getDb()
    const teachers = await db
      .collection("users")
      .find({
        role: "teacher",
        department: department,
      })
      .toArray()

    // Check if each teacher has been evaluated
    const teachersWithStatus = await Promise.all(
      teachers.map(async (teacher) => {
        const evaluation = await db.collection("evaluations").findOne({
          teacherId: teacher._id.toString(),
          evaluatorRole: "department_head",
          type: "department_head",
        })
        return {
          ...teacher,
          hasEvaluation: !!evaluation,
        }
      }),
    )

    return NextResponse.json({ teachers: teachersWithStatus })
  } catch (error) {
    console.error("Get teachers error:", error)
    return NextResponse.json({ error: "Failed to fetch teachers" }, { status: 500 })
  }
}
