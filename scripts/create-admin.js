// Create admin user script
const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")
const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function question(query) {
  return new Promise((resolve) => rl.question(query, resolve))
}

async function createAdmin() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/woldia-evaluation"
  const dbName = process.env.DATABASE_NAME || "woldia-evaluation"

  console.log("\n🔐 Create Administrator Account\n")

  const name = await question("Enter admin name (default: System Administrator): ")
  const email = await question("Enter admin email (default: admin@woldia.edu.et): ")
  const password = await question("Enter admin password (default: admin123456): ")

  const adminData = {
    name: name.trim() || "System Administrator",
    email: email.trim() || "admin@woldia.edu.et",
    password: password.trim() || "admin123456",
  }

  console.log("\n🔄 Connecting to MongoDB...")

  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("✅ Connected to MongoDB")

    const db = client.db(dbName)

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({ email: adminData.email })

    if (existingUser) {
      console.log(`\n⚠️  User with email ${adminData.email} already exists!`)
      const overwrite = await question("Do you want to delete and recreate? (yes/no): ")

      if (overwrite.toLowerCase() === "yes") {
        await db.collection("users").deleteOne({ email: adminData.email })
        console.log("✅ Old user deleted")
      } else {
        console.log("❌ Operation cancelled")
        rl.close()
        await client.close()
        return
      }
    }

    // Hash password
    console.log("🔄 Hashing password...")
    const hashedPassword = await bcrypt.hash(adminData.password, 12)

    // Create admin user
    await db.collection("users").insertOne({
      email: adminData.email,
      password: hashedPassword,
      role: "admin",
      name: adminData.name,
      department: "Administration",
      chair: null,
      teacherId: null,
      studentId: null,
      createdAt: new Date(),
      isActive: true,
      language: "en",
    })

    console.log("\n✅ Admin user created successfully!")
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    console.log(`📧 Email: ${adminData.email}`)
    console.log(`🔑 Password: ${adminData.password}`)
    console.log(`👤 Role: Administrator`)
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    console.log("⚠️  PLEASE CHANGE THIS PASSWORD AFTER FIRST LOGIN!")
    console.log("\n🚀 You can now login at: http://localhost:3000/auth/login\n")
  } catch (error) {
    console.error("❌ Error creating admin:", error)
  } finally {
    rl.close()
    await client.close()
  }
}

createAdmin()
