import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "teacher") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { evaluationId, reason } = await request.json()

    const db = await getDatabase()

    // Get current evaluation
    const evaluation = await db.collection("evaluations").findOne({ _id: evaluationId, teacherId: user._id })

    if (!evaluation) {
      return NextResponse.json({ error: "Evaluation not found" }, { status: 404 })
    }

    const rejectionCount = (evaluation.rejectionCount || 0) + 1

    // Check if teacher has exceeded rejection limit
    if (rejectionCount > 2) {
      return NextResponse.json({ error: "Maximum rejections exceeded" }, { status: 400 })
    }

    // Update evaluation with complaint
    await db.collection("evaluations").updateOne(
      { _id: evaluationId },
      {
        $set: {
          status: "complained",
          rejectionCount,
          complaint: {
            reason,
            submittedAt: new Date(),
            submittedBy: user.name,
          },
        },
      },
    )

    // Create complaint record for department head
    await db.collection("complaints").insertOne({
      evaluationId,
      teacherId: user._id,
      teacherName: user.name,
      reason,
      rejectionCount,
      status: "pending",
      submittedAt: new Date(),
    })

    return NextResponse.json({ success: true, rejectionCount })
  } catch (error) {
    console.error("[v0] Error submitting complaint:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
