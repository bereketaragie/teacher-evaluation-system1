import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Redirect to role-specific dashboard
  if (user.role === "admin") {
    redirect("/dashboard/admin")
  }

  redirect(`/dashboard/${user.role.replace("_", "-")}`)
}
