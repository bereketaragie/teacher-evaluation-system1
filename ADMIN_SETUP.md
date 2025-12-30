# How to Create and Use Admin Accounts

This guide explains how to create and manage administrator accounts for the Woldia University Teacher Performance Evaluation System.

## Understanding Admin Role

The **Admin** role has full system access including:
- User management (create, view, edit, delete users)
- System-wide reports and analytics
- Access to all evaluations and data
- Department and evaluation period management
- System configuration

## Method 1: Using the Registration Page (Easiest)

After the system is running, you can create an admin account through the registration page:

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and go to: http://localhost:3000/auth/register

3. **Fill in the registration form**:
   - Name: Your full name
   - Email: Your admin email (e.g., admin@woldia.edu.et)
   - Password: Choose a strong password
   - Confirm Password: Re-enter your password
   - **Role: Select "Administrator"**
   - (Note: Department field is not required for admin role)

4. **Click "Register"**

5. **Login** at http://localhost:3000/auth/login with your new credentials

## Method 2: Using the Command-Line Script (Recommended)

This method allows you to create admin accounts directly from the terminal:

1. **Open terminal** in VS Code

2. **Run the admin creation script**:
   ```bash
   npm run create-admin
   ```

3. **Follow the prompts**:
   ```
   🔐 Create Administrator Account

   Enter admin name (default: System Administrator): John Doe
   Enter admin email (default: admin@woldia.edu.et): john@woldia.edu.et
   Enter admin password (default: admin123456): MySecurePassword123
   ```

4. **Confirm success**:
   ```
   ✅ Admin user created successfully!
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📧 Email: john@woldia.edu.et
   🔑 Password: MySecurePassword123
   👤 Role: Administrator
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ```

## Method 3: Direct Database Insert (Advanced)

If you have access to MongoDB directly, you can insert an admin user manually:

1. **Open MongoDB Compass or mongosh**

2. **Connect to your database**: `woldia-evaluation`

3. **Run this command** (replace with your values):

```javascript
// First, generate a hashed password
// In Node.js or mongosh:
const bcrypt = require('bcryptjs');
const hashedPassword = await bcrypt.hash('YourPassword123', 12);

// Then insert the user
db.users.insertOne({
  email: "admin@woldia.edu.et",
  password: hashedPassword,  // Use the hashed password from above
  role: "admin",
  name: "System Administrator",
  department: "Administration",
  chair: null,
  teacherId: null,
  studentId: null,
  createdAt: new Date(),
  isActive: true,
  language: "en"
})
```

## Default Admin Account

The initial database setup (`npm run setup-db`) creates a default admin account:

- **Email**: admin@woldia.edu.et
- **Password**: admin123456
- **Role**: department_head (has full access)

**⚠️ IMPORTANT**: Change this password immediately after first login!

## Fixing "Invalid Credentials" Login Error

If you get "Invalid Credentials" when trying to login:

### Problem: Old user with incorrect password hash

**Solution**:

1. **Delete the old admin user**:
   ```bash
   # Open mongosh or MongoDB Compass
   use woldia-evaluation
   db.users.deleteOne({ email: "admin@woldia.edu.et" })
   ```

2. **Create a new admin**:
   ```bash
   npm run create-admin
   ```

3. **Try logging in again** with the new credentials

### Problem: Wrong email or password

**Solution**:
- Check for typos in email or password
- Email is case-sensitive
- Make sure no extra spaces

### Problem: User doesn't exist in database

**Solution**:
```bash
# Check if user exists
use woldia-evaluation
db.users.find({ email: "admin@woldia.edu.et" })

# If nothing returned, create the user:
npm run create-admin
```

## Checking Existing Admin Users

To see all admin users in your database:

```javascript
// In mongosh or MongoDB Compass
use woldia-evaluation
db.users.find({ role: "admin" }).pretty()
```

## Admin Dashboard Features

After logging in as admin, you have access to:

1. **User Management**
   - View all users (students, teachers, department heads)
   - Create new users
   - Edit user information
   - Delete users
   - Reset passwords

2. **Reports & Analytics**
   - System-wide statistics
   - Department performance reports
   - Teacher evaluation summaries
   - PDF report generation

3. **System Configuration**
   - Evaluation period management
   - Department setup
   - System settings

## Best Practices

1. **Use strong passwords** - Minimum 12 characters with numbers and symbols
2. **Limit admin accounts** - Only create admin accounts for trusted personnel
3. **Change default passwords** - Always change default passwords immediately
4. **Regular password updates** - Change admin passwords every 3-6 months
5. **Use unique emails** - Each admin should have their own account
6. **Log admin actions** - Keep track of who makes changes

## Troubleshooting

### Cannot create admin through registration page
- Make sure the server is running (`npm run dev`)
- Check browser console for errors (F12)
- Verify MongoDB connection in `.env.local`

### Script fails with "Cannot connect to MongoDB"
- Check `MONGODB_URI` in `.env.local`
- Ensure MongoDB service is running
- Check internet connection (if using MongoDB Atlas)

### Admin created but cannot login
- Verify the user exists: `db.users.findOne({ email: "your-email" })`
- Check the role is "admin"
- Delete and recreate the user if needed

## Security Recommendations

- **Never share admin credentials**
- **Use environment variables** for sensitive data
- **Enable two-factor authentication** (future feature)
- **Monitor admin access logs**
- **Regularly review admin permissions**

## Contact

For additional support or questions about admin setup, refer to:
- `SETUP_GUIDE.md` - Full system setup instructions
- `TROUBLESHOOTING.md` - Common error solutions
- `README.md` - System overview and features
