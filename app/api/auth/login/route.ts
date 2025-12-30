import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { verifyPassword, createToken } from "@/lib/auth"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    console.log("[v0] ==================== LOGIN ATTEMPT ====================")
    console.log("[v0] Email:", email)
    console.log("[v0] Password length:", password?.length)
    console.log("[v0] Timestamp:", new Date().toISOString())

    if (!email || !password) {
      console.log("[v0] ERROR: Missing email or password")
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    console.log("[v0] Connecting to database...")
    const db = await getDatabase()
    console.log("[v0] Database connected:", db.databaseName)

    console.log("[v0] Searching for user with email:", email)
    const user = await db.collection("users").findOne({ email })

    if (!user) {
      console.log("[v0] ERROR: User not found in database")
      console.log("[v0] Checking all users in database...")
      const allUsers = await db.collection("users").find({}).limit(5).toArray()
      console.log("[v0] Total users found:", allUsers.length)
      if (allUsers.length > 0) {
        console.log(
          "[v0] Sample emails:",
          allUsers.map((u) => u.email),
        )
      }
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[v0] User found!")
    console.log("[v0] User ID:", user._id)
    console.log("[v0] User role:", user.role)
    console.log("[v0] User name:", user.name || user.fullName)
    console.log("[v0] Password hash exists:", !!user.password)
    console.log("[v0] Password hash length:", user.password?.length)

    console.log("[v0] Verifying password...")
    const isValid = await verifyPassword(password, user.password)

    if (!isValid) {
      console.log("[v0] ERROR: Password verification failed")
      console.log("[v0] Provided password length:", password.length)
      console.log("[v0] Stored hash starts with:", user.password?.substring(0, 10))
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    console.log("[v0] SUCCESS: Login successful!")
    console.log("[v0] ========================================================")

    const { password: _, ...userWithoutPassword } = user as any
    const token = await createToken({ ...userWithoutPassword, _id: user._id.toString() })

    const cookieStore = await cookies()
    cookieStore.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    })

    return NextResponse.json({
      success: true,
      user: { ...userWithoutPassword, _id: user._id.toString() },
    })
  } catch (error) {
    console.error("[v0] FATAL ERROR in login:", error)
    console.error("[v0] Error stack:", (error as Error).stack)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
