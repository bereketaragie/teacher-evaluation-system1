import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"
import { calculateCategoryScore, studentEvaluationCriteria } from "@/lib/evaluation-criteria"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { assignmentId, evaluationType, responses, comments } = await request.json()

    const db = await getDatabase()

    // Calculate scores by category
    const categoryScores: Record<string, number> = {}
    let totalScore = 0

    studentEvaluationCriteria.forEach((category) => {
      const score = calculateCategoryScore(responses, category.questions)
      categoryScores[category.category] = score
      totalScore += (score * category.weight) / 100
    })

    // Create evaluation document
    const evaluation = {
      assignmentId,
      evaluatorId: user._id,
      evaluatorRole: user.role,
      evaluationType,
      responses,
      comments,
      categoryScores,
      totalScore,
      submittedAt: new Date(),
      status: "submitted",
    }

    await db.collection("evaluations").insertOne(evaluation)

    // Update assignment status
    await db
      .collection("evaluation_assignments")
      .updateOne({ _id: assignmentId }, { $set: { status: "completed", completedAt: new Date() } })

    return NextResponse.json({ success: true, totalScore })
  } catch (error) {
    console.error("[v0] Error submitting evaluation:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
