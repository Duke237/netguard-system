# Production Deployment Guide

## Overview

This guide covers deploying the full-stack Mafia 13 application to production systems on Vercel (frontend), Render/Railway (backend), and Supabase (database).

---

## 🔧 Pre-Deployment Checklist

- [ ] All environment variables documented and configured
- [ ] Backend and frontend `.env.example` files completed
- [ ] Authentication tested end-to-end
- [ ] All database tables created and RLS policies enabled
- [ ] Error boundaries added to UI components
- [ ] Console errors in production builds eliminated
- [ ] Responsive design tested on mobile devices
- [ ] API endpoints tested with retry logic
- [ ] CORS configured for production domains

---

## 📋 Part 1: Environment Variables Setup

### 1.1 Backend (.env)

Set the following variables in your production backend:

```bash
# Server
PORT=3000
NODE_ENV=production

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_API_KEY=your-service-role-key-here

# CORS (comma-separated domains)
CORS_ORIGIN=https://yourdomain.com,https://app.yourdomain.com

# Admin emails (comma-separated, no spaces)
ADMIN_EMAILS=admin@yourdomain.com,owner@yourdomain.com

# Optional: Security & Performance
REQUEST_TIMEOUT=30000
RATE_LIMIT_PER_HOUR=1000
MAX_REQUEST_SIZE=10mb
```

**⚠️ Important:** Use the **SERVICE ROLE KEY** from Supabase, not the Anon key.

### 1.2 Frontend (.env.local or .env.production)

```bash
# Supabase (use Anon key)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# API
VITE_API_BASE_URL=https://api.yourdomain.com/api

# Admin
VITE_ADMIN_EMAIL=admin@yourdomain.com
```

---

## 📦 Part 2: Building for Production

### 2.1 Backend Build

```bash
cd server

# Install dependencies
npm install --production

# Verify build
npm start
```

The backend does not require a build step—it runs directly with Node.js.

### 2.2 Frontend Build

```bash
cd client

# Install dependencies
npm install

# Build optimized bundle
npm run build

# Test production build locally
npm run preview
```

**Output:** Optimized static files in `client/dist/`

---

## 🚀 Part 3: Deploy to Vercel (Frontend)

### 3.1 Initial Setup

1. **Create Vercel Account**
   - Sign up at https://vercel.com
   - Connect your Git repository (GitHub, GitLab, or Bitbucket)

2. **Deploy Frontend**

   ```bash
   # Option 1: Via CLI
   npm install -g vercel
   cd client
   vercel --prod

   # Option 2: Via Dashboard
   # Connect repository and select client/ as root directory
   ```

### 3.2 Configure Environment Variables in Vercel

1. Go to **Project Settings** → **Environment Variables**
2. Add all variables from `.env.local`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_BASE_URL=https://your-backend-url/api`
   - `VITE_ADMIN_EMAIL`

3. Redeploy after setting variables:
   ```bash
   vercel --prod
   ```

### 3.3 Vercel Configuration File (Optional)

Create `client/vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_SUPABASE_URL": "@supabase_url",
    "VITE_SUPABASE_ANON_KEY": "@supabase_key"
  },
  "routes": [
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
```

---

## 🚀 Part 4: Deploy to Render.com (Backend)

### 4.1 Create Render Service

1. Sign up at https://render.com
2. Click **New +** → **Web Service**
3. Connect your Git repository

### 4.2 Configure Build Settings

```
Build Command:        npm install
Start Command:        npm start
Environment:          Node
Root Directory:       server
```

### 4.3 Set Environment Variables

Under **Environment**:

```
PORT                  3000
NODE_ENV              production
SUPABASE_URL          https://your-project.supabase.co
SUPABASE_API_KEY      your-service-role-key
CORS_ORIGIN           https://yourdomain.com,https://app.yourdomain.com
ADMIN_EMAILS          admin@yourdomain.com
REQUEST_TIMEOUT       30000
MAX_REQUEST_SIZE      10mb
```

### 4.4 Deploy

Click **Create Web Service**. Render will automatically deploy on each Git push.

---

## 🌐 Part 5: Database Configuration (Supabase)

### 5.1 Create Database Tables

Log in to your Supabase project and go to **SQL Editor**. Run the following scripts:

**Tables:**
```sql
-- Users table
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'active',
  activity_count INTEGER DEFAULT 0,
  last_active TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Activities table
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email TEXT,
  action TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Alerts table
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT,
  severity TEXT DEFAULT 'info',
  dismissed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Logs table
CREATE TABLE IF NOT EXISTS public.logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT,
  action TEXT NOT NULL,
  details JSONB,
  level TEXT DEFAULT 'info',
  ip TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Create Indexes:**
```sql
CREATE INDEX idx_activities_created_at ON activities(created_at DESC);
CREATE INDEX idx_activities_user_id ON activities(user_id);
CREATE INDEX idx_activities_status ON activities(status);
CREATE INDEX idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_dismissed ON alerts(dismissed);
CREATE INDEX idx_logs_created_at ON logs(created_at DESC);
CREATE INDEX idx_logs_action ON logs(action);
CREATE INDEX idx_logs_level ON logs(level);
CREATE INDEX idx_logs_user_id ON logs(user_id);
```

### 5.2 Enable Row Level Security (RLS)

Create security policies for your tables:

```sql
-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

-- Users: Only authenticated users can read
CREATE POLICY "Users can read all" ON public.users
  FOR SELECT USING (auth.role() = 'authenticated');

-- Activities: Users can read all activities
CREATE POLICY "Activities readable" ON public.activities
  FOR SELECT USING (auth.role() = 'authenticated');

-- Alerts: Users can read undismissed alerts
CREATE POLICY "Alerts readable" ON public.alerts
  FOR SELECT USING (NOT dismissed OR auth.role() = 'authenticated');
```

### 5.3 Verify Connection

From your backend console (Render logs), verify connection:
```
✓ Server running on http://localhost:3000
✓ Connected to Supabase
```

---

## 🔐 Part 6: SSL & Custom Domain

### 6.1 Frontend (Vercel)

1. Go to **Vercel Dashboard** → **Project Settings** → **Domains**
2. Add your domain (e.g., `yourdomain.com`)
3. Follow DNS configuration instructions
4. SSL is automatic via Let's Encrypt

### 6.2 Backend (Render)

1. Go to **Render Dashboard** → **Web Service** → **Custom Domain**
2. Add your custom domain (e.g., `api.yourdomain.com`)
3. Follow DNS configuration
4. SSL is automatic

### 6.3 Update API URL in Frontend

After backend domain is live, update Vercel env var:
```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

---

## ✅ Part 7: Post-Deployment Testing

### 7.1 Smoke Tests

```bash
# Test frontend (health check)
curl https://yourdomain.com/

# Test backend health
curl https://api.yourdomain.com/health

# Expected response:
# {
#   "status": "Server is running",
#   "environment": "production",
#   "timestamp": "2024-01-15T10:30:00.000Z"
# }
```

### 7.2 End-to-End Tests

1. **Sign Up**: Create a new account
   - Should receive confirmation email
   - Database should record user

2. **Login**: Sign in with credentials
   - Should navigate to dashboard
   - Token should be issued

3. **View Dashboard**: Check stats and activities
   - Stats should load from Supabase
   - Activities should display

4. **Admin Functions** (as admin email):
   - View Logs page
   - Delete activity or alert
   - Verify logs entry created

5. **Mobile Test**: Open on iPhone/Android
   - Layout should adapt
   - All buttons clickable

### 7.3 Performance Check

```bash
# Test API response time
time curl https://api.yourdomain.com/api/dashboard/stats

# Should return < 500ms for stats
```

---

## 📊 Part 8: Monitoring & Logging

### 8.1 Render Logs

```bash
# View live logs
vercel logs function
# or through Render dashboard
```

### 8.2 Supabase Monitoring

1. Go to **Supabase Dashboard** → **Logs**
2. Check for errors and slow queries
3. Monitor database connection count

### 8.3 Frontend Errors

1. **Vercel Analytics**: Monitor builds and performance
2. **Browser Console**: Check for runtime errors
3. **Network Tab**: Verify API response times

---

## 🔄 Continuous Deployment

### 8.1 GitHub → Vercel (Frontend)

Automatic deployment on push to `main` branch:

```bash
# In your repo settings:
# - Connect to Vercel
# - Set root directory to `client/`
# - Auto-deploy on main branch
```

### 8.2 GitHub → Render (Backend)

Automatic deployment when code changes:

```
# Render connects directly to GitHub
# Auto-deploys on main branch pushes
```

---

## 🐛 Troubleshooting

### "API_BASE_URL not found"

**Solution:** Check that `VITE_API_BASE_URL` is set in Vercel environment.

```bash
vercel env ls
```

### "401 Unauthorized"

**Solution:** Verify Supabase API key (SERVICE ROLE for backend, ANON for frontend).

### "CORS Error"

**Solution:** Check `CORS_ORIGIN` in backend .env matches frontend domain.

```bash
# Backend should allow:
CORS_ORIGIN=https://yourdomain.com
```

### "Database timeout"

**Solution:** Check Supabase connection and query limits.

```bash
# Verify in Render logs:
curl $SUPABASE_URL/rest/v1/health

# Should return 200 OK
```

---

## 📈 Performance Optimization

### Frontend

- ✅ Code splitting enabled in Vite
- ✅ Console.log removed in production builds
- ✅ Image optimization (if using images)
- ✅ API response caching (5-minute TTL)

### Backend

- ✅ Request timeout: 30 seconds
- ✅ Connection pooling via Supabase
- ✅ Gzip compression enabled
- ✅ Database indexes on frequently queried columns

### Database

- ✅ Row-level security policies
- ✅ Proper indexing on timestamps, foreign keys
- ✅ Query optimization with `select()` for specific columns

---

## 🔒 Security Checklist

- [ ] No API keys in source code (.gitignore configured)
- [ ] HTTPS forced on all domains
- [ ] CORS restricted to specific origins
- [ ] RLS policies enabled on all tables
- [ ] Admin endpoints protected with isAdmin middleware
- [ ] 401/403 errors redirect properly
- [ ] Request timeout set (30 seconds)
- [ ] Max body size limited (10mb)

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Render Docs**: https://render.com/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vite Docs**: https://vitejs.dev

---

## Version History

| Version | Date       | Changes                         |
|---------|------------|--------------------------------|
| 1.0     | 2024-01-15 | Initial production guide        |

---

**Last Updated:** January 15, 2024  
**Status:** Production Ready ✅
