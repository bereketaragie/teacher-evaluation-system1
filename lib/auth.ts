import { getDatabase } from "./mongodb"
import bcrypt from "bcryptjs"
import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-in-production")

export interface User {
  _id: string
  name: string
  email: string
  role: "student" | "teacher" | "peer" | "department_head" | "dean" | "admin"
  department?: string
  chair?: string
  studentId?: string
  teacherId?: string
  password: string
  language?: "en" | "am"
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createToken(user: Omit<User, "password">): Promise<string> {
  return new SignJWT({
    userId: user._id,
    email: user.email,
    role: user.role,
    name: user.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string) {
  try {
    const verified = await jwtVerify(token, JWT_SECRET)
    return verified.payload
  } catch (err) {
    return null
  }
}

export async function getSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get("session")?.value

  if (!token) return null

  return await verifyToken(token)
}

export async function getCurrentUser(): Promise<Omit<User, "password"> | null> {
  const session = await getSession()

  if (!session || !session.userId) return null

  const db = await getDatabase()
  const { ObjectId } = require('mongodb')
  const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) })

  if (!user) return null

  const { password, ...userWithoutPassword } = user as any
  return userWithoutPassword
}

export async function verifyAuth(requiredRole?: string | string[]) {
  const user = await getCurrentUser()

  if (!user) {
    return { authenticated: false, user: null }
  }

  if (requiredRole) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
    if (!roles.includes(user.role)) {
      return { authenticated: false, user: null, error: "Insufficient permissions" }
    }
  }

  return { authenticated: true, user }
}
