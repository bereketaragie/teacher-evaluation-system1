import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PageWrapper } from "@/components/layouts/page-wrapper"
import { StudentDashboard } from "@/components/dashboard/student-dashboard"

export default async function StudentDashboardPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/auth/login")
  }

  return (
    <PageWrapper user={{ name: user.name, role: user.role }}>
      <StudentDashboard user={user} />
    </PageWrapper>
  )
}
