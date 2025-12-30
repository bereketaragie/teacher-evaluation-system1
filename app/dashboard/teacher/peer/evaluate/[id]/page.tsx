import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PageWrapper } from "@/components/layouts/page-wrapper"
import { EvaluationForm } from "@/components/evaluation/evaluation-form"
import { peerEvaluationCriteria } from "@/lib/evaluation-criteria"

export default async function EvaluatePeerPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  const { id } = await params

  if (!user || user.role !== "teacher") {
    redirect("/auth/login")
  }

  return (
    <PageWrapper user={{ name: user.name, role: user.role }}>
      <EvaluationForm assignmentId={id} criteria={peerEvaluationCriteria} evaluationType="peer" user={user} />
    </PageWrapper>
  )
}
