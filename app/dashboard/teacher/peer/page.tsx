import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PageWrapper } from "@/components/layouts/page-wrapper"
import { PeerEvaluationDashboard } from "@/components/dashboard/peer-evaluation-dashboard"

export default async function PeerEvaluationPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "teacher") {
    redirect("/auth/login")
  }

  return (
    <PageWrapper user={{ name: user.name, role: user.role }}>
      <PeerEvaluationDashboard user={user} />
    </PageWrapper>
  )
}
