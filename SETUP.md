# SETUP GUIDE - Mafia 13 Full-Stack Application

## Prerequisites
- Node.js 16+ and npm
- Supabase account (free tier available at supabase.com)
- Code editor (VS Code recommended)

---

## STEP 1: INITIAL SETUP

### 1.1 Install Dependencies

Navigate to the project root and install both client and server dependencies:

```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install

# Back to root
cd ..
```

### 1.2 Create Environment Files

**Frontend (.env file in /client):**
```bash
cp .env.example .env
```

Then edit `/client/.env`:
```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Backend (.env file in /server):**
```bash
cp .env.example .env
```

Then edit `/server/.env`:
```
PORT=3000
NODE_ENV=development
SUPABASE_URL=your_supabase_url_here
SUPABASE_API_KEY=your_supabase_api_key_here
CORS_ORIGIN=http://localhost:5173
```

---

## STEP 2: SUPABASE SETUP

### 2.1 Create a Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up or login
3. Create a new project
4. Wait for the project to initialize

### 2.2 Get Your Credentials
From the Supabase dashboard:
1. Go to **Settings** → **API**
2. Copy the **Project URL** → paste into `.env` files as `SUPABASE_URL`
3. Copy the **anonKey** → paste into client `.env` as `VITE_SUPABASE_ANON_KEY`
4. Copy the **service_role key** → paste into server `.env` as `SUPABASE_API_KEY`

### 2.3 Create Database Table

In Supabase SQL Editor, run:
```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
```

---

## STEP 3: RUN DEVELOPMENT SERVERS

### 3.1 Start Backend Server

```bash
cd server
npm run dev
```

Expected output:
```
✓ Server running at http://localhost:3000
✓ Environment: development
```

### 3.2 Start Frontend (in new terminal)

```bash
cd client
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:5173/
```

---

## STEP 4: VERIFY EVERYTHING WORKS

1. Open http://localhost:5173 in your browser
2. You should see the Mafia 13 app with blue navigation bar
3. Navigate to Dashboard - should see sidebar
4. Check browser console - no errors should appear

### Test API Connection
```bash
curl http://localhost:3000/api/health
# Should return: {"status":"API is running"}
```

---

## PROJECT STRUCTURE REFERENCE

```
Mafia 13/
├── client/                 # React Frontend (Port 5173)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── layouts/        # Layout wrappers
│   │   ├── context/        # React Context
│   │   ├── services/       # API client & utilities
│   │   ├── styles/         # CSS files
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── vite.config.js
│   ├── package.json
│   └── .env               # Environment variables (DO NOT GIT)
│
├── server/                 # Node.js Backend (Port 3000)
│   ├── routes/            # API route handlers
│   ├── controllers/        # Request handlers
│   ├── services/          # Business logic
│   ├── config/            # Configuration
│   ├── middleware.js      # Express middleware
│   ├── server.js          # Entry point
│   ├── package.json
│   └── .env              # Environment variables (DO NOT GIT)
│
└── README.md              # Project documentation
```

---

## COMMON DEVELOPMENT TASKS

### Add a New API Endpoint

1. **Create route in `/server/routes/api.js`:**
```javascript
import * as productController from '../controllers/productController.js'

router.get('/products', productController.getAllProducts)
router.post('/products', productController.createProduct)
```

2. **Create controller in `/server/controllers/productController.js`:**
```javascript
export async function getAllProducts(req, res) {
  try {
    const products = await productService.getAll()
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
```

3. **Create service in `/server/services/productService.js`:**
```javascript
export async function getAll() {
  const { data, error } = await supabaseClient
    .from('products')
    .select('*')
  
  if (error) throw error
  return data
}
```

### Query API from React Component

```javascript
import { useEffect, useState } from 'react'
import apiClient from '../services/apiClient'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiClient.get('/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading...</div>
  
  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  )
}
```

### Deploy to Production

**Frontend (Vercel):**
```bash
cd client
npm run build
# Deploy dist/ folder to Vercel
```

**Backend (Railway/Render/Heroku):**
```bash
# Update SUPABASE_URL for production
# Update CORS_ORIGIN to your frontend domain
git push heroku main
```

---

## TROUBLESHOOTING

### CORS Errors?
- Ensure `CORS_ORIGIN` in `/server/.env` matches your frontend URL
- Default: `http://localhost:5173`

### API Not Responding?
- Check server is running on port 3000: `lsof -i :3000`
- Check frontend proxy in `/client/vite.config.js`

### Supabase Connection Failed?
- Verify `SUPABASE_URL` and `SUPABASE_API_KEY` are correct
- Check network connectivity
- Ensure service_role key (not anon key) is in server .env

### Build Errors?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## THEME CUSTOMIZATION

Edit CSS variables in `/client/src/styles/global.css` under `:root`:

```css
--primary-blue: #0066cc;        /* Change to your color */
--primary-blue-dark: #0052a3;
--primary-blue-light: #e6f0ff;
/* ... update others as needed ... */
```

⚠️ **Important:** Maintain blue & white color scheme, avoid gradients

---

## NEXT STEPS

1. ✅ Configure Supabase
2. ✅ Run dev servers
3. 📝 Create your database tables
4. 🛣️ Add API routes and controllers
5. 🎨 Build your React pages
6. 🔒 Implement authentication
7. 📦 Deploy to production

---

## USEFUL LINKS

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Express.js: https://expressjs.com
- Supabase: https://supabase.com/docs
- Vite: https://vitejs.dev
- Axios: https://axios-http.com

---

For questions or issues, refer to the [README.md](./README.md) or check error logs in the terminal.
