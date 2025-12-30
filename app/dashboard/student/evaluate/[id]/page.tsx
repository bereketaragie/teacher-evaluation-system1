import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PageWrapper } from "@/components/layouts/page-wrapper"
import { EvaluationForm } from "@/components/evaluation/evaluation-form"
import { studentEvaluationCriteria } from "@/lib/evaluation-criteria"

export default async function EvaluateTeacherPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  const { id } = await params

  if (!user || user.role !== "student") {
    redirect("/auth/login")
  }

  return (
    <PageWrapper user={{ name: user.name, role: user.role }}>
      <EvaluationForm assignmentId={id} criteria={studentEvaluationCriteria} evaluationType="student" user={user} />
    </PageWrapper>
  )
}
