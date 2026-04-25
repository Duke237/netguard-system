# Authentication Implementation Guide

## Overview
This application uses **Supabase Authentication** with JWT tokens. The frontend handles user signup/login, and the backend validates tokens for protected routes.

---

## Frontend Authentication Flow

### 1. AuthContext (React Context API)
Located in `/client/src/context/AuthContext.jsx`

**Features:**
- Initializes Supabase client with published key
- Manages user session state
- Provides login, signup, logout functions
- Listens for auth state changes
- Persists session across page refreshes

**Usage in Components:**
```javascript
import { useAuth } from '../context/AuthContext'

export default function MyComponent() {
  const { isAuthenticated, user, login, logout } = useAuth()

  if (!isAuthenticated) {
    return <div>Not logged in</div>
  }

  return <div>Welcome {user.email}</div>
}
```

### 2. ProtectedRoute Component
Located in `/client/src/components/ProtectedRoute.jsx`

Wraps components that should only be accessible to authenticated users.

**Usage:**
```javascript
<Route
  path="dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### 3. Login Page
Located in `/client/src/pages/Login.jsx`

- Email/password form validation
- Calls `useAuth().login(email, password)`
- Redirects to dashboard on success
- Shows error messages

### 4. Signup Page  
Located in `/client/src/pages/Signup.jsx`

- Email/password/confirm password form
- Validates password match
- Creates new user account
- Redirects to login on success

### 5. Navigation with Logout
Located in `/client/src/components/Navigation.jsx`

- Shows authenticated user's email
- Logout button calls `useAuth().logout()`
- Redirects to login after logout

---

## Backend Authentication Flow

### 1. Auth Middleware
Located in `/server/middleware/authMiddleware.js`

**`authenticateRequest`** - Validates JWT token
- Extracts token from `Authorization: Bearer <token>` header
- Verifies token with Supabase
- Attaches user data to `req.user`
- Returns 401 if invalid/missing

**`optionalAuth`** - Non-required authentication
- Validates token if present
- Continues even if no token

### 2. Auth Controller
Located in `/server/controllers/authController.js`

**`getProfile`** - GET `/api/auth/profile` (protected)
- Returns user profile data
- Creates default profile if doesn't exist

**`updateProfile`** - PUT `/api/auth/profile` (protected)
- Updates user profile (name, bio, etc)
- Returns updated profile

**`logout`** - POST `/api/auth/logout` (protected)
- Confirms logout (frontend clears token)

### 3. Auth Routes
Located in `/server/routes/auth.js`

```javascript
router.get('/profile', authenticateRequest, authController.getProfile)
router.put('/profile', authenticateRequest, authController.updateProfile)
router.post('/logout', authenticateRequest, authController.logout)
```

---

## How It Works

### Signup Flow
```
1. User fills signup form (email, password, confirm)
2. Frontend: useAuth().signup(email, password)
3. Supabase: Creates new user in auth.users
4. Frontend: Displays success message
5. User redirected to login
6. User signs in with credentials
```

### Login Flow
```
1. User enters email/password
2. Frontend: useAuth().login(email, password)
3. Supabase: Validates credentials
4. Returns: JWT access token + refresh token
5. Frontend: Session state updated
6. Axios interceptor adds: Authorization: Bearer <token>
7. User redirected to dashboard
```

### Protected API Route
```
1. Frontend makes request to POST /api/auth/profile
2. Axios adds: Authorization: Bearer <token> header
3. Backend: authenticateRequest middleware
4. Verifies token with Supabase
5. Attaches user to req.user
6. Controller executes with authenticated user
7. Returns protected data
```

### Logout Flow
```
1. User clicks Logout button
2. Frontend: useAuth().logout()
3. Supabase: Clears session
4. React state updated (user = null)
5. Token removed from localStorage
6. User redirected to /login
7. Cannot access protected routes
```

---

## API Client with Auth

Located in `/client/src/services/apiClient.js`

```javascript
// Automatically adds token to all requests
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api'
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken') // or from Supabase
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

---

## Making Authenticated API Calls

### From React Component
```javascript
import apiClient from '../services/apiClient'

const response = await apiClient.get('/auth/profile')
const profile = response.data
```

### Creating Protected Endpoints

1. **In `/server/routes/yourroute.js`:**
```javascript
import { authenticateRequest } from '../middleware/authMiddleware.js'

router.get('/protected-data', authenticateRequest, (req, res) => {
  const userId = req.user.id
  res.json({ data: 'only authenticated users see this' })
})
```

2. **Access in frontend:**
```javascript
const response = await apiClient.get('/your-protected-data')
```

---

## Session Persistence

**How sessions survive page refresh:**

1. **Frontend:**
   - Supabase stores tokens in browser storage
   - `onAuthStateChange` listener runs on app load
   - Checks for existing session
   - Restores user state if token valid

2. **Backend:**
   - Token validation happens on each request
   - No server-side session storage needed
   - Stateless authentication (scales well)

---

## Security Best Practices

✅ **DO:**
- Store tokens in secure storage (handled by Supabase)
- Send tokens in Authorization header
- Validate tokens on every protected request
- Use HTTPS in production
- Set appropriate CORS origins
- Implement refresh token rotation

❌ **DON'T:**
- Store tokens in URL parameters
- Store tokens in plain text in code
- Skip validation on backend routes
- Trust client-side only authentication
- Send sensitive data in URL
- Expose API keys in frontend code

---

## Environment Variables

### Frontend (`.env`)
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_publishable_key
```

### Backend (`.env`)
```
SUPABASE_URL=your_supabase_url
SUPABASE_API_KEY=your_secret_key
```

⚠️ **Never:** Commit `.env` files to git!

---

## Supabase Setup

### 1. Enable Email Authentication
In Supabase dashboard:
- Go to **Authentication** → **Providers**
- Enable **Email** provider
- Configure email templates (optional)

### 2. Create Profiles Table (Optional)
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255),
  name VARCHAR(255),
  bio TEXT,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);
```

---

## Testing Authentication

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
```

### Test without Token
```bash
curl http://localhost:3000/api/auth/profile
# Should return 401 Unauthorized
```

---

## Troubleshooting

### "Invalid or expired token"
- Check token format in Authorization header
- Verify Supabase credentials in .env
- Re-login to get fresh token

### "Missing or invalid authorization header"
- Ensure axios interceptor is adding token
- Check if token exists in localStorage
- Verify endpoint is protected with `authenticateRequest`

### CORS errors
- Check `CORS_ORIGIN` in backend .env
- Should match frontend URL (http://localhost:5173 for dev)

### Session not persisting after refresh
- Check browser storage (localStorage)
- Verify Supabase client initialization
- Check `onAuthStateChange` listener is attached

---

## Next Steps

1. ✅ Supabase auth configured
2. ✅ Frontend auth pages created
3. ✅ Backend middleware implemented
4. 📝 Add OAuth providers (Google, GitHub)
5. 🔄 Implement refresh token rotation
6. 📧 Set up email verification
7. 🔐 Add password reset flow
8. 👤 Create user profile pages

---

For more details, see the main [README.md](./README.md) or [SETUP.md](./SETUP.md).
