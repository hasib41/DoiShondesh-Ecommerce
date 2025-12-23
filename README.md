# 🍯 Doi-Shondesh E-commerce

A full-stack e-commerce platform for sweets, honey, and ghee built with React, Node.js/Express, and Supabase.

## 📁 Project Structure

```
doi-shondesh-ecommerce/
├── server/          # Express.js backend (TypeScript)
├── client/          # React frontend (TypeScript + Vite)
├── admin/           # Admin dashboard (TypeScript + Vite)
└── supabase/        # Database schema
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### 1. Setup Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run these in order:
   - `supabase/schema.sql` (creates tables)
   - `supabase/seed.sql` (adds products & categories)
3. Get your credentials from Settings → API

### 2. Configure Environment Variables

**server/.env**
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_role_key
JWT_SECRET=your_secret_key
```

**client/.env** & **admin/.env**
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_API_URL=http://localhost:5000/api
```

### 3. Install Dependencies

```bash
# Server
cd server && npm install

# Client
cd client && npm install

# Admin
cd admin && npm install
```

### 4. Run Development Servers

```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
cd client && npm run dev

# Terminal 3 - Admin
cd admin && npm run dev
```

**URLs:**
- 🛒 Customer Site: http://localhost:5173
- 👨‍💼 Admin Panel: http://localhost:5174
- 🔧 API: http://localhost:5000

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS |
| Backend | Node.js, Express, TypeScript |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| State | Zustand |
| Charts | Recharts |

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:slug` | Get single product |
| GET | `/api/categories` | Get all categories |
| POST | `/api/orders` | Create order |
| GET | `/api/admin/dashboard` | Admin stats |

## 📜 License

MIT License
