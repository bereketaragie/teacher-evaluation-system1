import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import ReportsPage from "@/components/reports/reports-page"

export default async function ReportsPageRoute() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Only admin, department heads, and deans can access reports
  if (!["admin", "department_head", "dean"].includes(user.role)) {
    redirect("/dashboard")
  }

  return <ReportsPage user={user} />
}
