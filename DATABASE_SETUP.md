# Database Setup Guide

## Supabase Database Schema

Before using the dashboard, you need to create the following tables in your Supabase project.

---

## Quick Setup

### 1. Go to Supabase SQL Editor
1. Open your Supabase project dashboard
2. Click "SQL Editor" in the left sidebar
3. Click "New Query"
4. Copy and paste the SQL below
5. Click "RUN"

---

## SQL Scripts to Execute

### Table 1: Activities
```sql
CREATE TABLE IF NOT EXISTS activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  user_email VARCHAR(255),
  action VARCHAR(100) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'completed',
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_activities_user FOREIGN KEY (user_id) 
    REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Create index for faster queries
CREATE INDEX idx_activities_user_id ON activities(user_id);
CREATE INDEX idx_activities_created_at ON activities(created_at DESC);
CREATE INDEX idx_activities_status ON activities(status);
```

### Table 2: Alerts
```sql
CREATE TABLE IF NOT EXISTS alerts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  severity VARCHAR(50) DEFAULT 'info',
  dismissed BOOLEAN DEFAULT false,
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_dismissed ON alerts(dismissed);
CREATE INDEX idx_alerts_created_at ON alerts(created_at DESC);
```

### Table 3: Users (Extended)
```sql
-- This adds columns to the existing auth.users table via profiles
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255),
  name VARCHAR(255),
  bio TEXT,
  status VARCHAR(50) DEFAULT 'active',
  activity_count INTEGER DEFAULT 0,
  last_active TIMESTAMP,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_profiles_status ON profiles(status);
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_created_at ON profiles(created_at DESC);
```

### Table 4: Dashboard Stats (Optional - for caching)
```sql
CREATE TABLE IF NOT EXISTS dashboard_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  total_users INTEGER DEFAULT 0,
  total_activities INTEGER DEFAULT 0,
  total_alerts INTEGER DEFAULT 0,
  active_users INTEGER DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial row
INSERT INTO dashboard_stats (total_users, total_activities, total_alerts, active_users)
VALUES (0, 0, 0, 0)
ON CONFLICT DO NOTHING;
```

---

## Enable Row Level Security (RLS)

### For Activities Table
```sql
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- Users can only see their own activities
CREATE POLICY "Users can view own activities"
  ON activities FOR SELECT
  USING (auth.uid() = user_id);

-- Users can create activities
CREATE POLICY "Users can create activities"
  ON activities FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can delete own activities
CREATE POLICY "Users can delete own activities"
  ON activities FOR DELETE
  USING (auth.uid() = user_id);
```

### For Alerts Table
```sql
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Admins or authenticated users can view alerts
CREATE POLICY "Authenticated users can view alerts"
  ON alerts FOR SELECT
  USING (auth.role() = 'authenticated');

-- Only admins can create alerts (if admin role exists)
-- For now, allow authenticated users
CREATE POLICY "Users can create alerts"
  ON alerts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Users can dismiss their own alerts
CREATE POLICY "Users can update dismissed status"
  ON alerts FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');
```

### For Profiles Table
```sql
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Users can view all profiles
CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Users can insert their own profile
CREATE POLICY "Users can create own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);
```

---

## Sample Data (Optional - for testing)

### Insert Test Activities
```sql
INSERT INTO activities (user_email, action, description, status, icon)
VALUES 
  ('user@example.com', 'login', 'User logged in from Chrome', 'completed', '🔓'),
  ('user@example.com', 'update', 'Updated profile information', 'completed', '✏️'),
  ('test@test.com', 'signup', 'New user registration', 'completed', '📝'),
  ('user@example.com', 'delete', 'Deleted old files', 'completed', '🗑️'),
  ('admin@test.com', 'login', 'Admin logged in', 'completed', '🔐')
ON CONFLICT DO NOTHING;
```

### Insert Test Alerts
```sql
INSERT INTO alerts (title, message, severity, dismissed, icon)
VALUES 
  ('System Maintenance', 'Scheduled maintenance on Sunday 2-4 AM', 'info', false, 'ℹ️'),
  ('Security Update', 'Critical security patch available', 'warning', false, '⚠️'),
  ('Database Error', 'Database connection timeout detected', 'critical', false, '🔴'),
  ('New Feature', 'Export to CSV is now available', 'info', true, '✨')
ON CONFLICT DO NOTHING;
```

---

## Verify Setup

### Check Tables Created
```sql
-- List all tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';

-- Expected output:
-- activities
-- alerts
-- profiles
-- dashboard_stats
```

### Check Row Count
```sql
SELECT 
  'activities' as table_name, COUNT(*) as row_count FROM activities
UNION ALL
SELECT 'alerts', COUNT(*) FROM alerts
UNION ALL
SELECT 'profiles', COUNT(*) FROM profiles;
```

### Test Query Data
```sql
-- Fetch recent activities
SELECT * FROM activities 
ORDER BY created_at DESC 
LIMIT 5;

-- Fetch open alerts
SELECT * FROM alerts 
WHERE dismissed = false 
ORDER BY created_at DESC;
```

---

## Important Notes

⚠️ **RLS Security Policies:**
- Make sure RLS is enabled on all tables
- Test policies work correctly before production
- Adjust policies based on your app requirements

⚠️ **Foreign Keys:**
- Activities table references `auth.users` table
- Profiles table references `auth.users` table
- Delete cascade rules apply

⚠️ **Indexes:**
- Indexes improve query performance
- Recommended for timestamp and id columns
- Add more as needed based on usage patterns

⚠️ **Data Types:**
- UUID for all primary keys
- VARCHAR for text data
- TIMESTAMP with current_timestamp default
- BOOLEAN for true/false values

---

## Troubleshooting

### "Table already exists" error
- Tables may already be created
- Safe to re-run - statements use `IF NOT EXISTS`
- Check Supabase UI to verify

### "Permission denied" error
- Check you're using service role key on backend
- Frontend uses anon key (limited permissions)
- Verify RLS policies don't block access

### "Foreign key constraint failed"
- Make sure user exists in auth.users before inserting
- Check auth.users table for valid user IDs
- Use valid UUIDs in user_id field

### No data showing in dashboard
- Run sample data script to populate tables
- Check RLS policies aren't too restrictive
- Verify user is authenticated

---

## Next Steps

1. ✅ Create all database tables
2. ✅ Enable Row Level Security
3. ✅ Test queries work correctly
4. 📝 Insert sample data for testing
5. 🚀 Deploy dashboard and test end-to-end
6. 📊 Monitor performance and optimize queries

---

## Useful Supabase Links

- **Docs:** https://supabase.com/docs
- **RLS Guide:** https://supabase.com/docs/guides/auth/row-level-security
- **SQL Editor:** https://app.supabase.com/project/[YOUR_PROJECT_ID]/sql/new
- **Dashboard:** https://app.supabase.com

---

## Common Queries

### Get all activities for a user
```sql
SELECT * FROM activities 
WHERE user_id = '[USER_UUID]'
ORDER BY created_at DESC;
```

### Get activities between dates
```sql
SELECT * FROM activities 
WHERE created_at >= '2024-01-01' 
  AND created_at <= '2024-12-31'
ORDER BY created_at DESC;
```

### Get alert statistics
```sql
SELECT 
  severity,
  COUNT(*) as count,
  SUM(CASE WHEN dismissed = false THEN 1 ELSE 0 END) as open
FROM alerts
GROUP BY severity;
```

### Get most active users
```sql
SELECT user_email, COUNT(*) as activity_count
FROM activities
GROUP BY user_email
ORDER BY activity_count DESC
LIMIT 10;
```

---

For more information, see [DASHBOARD_GUIDE.md](./DASHBOARD_GUIDE.md).
