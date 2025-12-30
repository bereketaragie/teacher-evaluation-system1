// Automatic login fix script
const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")

async function fixLogin() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/woldia-evaluation"
  const dbName = process.env.DATABASE_NAME || "woldia-evaluation"

  console.log("\n🔧 Auto-Fix Login Issues\n")

  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("✅ Connected to MongoDB")

    const db = client.db(dbName)

    // Check if admin exists
    const existingAdmin = await db.collection("users").findOne({ email: "admin@woldia.edu.et" })

    if (existingAdmin) {
      console.log("🗑️  Deleting existing admin user...")
      await db.collection("users").deleteOne({ email: "admin@woldia.edu.et" })
      console.log("✅ Old admin deleted")
    }

    // Create new admin with correct password
    console.log("🔄 Creating new admin user...")
    const hashedPassword = await bcrypt.hash("admin123456", 12)

    await db.collection("users").insertOne({
      email: "admin@woldia.edu.et",
      password: hashedPassword,
      role: "admin",
      name: "System Administrator",
      fullName: "System Administrator",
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
    console.log("📧 Email: admin@woldia.edu.et")
    console.log("🔑 Password: admin123456")
    console.log("🎭 Role: Administrator")
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    console.log("\n✅ Login is now fixed!")
    console.log("🚀 Go to: http://localhost:3000/auth/login")
    console.log("   Email: admin@woldia.edu.et")
    console.log("   Password: admin123456\n")
  } catch (error) {
    console.error("❌ Error:", error.message)
    console.log("\n💡 Make sure:")
    console.log("   1. MongoDB is running")
    console.log("   2. .env.local has correct MONGODB_URI")
    console.log("   3. Database name is correct\n")
  } finally {
    await client.close()
  }
}

fixLogin()
