import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "teacher") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { evaluationId } = await request.json()

    const db = await getDatabase()

    // Update evaluation status
    await db.collection("evaluations").updateOne(
      { _id: evaluationId, teacherId: user._id },
      {
        $set: {
          status: "accepted",
          acceptedAt: new Date(),
          acceptedBy: user.name,
        },
      },
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error accepting evaluation:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
