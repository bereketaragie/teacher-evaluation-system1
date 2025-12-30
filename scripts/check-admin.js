// Check if admin user exists in database
const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")

async function checkAdmin() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/woldia-evaluation"
  const dbName = process.env.DATABASE_NAME || "woldia-evaluation"

  console.log("\n🔍 Checking Admin User Status\n")
  console.log(`Database: ${dbName}`)
  console.log(`Connection: ${uri}\n`)

  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("✅ Connected to MongoDB")

    const db = client.db(dbName)

    // Find admin user
    const adminUser = await db.collection("users").findOne({ email: "admin@woldia.edu.et" })

    if (!adminUser) {
      console.log("\n❌ No admin user found with email: admin@woldia.edu.et")
      console.log("\n💡 To create an admin user, run:")
      console.log("   npm run create-admin\n")
      return
    }

    console.log("\n✅ Admin user found!")
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
    console.log(`📧 Email: ${adminUser.email}`)
    console.log(`👤 Name: ${adminUser.name || adminUser.fullName || "N/A"}`)
    console.log(`🎭 Role: ${adminUser.role}`)
    console.log(`📅 Created: ${adminUser.createdAt}`)
    console.log(`🔐 Password Hash: ${adminUser.password.substring(0, 20)}...`)
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")

    // Test password
    console.log("\n🔄 Testing password 'admin123456'...")
    const testPassword = "admin123456"
    const isValid = await bcrypt.compare(testPassword, adminUser.password)

    if (isValid) {
      console.log("✅ Password 'admin123456' is correct!")
      console.log("\n✅ Login credentials are:")
      console.log(`   Email: admin@woldia.edu.et`)
      console.log(`   Password: admin123456`)
    } else {
      console.log("❌ Password 'admin123456' does NOT match!")
      console.log("\n💡 The password in database is different.")
      console.log("   Run 'npm run create-admin' to reset the password.\n")
    }
  } catch (error) {
    console.error("❌ Error:", error.message)
  } finally {
    await client.close()
  }
}

checkAdmin()
