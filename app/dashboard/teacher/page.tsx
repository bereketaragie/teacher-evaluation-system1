import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { PageWrapper } from "@/components/layouts/page-wrapper"
import { TeacherDashboard } from "@/components/dashboard/teacher-dashboard"

export default async function TeacherDashboardPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "teacher") {
    redirect("/auth/login")
  }

  return (
    <PageWrapper user={{ name: user.name, role: user.role }}>
      <TeacherDashboard user={user} />
    </PageWrapper>
  )
}
