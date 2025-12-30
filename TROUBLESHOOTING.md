# Troubleshooting Guide

## Login Issues

### "Invalid Credentials" Error

If you're getting "Invalid credentials" when trying to login with admin@woldia.edu.et, follow these steps:

#### Step 1: Check Database Connection

Make sure your MongoDB is running and the connection string is correct in `.env.local`:

```bash
MONGODB_URI=mongodb://localhost:27017/woldia-evaluation
```

#### Step 2: Reset the Admin User

The issue might be with how the admin user was created. Run these steps:

**Option A: Using the setup script (Recommended)**

```bash
# First, delete the existing admin user from MongoDB
# Open MongoDB Shell (mongosh) or MongoDB Compass and run:
# use woldia-evaluation
# db.users.deleteOne({ email: "admin@woldia.edu.et" })

# Then run the setup script again
npm run setup-db
```

**Option B: Manually create admin user**

Open MongoDB Compass or mongosh and run:

```javascript
use woldia-evaluation

// Delete existing admin if present
db.users.deleteOne({ email: "admin@woldia.edu.et" })

// Insert new admin with correctly hashed password
// The password hash below is for: admin123456
db.users.insertOne({
  email: "admin@woldia.edu.et",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIVKg0hJJm",
  role: "department_head",
  name: "System Administrator",
  department: "Administration",
  chair: "Management",
  teacherId: "ADMIN001",
  createdAt: new Date(),
  isActive: true,
  language: "en"
})
```

#### Step 3: Check Server Logs

When you try to login, check your terminal where `npm run dev` is running. You should see logs like:

```
[v0] Login attempt for: admin@woldia.edu.et
[v0] User found, verifying password...
[v0] Login successful for: admin@woldia.edu.et Role: department_head
```

If you see "User not found", the database doesn't have the user.
If you see "Password verification failed", the password hash doesn't match.

#### Step 4: Test Database Connection

Create a test file `test-db.js`:

```javascript
const { MongoClient } = require("mongodb")

async function testConnection() {
  const uri = "mongodb://localhost:27017/woldia-evaluation"
  const client = new MongoClient(uri)
  
  try {
    await client.connect()
    console.log("✅ Connected to MongoDB")
    
    const db = client.db("woldia-evaluation")
    const user = await db.collection("users").findOne({ email: "admin@woldia.edu.et" })
    
    if (user) {
      console.log("✅ Admin user found:", {
        email: user.email,
        role: user.role,
        hasPassword: !!user.password
      })
    } else {
      console.log("❌ Admin user NOT found")
    }
  } catch (error) {
    console.error("❌ Connection error:", error)
  } finally {
    await client.close()
  }
}

testConnection()
```

Run it: `node test-db.js`

### Default Login Credentials

After running the setup script:

- **Email**: admin@woldia.edu.et
- **Password**: admin123456
- **Role**: department_head (has access to all features)

### Still Having Issues?

1. Make sure MongoDB is running: `mongosh` should connect successfully
2. Check that `.env.local` file exists with correct MONGODB_URI
3. Restart your Next.js dev server: Stop with Ctrl+C, then `npm run dev`
4. Clear browser cookies and try again
5. Check browser console (F12) for any errors

## Other Common Issues

### Port Already in Use

If you see "Port 3000 is already in use":

```bash
# Find and kill the process
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Module Not Found Errors

```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
