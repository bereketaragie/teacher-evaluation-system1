// Database setup script
const { MongoClient } = require("mongodb")
const bcrypt = require("bcryptjs")

async function setupDatabase() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/woldia-evaluation"
  const dbName = process.env.DATABASE_NAME || "woldia-evaluation"

  console.log("🔄 Connecting to MongoDB...")

  const client = new MongoClient(uri)

  try {
    await client.connect()
    console.log("✅ Connected to MongoDB")

    const db = client.db(dbName)

    // Create collections
    console.log("🔄 Creating collections...")

    const collections = [
      "users",
      "evaluations",
      "evaluation_assignments",
      "peer_groups",
      "complaints",
      "evaluation_periods",
    ]

    for (const collectionName of collections) {
      const exists = await db.listCollections({ name: collectionName }).hasNext()
      if (!exists) {
        await db.createCollection(collectionName)
        console.log(`✅ Created collection: ${collectionName}`)
      } else {
        console.log(`ℹ️  Collection already exists: ${collectionName}`)
      }
    }

    // Create indexes
    console.log("🔄 Creating indexes...")

    await db.collection("users").createIndex({ email: 1 }, { unique: true })
    await db.collection("users").createIndex({ role: 1 })
    await db.collection("evaluations").createIndex({ teacherId: 1, evaluatorId: 1, semester: 1 })
    await db.collection("evaluation_assignments").createIndex({ studentId: 1, teacherId: 1 })

    console.log("✅ Indexes created")

    // Create demo users
    console.log("🔄 Creating demo users...")

    const demoUsers = [
      {
        email: "admin@woldia.edu.et",
        password: "admin123456",
        role: "admin",
        name: "System Administrator",
        department: "Administration",
        teacherId: "ADMIN001"
      },
      {
        email: "student@woldia.edu.et",
        password: "student123",
        role: "student",
        name: "Demo Student",
        department: "Computer Science",
        studentId: "STU001"
      },
      {
        email: "teacher@woldia.edu.et",
        password: "teacher123",
        role: "teacher",
        name: "Demo Teacher",
        department: "Computer Science",
        teacherId: "TEA001"
      },
      {
        email: "head@woldia.edu.et",
        password: "head123",
        role: "department_head",
        name: "Demo Department Head",
        department: "Computer Science",
        teacherId: "HEAD001"
      }
    ]

    for (const user of demoUsers) {
      const exists = await db.collection("users").findOne({ email: user.email })
      if (!exists) {
        const hashedPassword = await bcrypt.hash(user.password, 12)
        await db.collection("users").insertOne({
          ...user,
          password: hashedPassword,
          createdAt: new Date(),
          isActive: true,
          language: "en"
        })
        console.log(`✅ Created ${user.role}: ${user.email}`)
      } else {
        console.log(`ℹ️  User exists: ${user.email}`)
      }
    }

    console.log("\n✅ Database setup completed successfully!")
    console.log("\n🎯 Demo Login Credentials:")
    console.log("👑 Admin: admin@woldia.edu.et / admin123456")
    console.log("👨‍🎓 Student: student@woldia.edu.et / student123")
    console.log("👨‍🏫 Teacher: teacher@woldia.edu.et / teacher123")
    console.log("👨‍💼 Dept Head: head@woldia.edu.et / head123")
    console.log("\n🚀 You can now run: npm run dev")
  } catch (error) {
    console.error("❌ Error setting up database:", error)
    process.exit(1)
  } finally {
    await client.close()
  }
}

// Run setup
setupDatabase()
