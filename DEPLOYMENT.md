# Woldia University Teacher Evaluation System - Deployment Guide

## Prerequisites

1. MongoDB Database (MongoDB Atlas or self-hosted)
2. Node.js 18+ and npm/pnpm
3. Environment variables configured

## Environment Setup

Create a `.env.local` file with the following variables:

```bash
# MongoDB Connection
MONGODB_URI=mongodb+srv://your-connection-string
MONGODB_DB=woldia_evaluation

# JWT Secret (generate a secure random string)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Installation Steps

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Database Setup

The system will automatically create collections on first use. Initial collections:
- `users` - All system users (students, teachers, department heads, admin)
- `evaluations` - All evaluation responses
- `evaluation_assignments` - Student-teacher assignments
- `peer_groups` - Peer evaluation groups
- `complaints` - Teacher complaint records

### 3. Create Admin User

Run the following script or manually insert an admin user into MongoDB:

```javascript
db.users.insertOne({
  name: "System Administrator",
  email: "admin@woldia.edu.et",
  password: "$2a$10$...", // bcrypt hash of password
  role: "admin",
  createdAt: new Date()
})
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### 5. Production Build

```bash
npm run build
npm start
```

## User Roles & Access

- **Admin**: Full system access, user management, global reports
- **Department Head**: Evaluate teachers, handle complaints, department reports
- **Teacher**: View evaluations, submit peer evaluations, file complaints
- **Student**: Evaluate assigned teachers

## Evaluation Workflow

1. **Student Evaluations (50% weight)**: Students evaluate teachers using 34-question form
2. **Peer Evaluations (15% weight)**: Teachers evaluate 2 peers in groups of 3
3. **Department Head Evaluation (35% weight)**: Department heads evaluate teachers
4. **Final Score Calculation**: Weighted average of all three components
5. **PDF Report Generation**: Bilingual (English/Amharic) performance reports

## Key Features

- Bilingual UI (English/Amharic)
- Role-based dashboards
- Real-time evaluation tracking
- Complaint system with 2-rejection limit
- PDF report generation with university branding
- Comprehensive analytics and reporting

## Security Notes

- All passwords are hashed using bcrypt
- JWT tokens stored in HTTP-only cookies
- Role-based middleware protection
- Input validation on all forms
- SQL injection protection via parameterized queries

## Support

For technical support, contact the IT department at Woldia University.
