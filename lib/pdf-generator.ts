import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

interface TeacherData {
  name: string
  idCode: string
  department: string
}

interface ScoreData {
  student: number
  peer: number
  departmentHead: number
  final: number
  studentFivePoint: number
  peerFivePoint: number
  deptHeadFivePoint: number
  finalFivePoint: number
}

interface EvaluationCounts {
  students: number
  peers: number
}

interface PDFData {
  teacher: TeacherData
  semester: string
  scores: ScoreData
  evaluationCounts: EvaluationCounts
}

export async function generateEvaluationPDF(data: PDFData): Promise<Buffer> {
  const doc = new jsPDF()

  // Add Woldia University Logo
  const logoUrl = "/woldia-logo.jpg"
  try {
    doc.addImage(logoUrl, "JPEG", 85, 10, 40, 40)
  } catch (error) {
    console.log("[v0] Logo not loaded, continuing without image")
  }

  // Header - Amharic Title
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  doc.text("የወልድያ ዩኒቨርስቲ", 105, 55, { align: "center" })

  doc.setFontSize(14)
  doc.text("Woldia University", 105, 62, { align: "center" })

  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")
  doc.text("የመምህራን የስራ አፈፃፀም ማጠቃለያ ቅጽ", 105, 70, { align: "center" })
  doc.text("Teacher Performance Evaluation Summary", 105, 77, { align: "center" })

  // Teacher Information
  doc.setFontSize(10)
  let yPos = 90

  doc.setFont("helvetica", "bold")
  doc.text("የመምህሩ/ሯ ስም / Teacher Name:", 20, yPos)
  doc.setFont("helvetica", "normal")
  doc.text(data.teacher.name, 80, yPos)

  yPos += 7
  doc.setFont("helvetica", "bold")
  doc.text("የመለያ ኮድ / ID Code:", 20, yPos)
  doc.setFont("helvetica", "normal")
  doc.text(data.teacher.idCode || "N/A", 80, yPos)

  yPos += 7
  doc.setFont("helvetica", "bold")
  doc.text("የትምህርት ክፍል / Department:", 20, yPos)
  doc.setFont("helvetica", "normal")
  doc.text(data.teacher.department || "N/A", 80, yPos)

  yPos += 7
  doc.setFont("helvetica", "bold")
  doc.text("የትምህርት ዘመን / Academic Year:", 20, yPos)
  doc.setFont("helvetica", "normal")
  doc.text(data.semester, 80, yPos)

  // Evaluation Summary Table - Header
  yPos += 15
  doc.setFont("helvetica", "bold")
  doc.setFontSize(11)
  doc.text("የውጤቱ መግለጫ ሰንጠረዥ / Evaluation Results Summary", 20, yPos)

  // Create table with bilingual headers
  yPos += 5
  autoTable(doc, {
    startY: yPos,
    head: [
      [
        {
          content: "ግምገማው የሞላው አካል\nEvaluator",
          styles: { halign: "center", fontStyle: "bold" },
        },
        {
          content: "አጠቃላይ\nTotal Score",
          styles: { halign: "center", fontStyle: "bold" },
        },
        {
          content: "ክብደት\nWeight",
          styles: { halign: "center", fontStyle: "bold" },
        },
        {
          content: "ወደ 5 የተቀየረ\nConverted to 5",
          styles: { halign: "center", fontStyle: "bold" },
        },
      ],
    ],
    body: [
      ["በተማሪ / By Students", `${data.scores.student.toFixed(2)}%`, "50%", data.scores.studentFivePoint.toFixed(2)],
      ["በስራ ባልደረባ / By Peers", `${data.scores.peer.toFixed(2)}%`, "15%", data.scores.peerFivePoint.toFixed(2)],
      [
        "በክፍል ኃላፊ / By Department Head",
        `${data.scores.departmentHead.toFixed(2)}%`,
        "35%",
        data.scores.deptHeadFivePoint.toFixed(2),
      ],
      [
        {
          content: "አጠቃላይ ውጤት / Final Score",
          styles: { fontStyle: "bold" },
        },
        {
          content: `${data.scores.final.toFixed(2)}%`,
          styles: { fontStyle: "bold" },
        },
        {
          content: "100%",
          styles: { fontStyle: "bold" },
        },
        {
          content: data.scores.finalFivePoint.toFixed(2),
          styles: { fontStyle: "bold", fillColor: [200, 230, 201] },
        },
      ],
    ],
    theme: "grid",
    styles: {
      fontSize: 9,
      cellPadding: 4,
    },
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: 255,
      fontSize: 9,
    },
  })

  // Performance Interpretation
  const finalTable = (doc as any).lastAutoTable
  yPos = finalTable.finalY + 10

  doc.setFontSize(10)
  doc.setFont("helvetica", "bold")
  doc.text("የውጤት ትርጉም / Performance Interpretation:", 20, yPos)

  yPos += 7
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)

  const performanceLevel = getPerformanceLevel(data.scores.final)
  doc.text(`Performance Level: ${performanceLevel}`, 20, yPos)

  yPos += 7
  doc.text(`Number of Student Evaluations: ${data.evaluationCounts.students}`, 20, yPos)

  yPos += 7
  doc.text(`Number of Peer Evaluations: ${data.evaluationCounts.peers}`, 20, yPos)

  // Explanation note
  yPos += 15
  doc.setFontSize(9)
  doc.setFont("helvetica", "italic")
  const explanationText = "ከላይ የተገለፀው ውጤት የመምህሩ/ሯን አጠቃላይ የስራ አፈፃፀም ውጤት የሚያመለክት ነው፡፡"
  doc.text(explanationText, 20, yPos, { maxWidth: 170 })

  yPos += 7
  const explanationTextEn = "The above result indicates the overall performance score of the teacher."
  doc.text(explanationTextEn, 20, yPos, { maxWidth: 170 })

  // Signature section
  yPos += 20
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)

  doc.text("የመምህሩ ስም / Teacher Name: _______________", 20, yPos)
  doc.text("ፊርማ / Signature: _______________", 120, yPos)

  yPos += 10
  doc.text("የት/ት ቤቱ ተጠሪ / Department Head: _______________", 20, yPos)
  doc.text("ፊርማ / Signature: _______________", 120, yPos)

  yPos += 10
  doc.text("ቀን / Date: _______________", 20, yPos)

  // Footer
  doc.setFontSize(8)
  doc.setFont("helvetica", "italic")
  doc.text("Generated by Woldia University Teacher Evaluation System", 105, 285, { align: "center" })
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 290, { align: "center" })

  // Convert to buffer for Node.js
  const pdfBuffer = Buffer.from(doc.output("arraybuffer"))
  return pdfBuffer
}

function getPerformanceLevel(score: number): string {
  if (score >= 90) return "Excellent (ከፍተኛ)"
  if (score >= 80) return "Very Good (በጣም ጥሩ)"
  if (score >= 70) return "Good (ጥሩ)"
  if (score >= 60) return "Fair (መካከለኛ)"
  return "Needs Improvement (መሻሻል ይፈልጋል)"
}
