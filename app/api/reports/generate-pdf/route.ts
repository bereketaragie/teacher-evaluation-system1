import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { getCurrentUser } from "@/lib/auth"
import { generateEvaluationPDF } from "@/lib/pdf-generator"

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!user || !["admin", "department_head", "dean", "teacher"].includes(user.role)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { teacherId, semester } = await request.json()

    const db = await getDatabase()

    // Get teacher info
    const teacher = await db.collection("users").findOne({ _id: teacherId })
    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }

    // Get all evaluations
    const studentEvals = await db
      .collection("evaluations")
      .find({ teacherId, evaluationType: "student", semester })
      .toArray()

    const peerEvals = await db.collection("evaluations").find({ teacherId, evaluationType: "peer", semester }).toArray()

    const deptHeadEval = await db.collection("evaluations").findOne({
      teacherId,
      evaluationType: "department_head",
      semester,
    })

    // Calculate scores
    const studentScore = studentEvals.length
      ? studentEvals.reduce((sum, e) => sum + e.totalScore, 0) / studentEvals.length
      : 0

    const peerScore = peerEvals.length ? peerEvals.reduce((sum, e) => sum + e.totalScore, 0) / peerEvals.length : 0

    const deptHeadScore = deptHeadEval ? deptHeadEval.totalScore : 0

    const finalScore = studentScore * 0.5 + peerScore * 0.15 + deptHeadScore * 0.35

    // Convert to 5-point scale for report
    const finalScoreFivePoint = (finalScore / 100) * 5
    const studentScoreFivePoint = (studentScore / 100) * 5
    const peerScoreFivePoint = (peerScore / 100) * 5
    const deptHeadScoreFivePoint = (deptHeadScore / 100) * 5

    // Generate PDF
    const pdfBuffer = await generateEvaluationPDF({
      teacher: {
        name: teacher.name,
        idCode: teacher.idCode,
        department: teacher.department,
      },
      semester,
      scores: {
        student: studentScore,
        peer: peerScore,
        departmentHead: deptHeadScore,
        final: finalScore,
        studentFivePoint: studentScoreFivePoint,
        peerFivePoint: peerScoreFivePoint,
        deptHeadFivePoint: deptHeadScoreFivePoint,
        finalFivePoint: finalScoreFivePoint,
      },
      evaluationCounts: {
        students: studentEvals.length,
        peers: peerEvals.length,
      },
    })

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="evaluation_report_${teacher.name.replace(/\s+/g, "_")}.pdf"`,
      },
    })
  } catch (error) {
    console.error("[v0] Error generating PDF:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
