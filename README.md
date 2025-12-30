# Teacher Performance Evaluation System - Woldia University

A comprehensive web-based teacher performance evaluation system built with Next.js, MongoDB, and Node.js.

## Quick Start

See **SETUP_GUIDE.md** for detailed step-by-step instructions.

### Quick Installation

1. Download and extract the project
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.local.example` to `.env.local` and configure
4. Set up database:
   ```bash
   npm run setup-db
   ```
5. Run development server:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000

### Default Credentials

- Email: `admin@woldia.edu.et`
- Password: `admin123456`

**⚠️ Change this password immediately after first login!**

## Features

- Multi-role authentication (Student, Teacher, Department Head, Admin)
- Student evaluations (50% weight)
- Peer evaluations (15% weight)
- Department Head evaluations (35% weight)
- Teacher complaint management system (max 2 rejections)
- Comprehensive PDF report generation with university logo
- Bilingual support (English/Amharic)
- Real-time analytics and dashboards

## System Requirements

- Node.js 18 or higher
- MongoDB 5.0 or higher (local or Atlas)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Role-based dashboards
│   ├── api/               # Backend API routes
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layouts/          # Layout components
│   ├── dashboard/        # Dashboard components
│   └── evaluation/       # Evaluation forms
├── lib/                   # Utility libraries
│   ├── mongodb.ts        # Database connection
│   ├── auth.ts           # Authentication utilities
│   ├── i18n.ts           # Internationalization
│   └── evaluation-criteria.ts  # Evaluation criteria
├── public/               # Static assets
│   └── woldia-logo.jpg   # University logo
├── scripts/              # Setup scripts
└── .env.local            # Environment variables (create this)
```

## Database Collections

- **users** - All system users with role-based access
- **evaluations** - Evaluation responses and scores
- **evaluation_assignments** - Student-teacher assignments
- **peer_groups** - Peer evaluation groupings
- **complaints** - Teacher complaint records
- **evaluation_periods** - Academic periods and settings

## User Roles

1. **Admin** - Full system access, user management, system configuration
2. **Department Head** - Evaluate teachers, manage complaints, view department reports
3. **Teacher** - View evaluations, submit complaints (max 2), participate in peer evaluation
4. **Student** - Submit teacher evaluations

## Evaluation Weights

- Student Evaluation: 50%
- Peer Evaluation: 15%
- Department Head Evaluation: 35%
- **Total: 100%** (converted to 5-point scale)

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend**: Node.js, Next.js API Routes
- **Database**: MongoDB with native driver
- **Authentication**: JWT with bcrypt password hashing
- **PDF Generation**: jsPDF with autotable
- **Charts**: Recharts for analytics

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Set up database
npm run setup-db
```

## Environment Variables

Required variables in `.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/woldia-evaluation
JWT_SECRET=your-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_NAME=woldia-evaluation
```

## Security Features

- JWT-based authentication with HTTP-only cookies
- bcrypt password hashing (10 rounds)
- Role-based access control (RBAC)
- Server-side session verification
- Protected API routes
- Input validation with Zod

## Troubleshooting

See **SETUP_GUIDE.md** for detailed troubleshooting steps.

Common issues:
- MongoDB connection: Check `MONGODB_URI` in `.env.local`
- Port conflicts: Use `npm run dev -- -p 3001`
- Missing modules: Run `npm install` again

## License

Proprietary - Woldia University

## Support

For technical support, contact the IT department at Woldia University.
"# teacher-evaluation-system" 
"# teacher-evaluation-system1" 
