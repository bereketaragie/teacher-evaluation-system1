import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import DepartmentHeadDashboard from "@/components/dashboard/department-head-dashboard"

export default async function DepartmentHeadPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "department_head") {
    redirect("/auth/login")
  }

  return <DepartmentHeadDashboard user={user} />
}
