# Authentication Testing Guide

## Quick Test Walkthrough

### 1. Start Both Servers

**Terminal 1 - Backend:**
```powershell
cd 'C:\Users\DELL PC\Desktop\Mafia 13\server'
npm install  # First time only if not done
npm run dev
```

Expected output:
```
✓ Server running at http://localhost:3000
✓ Environment: development
```

**Terminal 2 - Frontend:**
```powershell
cd 'C:\Users\DELL PC\Desktop\Mafia 13\client'
npm install  # First time only if not done
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in XXXms
➜  Local:   http://localhost:5173/
```

---

## Test Scenarios

### Scenario 1: Sign Up New User

1. Open http://localhost:5173
2. Click **"Sign Up"** button in navbar
3. **Fill form:**
   - Email: `testuser@example.com`
   - Password: `Password123`
   - Confirm Password: `Password123`
4. Click **"Sign Up"** button
5. **Expected:** Success message, redirected to login page

### Scenario 2: Sign In

1. On login page, fill form:
   - Email: `testuser@example.com`
   - Password: `Password123`
2. Click **"Sign In"** button
3. **Expected:** Redirected to dashboard, navbar shows your email

### Scenario 3: Access Dashboard

1. After login, click **"Dashboard"** in navbar
2. **Expected:** See dashboard page with analytics cards
3. Try to manually change URL to `/dashboard`
4. **Expected:** Still accessible (you're authenticated)

### Scenario 4: Logout

1. Click **"Logout"** button in navbar
2. **Expected:** Redirected to login page, navbar shows "Sign In" buttons

### Scenario 5: Protected Route Without Auth

1. Clear browser cache/localStorage:
   - Right-click → Inspect → Storage → Clear All
2. Go to http://localhost:5173/dashboard
3. **Expected:** Redirected to login page (shows loading then redirects)

### Scenario 6: Session Persistence

1. After login, refresh the page (F5)
2. **Expected:** Still logged in, session restored
3. Close and reopen browser tab
4. **Expected:** Still logged in

### Scenario 7: Invalid Credentials

1. Go to login page
2. Enter wrong password
3. **Expected:** Error message: "Invalid login credentials"

### Scenario 8: Form Validation

**Test missing fields:**
1. Click Sign In without filling form
2. **Expected:** Error: "Email and password are required"

**Test invalid email:**
1. Enter: `notanemail`
2. **Expected:** Error: "Invalid email format"

**Test short password:**
1. Enter password: `123`
2. **Expected:** Error: "Password must be at least 6 characters"

**Test mismatched passwords (signup):**
1. Enter different passwords in password fields
2. **Expected:** Error: "Passwords do not match"

---

## Browser Developer Tools Testing

### Check Session Storage
1. Open Developer Tools (F12)
2. Go to **Storage** or **Application** tab
3. Check **Local Storage** - should see Supabase auth data
4. Check **Session Storage** if available

### Check Network Requests
1. Open **Network** tab in DevTools
2. Go through signup/login flow
3. Look for requests to Supabase
4. Check response contains JWT token

### Check Console
1. Open **Console** tab
2. Type: `localStorage.getItem('sb-pcxvplxiksdjrgwmexkh-auth-token')`
3. Should show auth token (will be long string)
4. After logout: `localStorage.getItem('sb-...-auth-token')` should be `null`

---

## API Testing with curl

### Test API Health
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{"status":"API is running"}
```

### Test Protected Route (Without Token)
```bash
curl -X GET http://localhost:3000/api/auth/profile
```

Expected: `401 Unauthorized` error

### Test Protected Route (With Token)
Get token from browser localStorage, then:

```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Expected: Your user profile data (or null profile on first call)

---

## Expected Success Indicators

### Signup Success ✅
- [ ] Form validation works
- [ ] No console errors
- [ ] Redirected to login page
- [ ] Can login with new credentials

### Login Success ✅
- [ ] Form validation works
- [ ] Redirected to dashboard
- [ ] Navbar shows your email
- [ ] No console errors

### Protected Routes Success ✅
- [ ] Can access dashboard only when authenticated
- [ ] Redirected to login when not authenticated
- [ ] Session persists on refresh
- [ ] Logout clears session

### API Success ✅
- [ ] /api/health responds 200
- [ ] /api/auth/profile without token returns 401
- [ ] /api/auth/profile with token returns 200

---

## Troubleshooting Issues

### Issue: "vite is not recognized"
```powershell
# Solution: Install dependencies
cd 'C:\Users\DELL PC\Desktop\Mafia 13\client'
npm install
```

### Issue: Blank login page / styles not loading
```powershell
# Solution: Clear browser cache
# Chrome/Edge: Ctrl+Shift+Delete → Clear all
# Or: DevTools → Network → Disable cache (check the box)
```

### Issue: "Invalid or expired token" on dashboard
```
Solution: Re-login (token may have expired)
```

### Issue: Can access dashboard without login
```
Check if ProtectedRoute is correctly applied:
- Verify /dashboard route wrapped with <ProtectedRoute>
- Check AuthContext provider is wrapping app
- Check useAuth hook in ProtectedRoute
```

### Issue: Signup shows existing email error
```
Solution: Use different email for each test
Or: Delete user from Supabase dashboard → Auth users
```

### Issue: Backend not responding
```powershell
# Check port 3000 is available
lsof -i :3000

# Kill any process on 3000
Stop-Process -Id <PID> -Force

# Restart server
npm run dev
```

### Issue: CORS error
```
Check in server .env:
CORS_ORIGIN=http://localhost:5173

Frontend URL must match exactly
```

---

## Test Data

### Test User 1
```
Email: testuser@example.com
Password: Password123
```

### Test User 2
```
Email: demo@test.com
Password: DemoPass456
```

### Test User 3
```
Email: test123@email.com
Password: TestPass789
```

---

## Performance Checks

### Check Page Load Time
1. Open DevTools → Performance tab
2. Click "Record"
3. Refresh page
4. Stop recording
5. **Expected:** Should load in < 2 seconds

### Check API Response Time
1. DevTools → Network tab
2. Go through login flow
3. Check request duration
4. **Expected:** Each request < 500ms

---

## Security Checks

✅ Token is not visible in URL  
✅ Token is not in HTML (view page source)  
✅ Token sent only in Authorization header  
✅ Logout clears all auth data  
✅ Protected routes not accessible without auth  
✅ Invalid tokens rejected by backend  

---

## Mobile Testing

### Test on Mobile Viewport
1. DevTools → Toggle Device Toolbar (Ctrl+Shift+M)
2. Test responsive design
3. **Expected:** Layout works on mobile

### Test Touch Events
1. Simulate touch events
2. Test buttons are clickable
3. Test dropdown/menus if applicable

---

## Summary Checklist

- [ ] Both servers running without errors
- [ ] Can access login page (http://localhost:5173/login)
- [ ] Can access signup page (http://localhost:5173/signup)
- [ ] Can create new account
- [ ] Can login with credentials
- [ ] Navbar shows email when logged in
- [ ] Can access dashboard when authenticated
- [ ] Cannot access dashboard without auth
- [ ] Logout works and redirects to login
- [ ] Session persists on refresh
- [ ] Form validation works
- [ ] Error messages display correctly
- [ ] API endpoints respond correctly
- [ ] No console errors
- [ ] No CORS errors
- [ ] Network requests look correct

---

If all checks pass, authentication is working correctly! 🎉

For API testing details, see [AUTH_GUIDE.md](./AUTH_GUIDE.md)
