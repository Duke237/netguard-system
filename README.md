# Mafia 13 - Production-Ready Full-Stack Application

A complete, production-ready full-stack platform with React frontend, Node.js backend, and Supabase database. Features authentication, admin controls, activity logging, real-time updates, and comprehensive deployment guides.

**Status:** ✅ **Production Ready**

---

## 🎯 Quick Start

### Prerequisites
- Node.js 18+
- Git
- Supabase account

### Setup (5 minutes)

```bash
# Clone and install
git clone <your-repo>
cd 'Mafia 13'

# Frontend
cd client
npm install
echo "VITE_SUPABASE_URL=your-url" > .env.local
echo "VITE_SUPABASE_ANON_KEY=your-key" >> .env.local
npm run dev

# Backend (new terminal)
cd server
npm install
echo "SUPABASE_URL=your-url" > .env
echo "SUPABASE_API_KEY=your-key" >> .env
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:3000

---

## 📋 Features

### ✅ Authentication
- Supabase Auth with email/password
- JWT token validation
- Session persistence
- Protected routes

### ✅ Dashboard
- Real-time statistics
- Activity tracking
- Alert management
- User reports

### ✅ Admin Features
- System logs viewer
- User management (create/delete)
- Activity/alert deletion (protected)
- Admin email restrictions

### ✅ Advanced Systems
- Activity logging (all actions tracked)
- Real-time polling (10-30s intervals)
- Search & filtering (activities, users, logs)
- Error recovery with retry logic

### ✅ Production Ready
- Request timeout handling (30s)
- API caching (5-min TTL for GET)
- Rate limiting support
- Security headers
- Graceful shutdown
- Comprehensive error boundaries

---

## 📁 Project Structure

```
Mafia 13/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── components/        # UI components (Button, Card, Alert)
│   │   ├── pages/             # Pages (Dashboard, Activities, Reports, Alerts, Logs)
│   │   ├── context/           # AuthContext for state management
│   │   ├── services/          # API client with retry/cache logic
│   │   ├── styles/            # Global CSS + component styles
│   │   └── layouts/           # MainLayout wrapper
│   ├── package.json
│   ├── vite.config.js         # Build optimization config
│   └── .env.example           # Environment template
│
├── server/                    # Node.js backend (Express)
│   ├── controllers/           # Request handlers
│   ├── services/              # Business logic & DB queries
│   ├── routes/                # API route definitions
│   ├── middleware/            # Auth, admin checks, error handling
│   ├── config/                # Supabase client config
│   ├── utils/                 # Logger utility
│   ├── server.js              # Entry point
│   └── package.json
│
├── PRODUCTION.md              # Deployment guide (Vercel, Render, Supabase)
├── DATABASE_SETUP.md          # SQL scripts and DB configuration
├── DASHBOARD_GUIDE.md         # Dashboard features documentation
├── AUTH_GUIDE.md              # Authentication implementation
├── .gitignore                 # Prevent secrets in Git
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 + Vite | UI/UX with fast HMR |
| **Routing** | React Router v6 | Client-side navigation |
| **HTTP** | Axios | API calls with interceptors |
| **State** | Context API | Global auth state |
| **Auth** | Supabase Auth | Email/password + JWT |
| **Database** | Supabase (PostgreSQL) | Production database |
| **Backend** | Express.js | REST API server |
| **Deployment** | Vercel / Render | Hosting platforms |

---

## 🚀 Deployment

### Quick Deploy

**Frontend to Vercel:**
```bash
npm install -g vercel
cd client
vercel --prod
```

**Backend to Render:**
```
1. Push to GitHub
2. Create Render Web Service
3. Connect repo → Auto-deploys
```

### Full Guide

See **[PRODUCTION.md](PRODUCTION.md)** for:
- Complete deployment steps
- Environment variable setup
- Domain configuration
- SSL/HTTPS setup
- Database initialization
- Post-deployment testing
- Monitoring & logging
- Troubleshooting

---

## 📊 API Documentation

### Auth Endpoints
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/logout` - End session
- `GET /api/auth/profile` - Get user profile

### Dashboard Endpoints
- `GET /api/dashboard/stats` - System statistics
- `GET /api/dashboard/overview` - Overview data

### Activities Endpoints
- `GET /api/activities` - List activities (with filtering)
- `POST /api/activities` - Create activity
- `DELETE /api/activities/:id` - Delete activity (admin)

### Alerts Endpoints
- `GET /api/alerts` - List alerts
- `POST /api/alerts` - Create alert
- `PUT /api/alerts/:id` - Update alert (dismiss)
- `DELETE /api/alerts/:id` - Delete alert (admin)

### Users Endpoints
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user details
- `POST /api/users` - Create user (admin)
- `PUT /api/users/:id` - Update user (admin)
- `DELETE /api/users/:id` - Delete user (admin)

### Logs Endpoints (Admin)
- `GET /api/logs` - View system logs (admin)
- `POST /api/logs` - Create log entry
- `DELETE /api/logs/:id` - Delete log (admin)

---

## 🔐 Security Features

- ✅ JWT token validation on all protected endpoints
- ✅ CORS restricted to specific origins
- ✅ Row-level security (RLS) on database tables
- ✅ Admin middleware for sensitive operations
- ✅ No API keys exposed in frontend code
- ✅ Password hashing via Supabase Auth
- ✅ Request timeout & size limits
- ✅ Security headers (X-Frame-Options, X-Content-Type-Options)

---

## 🧪 Testing Checklist

### Authentication
- [ ] Sign up with email creates account
- [ ] Login with credentials issues JWT
- [ ] Logout clears session
- [ ] Protected routes redirect to /login
- [ ] Token refresh works on page reload

### Dashboard
- [ ] Stats cards load and display correctly
- [ ] Recent activities populate from DB
- [ ] Activities table filters by status
- [ ] Search works for activities & users
- [ ] Polling updates data every 30s

### Admin Features
- [ ] Admin email can view Logs page
- [ ] Admin can delete activities
- [ ] Admin can delete users
- [ ] Logs are created for actions
- [ ] Non-admins cannot access delete endpoints

### Responsive Design
- [ ] Desktop (1920px): Full layout sidebars visible
- [ ] Tablet (768px): Sidebar collapses, tables scroll
- [ ] Mobile (375px): Single column, buttons stack

### API & Error Handling
- [ ] Failed requests retry automatically
- [ ] Timeout after 30s shows error message
- [ ] 401 redirects to login
- [ ] 403 shows permission error
- [ ] Network errors display retry button

---

## 📈 Performance

### Frontend
- ✅ Code splitting via Vite (vendor chunks)
- ✅ Tree-shaking removes unused code
- ✅ Minification + Terser compression
- ✅ API response caching (5-minute TTL)
- ✅ Console.log removed in production

### Backend
- ✅ Gzip compression enabled
- ✅ Database query optimization (indexes)
- ✅ Connection pooling via Supabase
- ✅ Request timeout: 30 seconds
- ✅ Response headers cached where appropriate

### Database
- ✅ Indexes on frequently queried columns
- ✅ Timestamp-based sorting optimized
- ✅ Row-level security policies
- ✅ Connection limits managed

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Check auth token in localStorage, refresh page |
| CORS Error | Verify `CORS_ORIGIN` in backend .env matches frontend domain |
| API timeout | Check backend is running, verify internet connection |
| Empty dashboard | Ensure Supabase tables are created, check DB credentials |
| Mobile button overflow | Check responsive CSS, ensure flexbox wrapping |

See **[PRODUCTION.md](PRODUCTION.md#-troubleshooting)** for more solutions.

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [PRODUCTION.md](PRODUCTION.md) | Deployment guide for Vercel, Render, Supabase |
| [DATABASE_SETUP.md](DATABASE_SETUP.md) | SQL scripts and database configuration |
| [DASHBOARD_GUIDE.md](DASHBOARD_GUIDE.md) | Dashboard features and components |
| [AUTH_GUIDE.md](AUTH_GUIDE.md) | Authentication system details |
| [AUTH_TESTING.md](AUTH_TESTING.md) | Auth testing scenarios |

---

## 🔄 Deployment Workflow

```
Git Push
   ↓
GitHub Webhook
   ↓
Vercel (Frontend)  ←→  Build & Deploy  ↔  Render (Backend)
   ↓                                            ↓
yourdomain.com              api.yourdomain.com
   ↓                                            ↓
   └────────→  Supabase Database  ←─────────┘
```

---

## 📞 Support

- **Vite Documentation**: https://vitejs.dev
- **React Documentation**: https://react.dev
- **Supabase Documentation**: https://supabase.com/docs
- **Vercel Documentation**: https://vercel.com/docs
- **Render Documentation**: https://render.com/docs

---

## 📄 License

Open source - free to use and modify

---

## ✅ Checklist for Production

- [ ] All environment variables configured
- [ ] Backend running on Render/Railway with NODE_ENV=production
- [ ] Frontend deployed to Vercel with optimized build
- [ ] Supabase tables created with RLS policies
- [ ] Custom domains configured with SSL
- [ ] Admin emails configured in both environments
- [ ] Error monitoring set up (optional: Sentry)
- [ ] Database backups automated
- [ ] CORS origins updated to production domains
- [ ] All tests passing locally
- [ ] API endpoints responding < 500ms
- [ ] Mobile responsive design verified

---

**Last Updated:** January 15, 2024  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

### Backend (Node.js/Express)
- ✓ All business logic here
- ✓ Direct Supabase database access
- ✓ Request validation
- ✓ Error handling & logging

### Database (Supabase)
- ✓ PostgreSQL backend
- ✓ Authentication via Supabase Auth
- ✓ Row Level Security (RLS)
- ✓ Real-time subscriptions (optional)

## UI Theme System

### Colors
- **Primary Blue**: `#0066cc`
- **Blue Dark**: `#0052a3`
- **Blue Light**: `#e6f0ff`
- **Background**: `#f5f7fa`
- **Text Dark**: `#1f2937`
- **Text Gray**: `#6b7280`
- **Border**: `#e5e7eb`

### Design Rules
- ✓ Blue & White only (NO gradients)
- ✓ Clean, modern flat design
- ✓ Bootstrap icons only
- ✓ Navigation bar on all pages
- ✓ Sidebar for dashboard pages
- ✓ Consistent spacing & typography

## File Conventions

### Component Naming
- PascalCase for components: `UserCard.jsx`, `Navigation.jsx`
- kebab-case for styles: `user-card.css`, `navigation.css`

### API Routes
- RESTful: `/api/users`, `/api/users/:id`
- Standard HTTP methods: GET, POST, PUT, DELETE

### Error Handling
- Try-catch blocks in all async functions
- Meaningful error messages to frontend
- Validation on both client and server

## Next Steps
1. Configure Supabase credentials
2. Update the users table schema as needed
3. Implement additional API endpoints in `/server/routes`
4. Add more pages in `/client/src/pages`
5. Create custom components in `/client/src/components`
6. Implement authentication flow
#   N e t w o r k c o n t r o l - s y s t e m  
 #   N e t w o r k c o n t r o l - s y s t e m  
 