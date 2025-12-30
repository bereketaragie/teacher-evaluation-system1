import { type NextRequest, NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import { verifyAuth } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user || user.role !== "department_head") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { complaintId, decision, comment } = await request.json()

    const db = await getDb()
    await db.collection("complaints").updateOne(
      { _id: new ObjectId(complaintId) },
      {
        $set: {
          status: decision,
          reviewedBy: user._id,
          reviewComment: comment,
          reviewedAt: new Date(),
        },
      },
    )

    // If approved, mark the evaluation as rejected and allow re-evaluation
    if (decision === "approved") {
      const complaint = await db.collection("complaints").findOne({ _id: new ObjectId(complaintId) })
      if (complaint) {
        await db
          .collection("evaluations")
          .updateOne(
            { _id: new ObjectId(complaint.evaluationId) },
            { $set: { status: "rejected", rejectedAt: new Date() } },
          )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Complaint decision error:", error)
    return NextResponse.json({ error: "Failed to process complaint" }, { status: 500 })
  }
}
