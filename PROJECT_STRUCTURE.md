# PROJECT FILE STRUCTURE - Mafia 13 Full Stack App

## Complete Directory Map

```
Mafia 13/
│
├── CLIENT/ (React Frontend - Port 5173)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.jsx          ✓ Top navigation bar
│   │   │   ├── Sidebar.jsx             ✓ Dashboard sidebar
│   │   │   ├── Loading.jsx             ✓ Loading spinner component
│   │   │   ├── Card.jsx                ✓ Reusable card component
│   │   │   ├── Button.jsx              ✓ Reusable button component
│   │   │   ├── Alert.jsx               ✓ Alert/notification component
│   │   │   └── ErrorBoundary.jsx       ✓ Error boundary wrapper
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx                ✓ Home page
│   │   │   └── Dashboard.jsx           ✓ Dashboard page
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx          ✓ Main layout wrapper
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx         ✓ Authentication context
│   │   │
│   │   ├── services/
│   │   │   ├── apiClient.js            ✓ Axios HTTP client
│   │   │   ├── userAPI.js              ✓ User API endpoints
│   │   │   ├── config.js               ✓ Environment config
│   │   │   ├── constants.js            ✓ App constants
│   │   │   └── utils.js                ✓ Utility functions
│   │   │
│   │   ├── styles/
│   │   │   ├── global.css              ✓ Theme & variables
│   │   │   ├── layout.css              ✓ Layout styles
│   │   │   ├── navigation.css          ✓ Navigation styles
│   │   │   ├── sidebar.css             ✓ Sidebar styles
│   │   │   ├── components.css          ✓ Component styles
│   │   │   └── home.css                ✓ Home page styles
│   │   │
│   │   ├── App.jsx                     ✓ Main app component
│   │   └── main.jsx                    ✓ React entry point
│   │
│   ├── index.html                      ✓ HTML template
│   ├── vite.config.js                  ✓ Vite configuration
│   ├── package.json                    ✓ Frontend dependencies
│   ├── .env.example                    ✓ Environment template
│   ├── .env                            ⚠ LOCAL (add to .gitignore)
│   └── .gitignore                      ✓ Git ignore rules
│
│
├── SERVER/ (Node.js / Express Backend - Port 3000)
│   ├── routes/
│   │   └── api.js                      ✓ API route definitions
│   │
│   ├── controllers/
│   │   └── userController.js           ✓ User request handlers
│   │
│   ├── services/
│   │   └── userService.js              ✓ User business logic
│   │
│   ├── config/
│   │   └── supabase.js                 ✓ Supabase client setup
│   │
│   ├── utils/
│   │   └── logger.js                   ✓ Logging utility
│   │
│   ├── middleware.js                   ✓ Express middleware
│   ├── server.js                       ✓ Server entry point
│   ├── package.json                    ✓ Backend dependencies
│   ├── .env.example                    ✓ Environment template
│   ├── .env                            ⚠ LOCAL (add to .gitignore)
│   └── .gitignore                      ✓ Git ignore rules
│
│
├── README.md                           ✓ Project documentation
├── SETUP.md                            ✓ Setup & deployment guide
└── PROJECT_STRUCTURE.md                ✓ This file
```

---

## FILE DESCRIPTIONS & PURPOSES

### FRONTEND FILES

#### Components
- **Navigation.jsx** - Top bar with branding and menu links
- **Sidebar.jsx** - Left sidebar for dashboard (hidden on home)
- **Loading.jsx** - Reusable loading spinner
- **Card.jsx** - Container component for content blocks
- **Button.jsx** - Reusable button with variants (primary/secondary)
- **Alert.jsx** - Alert/notification component
- **ErrorBoundary.jsx** - Error wrapper to prevent white screens

#### Pages
- **Home.jsx** - Landing/home page
- **Dashboard.jsx** - Dashboard page with analytics cards

#### Context
- **AuthContext.jsx** - Global authentication state management

#### Services
- **apiClient.js** - Configured Axios instance with interceptors
- **userAPI.js** - User API endpoint functions
- **config.js** - Environment configuration loader
- **constants.js** - App-wide constants (colors, breakpoints)
- **utils.js** - Helper functions (date formatting, validation, etc.)

#### Styles
All styles use **CSS variables only** - no gradients:
- **global.css** - Theme variables, base elements, utility classes
- **layout.css** - Main layout flexbox structure
- **navigation.css** - Navigation bar styling
- **sidebar.css** - Sidebar menu styling
- **components.css** - Button, input, badge, modal styles
- **home.css** - Home page specific styles

#### Config Files
- **vite.config.js** - Vite build & dev server setup
- **index.html** - HTML entry point
- **package.json** - React + dependencies

---

### BACKEND FILES

#### Routes
- **api.js** - URL routing, maps paths to controllers

#### Controllers
- **userController.js** - Handles HTTP requests, calls services

#### Services
- **userService.js** - Database queries, business logic

#### Config
- **supabase.js** - Initializes Supabase client

#### Utilities
- **logger.js** - Logging helper functions

#### Main Files
- **server.js** - Express app setup and startup
- **middleware.js** - CORS, error handling, validation
- **package.json** - Express + dependencies

---

## DEVELOPMENT WORKFLOW

### Adding a New Feature

1. **Create database table** in Supabase
2. **Add API route** in `/server/routes/api.js`
3. **Create controller** in `/server/controllers/featureController.js`
4. **Create service** in `/server/services/featureService.js`
5. **Add API functions** in `/client/src/services/featureAPI.js`
6. **Create React component** in `/client/src/components/Feature.jsx`
7. **Create page or integrate** into `/client/src/pages/`
8. **Test API** with curl or Postman

### Example: Add Products Feature

```
1. Supabase SQL:
   CREATE TABLE products (...)

2. Server Route (/server/routes/api.js):
   import * as productController from '../controllers/productController.js'
   router.get('/products', productController.getAllProducts)

3. Server Controller (/server/controllers/productController.js):
   export async function getAllProducts(req, res) { ... }

4. Server Service (/server/services/productService.js):
   export async function getAll() { ... }

5. Client API Service (/client/src/services/productAPI.js):
   export const productAPI = { getAll: ... }

6. React Component (/client/src/components/ProductList.jsx):
   import { userEffect } from 'react'
   import { productAPI } from '../services/productAPI'
   export function ProductList() { ... }

7. Use in Page (/client/src/pages/Products.jsx):
   import ProductList from '../components/ProductList'
   export default function Products() { ... }
```

---

## NAMING CONVENTIONS

| Item | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `UserCard.jsx`, `Navigation.jsx` |
| Pages | PascalCase | `Dashboard.jsx`, `Home.jsx` |
| Styles | kebab-case | `user-card.css`, `navigation.css` |
| Functions | camelCase | `getAllUsers()`, `formatDate()` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL`, `PRIMARY_COLOR` |
| Variables | camelCase | `userData`, `isLoading` |
| Files | Descriptive, clear | `userAPI.js`, `userService.js` |

---

## ARCHITECTURE PRINCIPLES

### ✅ DO:
- React handles UI rendering
- Node.js handles all business logic
- Supabase handles data persistence & auth
- API calls through axios client
- Reusable components with clear props
- Consistent error handling
- Environment variables for secrets
- Descriptive, modular code

### ❌ DON'T:
- Business logic in React components
- Direct Supabase calls from frontend
- Hardcoded API URLs
- Gradient/multi-color designs
- Mixing concerns (UI + logic)
- No error boundaries
- Unvalidated user input
- Storing secrets in code

---

## TECHNOLOGY STACK

| Layer | Tech | Purpose |
|-------|------|---------|
| Frontend | React 18 | UI Components & routing |
| Frontend Build | Vite | Fast development & builds |
| Frontend HTTP | Axios | API requests |
| Frontend State | Context API | Global state management |
| Backend | Node.js | Runtime |
| Backend Framework | Express | HTTP server & routing |
| Database | Supabase | PostgreSQL + Auth + APIs |
| Database Client | @supabase/js | Supabase client library |
| Styling | CSS Variables | Theme customization |
| Dev Tools | Nodemon | Auto-reload on changes |

---

## QUICK START COMMANDS

```bash
# Install dependencies
cd client && npm install && cd ../server && npm install && cd ..

# Copy environment files
cp client/.env.example client/.env
cp server/.env.example server/.env

# Run development servers
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend  
cd client && npm run dev

# Build for production
cd client && npm run build
cd server && npm run build  # (if using)
```

---

## FILE CHECKLIST

✅ **Created Files:**
- [x] Frontend structure (components, pages, services, styles)
- [x] Backend structure (routes, controllers, services)
- [x] Environment templates
- [x] Configuration files
- [x] Utilities and helpers
- [x] Documentation

✅ **Ready to Use:**
- [x] Theme system (blue/white, no gradients)
- [x] API client with interceptors
- [x] User authentication context
- [x] Sample pages and components
- [x] Middleware and error handling
- [x] Logger utility

⚠️ **Still Needed (After Setup):**
- [ ] Supabase credentials in .env files
- [ ] Database tables in Supabase
- [ ] Additional API endpoints
- [ ] More React pages/components
- [ ] Authentication implementation
- [ ] Deployment configuration

---

## SUPPORT FILES

- **README.md** - Overview and architecture
- **SETUP.md** - Detailed setup and deployment guide
- **PROJECT_STRUCTURE.md** - This file (complete structure reference)

For more details, see [SETUP.md](./SETUP.md) or [README.md](./README.md).
