# 🍯 Doi-Shondesh E-commerce - Complete Development Guide

> A full-stack MERN + Supabase e-commerce platform for sweets, honey & ghee products

---

## 📋 Table of Contents

1. [Tech Stack Overview](#tech-stack)
2. [Project Structure](#project-structure)
3. [Phase 1: Setup & Configuration](#phase-1-setup)
4. [Phase 2: Backend Development](#phase-2-backend)
5. [Phase 3: Frontend Development](#phase-3-frontend)
6. [Phase 4: Admin Panel](#phase-4-admin)
7. [Phase 5: Deployment](#phase-5-deployment)

---

## 🛠️ Tech Stack {#tech-stack}

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 + Vite + TailwindCSS |
| **Backend** | Node.js + Express.js |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage |
| **State** | Redux Toolkit / Zustand |
| **Payments** | Stripe / SSLCommerz |

---

## 📁 Project Structure {#project-structure}

```
doi-shondesh-ecommerce/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── store/          # State management
│   │   ├── services/       # API services
│   │   ├── utils/          # Helper functions
│   │   └── styles/         # Global styles
│   └── public/
├── server/                 # Express Backend
│   ├── controllers/        # Route handlers
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, validation
│   ├── services/           # Business logic
│   └── utils/              # Helpers
├── admin/                  # Admin Dashboard
└── shared/                 # Shared types/utils
```

---

## 🚀 Phase 1: Setup & Configuration {#phase-1-setup}

### Step 1.1: Initialize Projects

```bash
# Create main folder
mkdir doi-shondesh-ecommerce && cd doi-shondesh-ecommerce

# Initialize backend
mkdir server && cd server
npm init -y
npm install express cors dotenv @supabase/supabase-js bcryptjs jsonwebtoken helmet morgan

# Initialize frontend (new terminal)
cd ..
npm create vite@latest client -- --template react
cd client
npm install @supabase/supabase-js axios react-router-dom zustand react-hot-toast lucide-react

# Initialize admin
cd ..
npm create vite@latest admin -- --template react
cd admin
npm install @supabase/supabase-js axios react-router-dom recharts lucide-react
```

### Step 1.2: Supabase Setup

1. Go to [supabase.com](https://supabase.com) → Create new project
2. Get credentials from Settings → API
3. Create `.env` files:

**server/.env**
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
```

**client/.env**
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_API_URL=http://localhost:5000/api
```

### Step 1.3: Database Schema (Run in Supabase SQL Editor)

```sql
-- Users table (extends Supabase auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  image_url TEXT,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2),
  category_id UUID REFERENCES categories(id),
  images TEXT[],
  stock INTEGER DEFAULT 0,
  unit TEXT DEFAULT 'piece',
  weight TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  order_number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending',
  subtotal DECIMAL(10,2),
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2),
  shipping_address JSONB,
  payment_method TEXT,
  payment_status TEXT DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order Items
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name TEXT,
  price DECIMAL(10,2),
  quantity INTEGER,
  total DECIMAL(10,2)
);

-- Reviews
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
```

---

## ⚙️ Phase 2: Backend Development {#phase-2-backend}

### Step 2.1: Server Entry Point

**server/index.js**
```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### Step 2.2: Supabase Client

**server/utils/supabase.js**
```javascript
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

module.exports = supabase;
```

### Step 2.3: Auth Middleware

**server/middleware/auth.js**
```javascript
const supabase = require('../utils/supabase');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) return res.status(401).json({ error: 'Invalid token' });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

const adminMiddleware = async (req, res, next) => {
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', req.user.id)
    .single();

  if (profile?.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

module.exports = { authMiddleware, adminMiddleware };
```

### Step 2.4: Product Routes

**server/routes/products.js**
```javascript
const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');

// Get all products
router.get('/', async (req, res) => {
  const { category, featured, search, limit = 20, page = 1 } = req.query;
  
  let query = supabase
    .from('products')
    .select('*, categories(name, slug)', { count: 'exact' })
    .eq('is_active', true)
    .range((page - 1) * limit, page * limit - 1);

  if (category) query = query.eq('categories.slug', category);
  if (featured) query = query.eq('is_featured', true);
  if (search) query = query.ilike('name', `%${search}%`);

  const { data, count, error } = await query;
  if (error) return res.status(400).json({ error: error.message });

  res.json({ products: data, total: count, page: +page, limit: +limit });
});

// Get single product
router.get('/:slug', async (req, res) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name, slug), reviews(*, profiles(full_name))')
    .eq('slug', req.params.slug)
    .single();

  if (error) return res.status(404).json({ error: 'Product not found' });
  res.json(data);
});

module.exports = router;
```

---

## 🎨 Phase 3: Frontend Development {#phase-3-frontend}

### Step 3.1: Supabase Client Setup

**client/src/lib/supabase.js**
```javascript
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### Step 3.2: Store Setup (Zustand)

**client/src/store/useStore.js**
```javascript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existing = items.find(i => i.id === product.id);
        
        if (existing) {
          set({ items: items.map(i => 
            i.id === product.id 
              ? { ...i, quantity: i.quantity + quantity }
              : i
          )});
        } else {
          set({ items: [...items, { ...product, quantity }] });
        }
      },
      removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),
      updateQuantity: (id, quantity) => set({
        items: get().items.map(i => i.id === id ? { ...i, quantity } : i)
      }),
      clearCart: () => set({ items: [] }),
      get total() {
        return get().items.reduce((sum, i) => sum + (i.sale_price || i.price) * i.quantity, 0);
      }
    }),
    { name: 'cart-storage' }
  )
);

export const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  logout: () => set({ user: null, profile: null })
}));
```

### Step 3.3: Key Components to Build

| Component | Purpose |
|-----------|---------|
| `Navbar` | Navigation with cart, auth |
| `Hero` | Landing page banner |
| `ProductCard` | Product display |
| `ProductGrid` | Grid layout |
| `Cart` | Shopping cart sidebar |
| `Checkout` | Order placement |
| `Footer` | Site footer |

### Step 3.4: Design Guidelines

- **Color Palette**: Warm honey/golden tones (#F59E0B, #D97706) with earthy greens
- **Typography**: Clean sans-serif (Inter, Poppins)
- **Animations**: Subtle hover effects, smooth transitions
- **Layout**: Clean, spacious, mobile-first
- **Images**: High-quality product photos with zoom

---

## 👨‍💼 Phase 4: Admin Panel {#phase-4-admin}

### Key Features

1. **Dashboard** - Sales overview, charts, recent orders
2. **Products** - CRUD operations, image upload
3. **Categories** - Manage categories
4. **Orders** - Order management, status updates
5. **Customers** - User management
6. **Analytics** - Sales reports, trends

### Admin Routes Structure

```
/admin
├── /dashboard        # Overview & stats
├── /products         # Product management
├── /products/new     # Add product
├── /products/:id     # Edit product
├── /categories       # Category management
├── /orders           # Order list
├── /orders/:id       # Order details
├── /customers        # Customer list
└── /settings         # Store settings
```

---

## 🌐 Phase 5: Deployment {#phase-5-deployment}

### Option A: Vercel + Railway

1. **Frontend/Admin** → Vercel
2. **Backend** → Railway
3. **Database** → Supabase (already hosted)

### Option B: All on Vercel

Convert Express to Vercel Serverless Functions.

### Deployment Checklist

- [ ] Environment variables configured
- [ ] Production Supabase URL/keys
- [ ] CORS configured for production
- [ ] Error logging setup
- [ ] SSL certificates active
- [ ] Performance optimizations

---

## 📝 Next Steps

1. **Start with Phase 1** - Complete all setup
2. **Build backend API** - All routes working
3. **Create frontend** - Component by component
4. **Build admin panel** - After main site works
5. **Test thoroughly** - All flows
6. **Deploy** - Go live!

---

> **Need help with any specific step?** Let me know and I can provide detailed implementation code!
