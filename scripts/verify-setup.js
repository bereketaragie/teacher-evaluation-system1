const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")
require("dotenv").config({ path: ".env.local" })

async function verifySetup() {
  console.log("\n========== WOLDIA EVALUATION SYSTEM VERIFICATION ==========\n")

  // Check environment variables
  console.log("1. Checking Environment Variables...")
  if (!process.env.MONGODB_URI) {
    console.error("❌ MONGODB_URI not found in .env.local")
    return
  }
  console.log("✅ MONGODB_URI found")
  console.log("   URI:", process.env.MONGODB_URI.replace(/\/\/.*:.*@/, "//***:***@"))

  if (!process.env.JWT_SECRET) {
    console.warn("⚠️  JWT_SECRET not found, using default (not secure for production)")
  } else {
    console.log("✅ JWT_SECRET configured")
  }

  // Connect to MongoDB
  console.log("\n2. Connecting to MongoDB...")
  let client
  try {
    client = new MongoClient(process.env.MONGODB_URI)
    await client.connect()
    console.log("✅ Successfully connected to MongoDB")
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error.message)
    return
  }

  try {
    const db = client.db("woldia_evaluation")
    console.log("✅ Using database: woldia_evaluation")

    // Check collections
    console.log("\n3. Checking Collections...")
    const collections = await db.listCollections().toArray()
    console.log(`   Found ${collections.length} collection(s):`, collections.map((c) => c.name).join(", "))

    // Check users collection
    console.log("\n4. Checking Users...")
    const usersCount = await db.collection("users").countDocuments()
    console.log(`   Total users: ${usersCount}`)

    if (usersCount === 0) {
      console.log("   ⚠️  No users found in database")
    } else {
      const users = await db.collection("users").find({}).toArray()
      console.log("\n   Users in database:")
      users.forEach((user, index) => {
        console.log(`   ${index + 1}. Email: ${user.email}`)
        console.log(`      Name: ${user.name || user.fullName}`)
        console.log(`      Role: ${user.role}`)
        console.log(`      Has password: ${!!user.password}`)
        console.log(`      Password hash: ${user.password?.substring(0, 20)}...`)
        console.log("")
      })
    }

    // Check for admin user
    console.log("5. Checking Admin User...")
    const adminUser = await db.collection("users").findOne({ email: "admin@woldia.edu.et" })

    if (!adminUser) {
      console.log("   ❌ Admin user not found with email: admin@woldia.edu.et")
      console.log("\n   To create admin user, run: npm run create-admin")
    } else {
      console.log("   ✅ Admin user found")
      console.log("   Email:", adminUser.email)
      console.log("   Name:", adminUser.name || adminUser.fullName)
      console.log("   Role:", adminUser.role)

      // Test password
      console.log("\n6. Testing Password...")
      const testPassword = "admin123456"
      try {
        const isValid = await bcrypt.compare(testPassword, adminUser.password)
        if (isValid) {
          console.log(`   ✅ Password "${testPassword}" is CORRECT`)
        } else {
          console.log(`   ❌ Password "${testPassword}" is INCORRECT`)
          console.log("   The stored password hash does not match")
        }
      } catch (error) {
        console.error("   ❌ Error testing password:", error.message)
      }
    }

    console.log("\n========== VERIFICATION COMPLETE ==========\n")

    if (!adminUser) {
      console.log("NEXT STEPS:")
      console.log("1. Run: npm run create-admin")
      console.log("2. Follow the prompts to create an admin user")
      console.log("3. Try logging in again\n")
    } else {
      console.log("SYSTEM STATUS:")
      console.log("✅ Database connected")
      console.log("✅ Admin user exists")
      console.log("\nTry logging in at: http://localhost:3000/auth/login")
      console.log("Email: admin@woldia.edu.et")
      console.log("Password: admin123456\n")
    }
  } catch (error) {
    console.error("Error during verification:", error)
  } finally {
    await client.close()
  }
}

verifySetup().catch(console.error)
