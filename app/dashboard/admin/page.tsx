import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import AdminDashboard from "@/components/dashboard/admin-dashboard"

export default async function AdminPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "admin") {
    redirect("/auth/login")
  }

  return <AdminDashboard user={user} />
}
