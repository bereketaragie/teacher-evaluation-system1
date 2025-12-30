import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "teacher") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()

    // Find peer group for this teacher
    const peerGroup = await db.collection("peer_groups").findOne({
      "members._id": user._id,
      status: "active",
    })

    if (!peerGroup) {
      return NextResponse.json({ peerGroup: null, evaluations: [] })
    }

    // Get evaluations by this teacher for peers
    const evaluations = await db
      .collection("evaluations")
      .find({
        evaluatorId: user._id,
        evaluationType: "peer",
        peerGroupId: peerGroup._id,
      })
      .toArray()

    return NextResponse.json({ peerGroup, evaluations })
  } catch (error) {
    console.error("[v0] Error fetching peer assignments:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
