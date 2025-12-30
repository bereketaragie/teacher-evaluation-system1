# Step-by-Step Setup Guide for VS Code

Follow these steps to run the Teacher Performance Evaluation System on your local machine.

## Step 1: Download the Code

1. Click the **three dots (...)** in the top right corner of the v0 preview
2. Select **"Download ZIP"**
3. Extract the ZIP file to a folder on your computer (e.g., `C:\Projects\woldia-evaluation`)

## Step 2: Open in VS Code

1. Open **Visual Studio Code**
2. Click **File → Open Folder**
3. Navigate to the extracted folder and click **Select Folder**

## Step 3: Install Node.js (if not already installed)

1. Visit [https://nodejs.org](https://nodejs.org)
2. Download the **LTS version** (recommended)
3. Run the installer and follow the prompts
4. Verify installation by opening a terminal and typing:
   ```bash
   node --version
   npm --version
   ```

## Step 4: Install Dependencies

1. In VS Code, open the **Terminal** (View → Terminal or press `` Ctrl+` ``)
2. Make sure you're in the project folder
3. Run:
   ```bash
   npm install
   ```
   This will install all required packages (may take 2-5 minutes)

## Step 5: Set Up MongoDB

You have two options:

### Option A: Use MongoDB Atlas (Cloud - Recommended for Testing)

1. Visit [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a **free account**
3. Create a **new cluster** (choose the free tier)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Replace `<password>` with your actual password
7. Add `/woldia-evaluation` at the end: `mongodb+srv://username:password@cluster.mongodb.net/woldia-evaluation`

### Option B: Install MongoDB Locally

1. Visit [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Download and install MongoDB Community Server
3. Start MongoDB service
4. Your connection string will be: `mongodb://localhost:27017/woldia-evaluation`

## Step 6: Configure Environment Variables

1. In VS Code, find the file `.env.local.example`
2. Copy it and rename the copy to `.env.local` (remove `.example`)
3. Open `.env.local` and update:

```env
# MongoDB Connection - paste your connection string from Step 5
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/woldia-evaluation

# JWT Secret - change this to any random string
JWT_SECRET=my-super-secret-key-for-woldia-university-2024

# App URL - leave as is for development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database Name
DATABASE_NAME=woldia-evaluation
```

## Step 7: Initialize the Database

1. In the terminal, run:
   ```bash
   npm run setup-db
   ```
   This will create necessary collections and indexes.

## Step 8: Create Admin Account

You have two options:

### Option A: Using Command Line (Recommended)
```bash
npm run create-admin
```
Follow the prompts to enter your admin details.

### Option B: Use Registration Page
1. Start the server first: `npm run dev`
2. Go to http://localhost:3000/auth/register
3. Select "Administrator" as role
4. Fill in the form and register

**See `ADMIN_SETUP.md` for detailed instructions on creating admin accounts.**

## Step 9: Start the Development Server

1. In the terminal, run:
   ```bash
   npm run dev
   ```
2. Wait for the message: `✓ Ready on http://localhost:3000`
3. Open your browser and go to: [http://localhost:3000](http://localhost:3000)

## Step 10: First Login

1. Click **"Login"**
2. Use your admin credentials that you created in Step 8
3. You'll be redirected to the admin dashboard

## Troubleshooting Common Issues

### Error: "Invalid Credentials" when logging in
- **Solution 1**: Make sure you're using the correct email and password
- **Solution 2**: Delete the old user and create a new admin:
  ```bash
  npm run create-admin
  ```
- **Solution 3**: See detailed instructions in `ADMIN_SETUP.md`

### Error: "Cannot connect to MongoDB"
- **Solution**: Check your `MONGODB_URI` in `.env.local`
- Make sure MongoDB is running (if using local installation)
- Check your internet connection (if using MongoDB Atlas)
- Whitelist your IP address in MongoDB Atlas (Security → Network Access)

### Error: "Module not found"
- **Solution**: Run `npm install` again
- Delete `node_modules` folder and `.next` folder, then run `npm install` again

### Error: "Port 3000 is already in use"
- **Solution**: Kill the process using port 3000 or change port:
  ```bash
  npm run dev -- -p 3001
  ```
  Then access: http://localhost:3001

### Preview in v0 Not Working
- **v0 Limitation**: Full backend functionality requires a real MongoDB database
- **Solution**: Download the code and run it locally following this guide

### Error: "Cannot find module 'jspdf'"
- **Solution**: The dependencies should install automatically with `npm install`
- If still having issues, manually run:
  ```bash
  npm install jspdf jspdf-autotable
  ```

## Next Steps

After successful login:

1. **Create Users**: Go to Admin Dashboard → Create new users (teachers, students, department heads)
2. **Set Up Departments**: Add departments and assign teachers
3. **Configure Evaluation Period**: Set up the current semester/year
4. **Start Evaluations**: Students can now evaluate teachers

## Project Structure Overview

```
woldia-evaluation/
├── app/                    # Application pages and routes
│   ├── auth/              # Login and registration
│   ├── dashboard/         # User dashboards
│   ├── api/               # Backend API endpoints
│   └── layout.tsx         # Main layout
├── components/            # Reusable React components
├── lib/                   # Utility functions and database
├── public/               # Static files (images, logos)
├── scripts/              # Setup and utility scripts
│   ├── setup-database.js # Initialize database
│   └── create-admin.js   # Create admin users
└── .env.local            # Your environment variables
```

## Important Files

- `ADMIN_SETUP.md` - How to create and manage admin accounts
- `TROUBLESHOOTING.md` - Solutions to common errors
- `README.md` - System overview and features
- `DEPLOYMENT.md` - Production deployment guide

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review `ADMIN_SETUP.md` for admin login issues
3. Check `TROUBLESHOOTING.md` for detailed error solutions
4. Review MongoDB connection logs in the terminal

## Security Notes

- Never commit `.env.local` to git
- Use strong passwords for all accounts
- Keep your MongoDB connection string secure
- Change any default passwords immediately
- Regularly backup your database

## Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run setup-db     # Initialize database with collections
npm run create-admin # Create a new admin user
