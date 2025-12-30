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

    // Get all evaluations for this teacher
    const evaluations = await db
      .collection("evaluations")
      .find({
        teacherId: user._id,
        evaluationType: "student",
      })
      .sort({ submittedAt: -1 })
      .toArray()

    // Calculate stats
    const stats = {
      total: evaluations.length,
      pending: evaluations.filter((e: any) => e.status === "pending" || e.status === "complained").length,
      accepted: evaluations.filter((e: any) => e.status === "accepted").length,
      complained: evaluations.filter((e: any) => e.status === "complained").length,
      averageScore:
        evaluations.length > 0
          ? evaluations.reduce((acc: number, e: any) => acc + (e.totalScore || 0), 0) / evaluations.length
          : 0,
    }

    return NextResponse.json({ evaluations, stats })
  } catch (error) {
    console.error("[v0] Error fetching teacher evaluations:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
