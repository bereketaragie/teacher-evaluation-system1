import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import { verifyAuth } from "@/lib/auth"
import { calculateScore, departmentHeadCriteria } from "@/lib/evaluation-criteria"

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user || user.role !== "department_head") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { teacherId, responses, evaluatorId } = await request.json()

    // Calculate score
    const score = calculateScore(responses, departmentHeadCriteria)

    const db = await getDb()
    const evaluation = {
      teacherId,
      evaluatorId,
      evaluatorRole: "department_head",
      type: "department_head",
      responses,
      score,
      createdAt: new Date(),
    }

    await db.collection("evaluations").insertOne(evaluation)

    return NextResponse.json({ success: true, score })
  } catch (error) {
    console.error("Department head evaluation error:", error)
    return NextResponse.json({ error: "Failed to submit evaluation" }, { status: 500 })
  }
}
