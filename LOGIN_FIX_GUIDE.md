# How to Fix "Invalid Credentials" Login Error

## The Problem
You're seeing "Invalid credentials" when trying to login with the admin account. This can happen for several reasons:

1. The admin user doesn't exist in the database
2. The password hash is incorrect
3. The user role is wrong
4. Database connection issues

## Step-by-Step Solution

### Step 1: Check if Admin User Exists

Run this command in your terminal:

```bash
npm run check-admin
```

This will:
- Connect to your MongoDB database
- Check if admin@woldia.edu.et exists
- Verify the password hash
- Tell you exactly what's wrong

### Step 2: Create/Recreate Admin User

If the check shows the user doesn't exist or password is wrong, run:

```bash
npm run create-admin
```

**Press Enter 3 times** to use the default values:
- Email: `admin@woldia.edu.et`
- Password: `admin123456`
- Name: `System Administrator`

Or enter your own custom values when prompted.

### Step 3: Verify Your Database Connection

Make sure your `.env.local` file has the correct MongoDB connection string:

```env
MONGODB_URI=mongodb://localhost:27017/woldia-evaluation
DATABASE_NAME=woldia-evaluation
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

### Step 4: Restart Your Development Server

After creating the admin user:

1. Stop the dev server (press `Ctrl + C` in terminal)
2. Restart it: `npm run dev`
3. Go to: `http://localhost:3000/auth/login`
4. Login with:
   - Email: `admin@woldia.edu.et`
   - Password: `admin123456`

### Step 5: Check Terminal Logs

The login API prints debug logs. Look for lines like:

```
[v0] Login attempt for: admin@woldia.edu.et
[v0] User found, verifying password...
[v0] Login successful for: admin@woldia.edu.et Role: admin
```

If you see "User not found" or "Password verification failed", the admin user isn't properly created.

## Manual Database Fix (If Scripts Don't Work)

### Using MongoDB Compass

1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Select `woldia-evaluation` database
4. Select `users` collection
5. Click "Add Data" → "Insert Document"
6. Paste this (with pre-hashed password for "admin123456"):

```json
{
  "email": "admin@woldia.edu.et",
  "password": "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LedhpMIpDjF0eFN6y",
  "role": "admin",
  "name": "System Administrator",
  "department": "Administration",
  "createdAt": { "$date": "2025-01-01T00:00:00.000Z" },
  "isActive": true,
  "language": "en"
}
```

7. Click "Insert"
8. Try logging in again

### Using MongoDB Shell (mongosh)

```bash
mongosh

use woldia-evaluation

db.users.insertOne({
  email: "admin@woldia.edu.et",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LedhpMIpDjF0eFN6y",
  role: "admin",
  name: "System Administrator",
  department: "Administration",
  createdAt: new Date(),
  isActive: true,
  language: "en"
})
```

## Still Not Working?

Check these common issues:

### Issue: "Cannot connect to MongoDB"
- Make sure MongoDB is running: `mongod` or start MongoDB Compass
- Check your MONGODB_URI in `.env.local`

### Issue: "User exists but password wrong"
- Delete the user and recreate:
  ```bash
  mongosh
  use woldia-evaluation
  db.users.deleteOne({ email: "admin@woldia.edu.et" })
  exit
  npm run create-admin
  ```

### Issue: Login works but redirects to wrong page
- Make sure you have `/dashboard/admin` page
- Check the console logs for redirect errors

## Quick Test

Run this one-liner to test everything:

```bash
npm run check-admin && echo "✅ All checks passed! Try logging in now."
```

## Need More Help?

1. Check your terminal running `npm run dev` for error logs
2. Check browser console (F12) for JavaScript errors
3. Make sure all required environment variables are set in `.env.local`
