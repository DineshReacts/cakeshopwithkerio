# GS CAKES & SWEETS — Full-Stack Bakery E-Commerce Website

A full-stack bakery e-commerce web application for **GS CAKES & SWEETS** (Vellore, Tamil Nadu), built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express.js** on the backend using safe JSON file storage.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7, Axios, Lucide Icons
- **Backend:** Node.js, Express.js, Helmet, CORS, Express Rate Limit, Dotenv
- **Storage:** MongoDB with Mongoose (`Product`, `Order`, `Contact` models; seeded from `backend/src/data/products.json`)
- **Deployment:** Vercel (frontend) & Render (backend)

---

## Project Structure

```text
fullstack/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── contactController.js
│   │   │   ├── orderController.js
│   │   │   ├── productController.js
│   │   │   └── sampleController.js   # Dev-only CRUD demo (/api/items)
│   │   ├── data/
│   │   │   ├── contacts.json
│   │   │   ├── orders.json
│   │   │   └── products.json         # 10 Cakes & 8 Traditional Sweets
│   │   ├── middleware/
│   │   │   ├── corsConfig.js
│   │   │   ├── errorHandler.js
│   │   │   ├── rateLimiter.js
│   │   │   └── validators.js
│   │   ├── routes/
│   │   │   ├── contactRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   └── sampleRoutes.js
│   │   ├── services/
│   │   │   ├── contactService.js
│   │   │   ├── orderService.js
│   │   │   └── productService.js
│   │   ├── utils/
│   │   │   └── fileStorage.js        # Queued atomic JSON read/write/update
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── context/
│   │   │   └── CartContext.jsx       # LocalStorage-persisted cart
│   │   ├── data/
│   │   │   └── shopConfig.js         # Configurable Vellore contact & delivery info
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── CollectionPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── FaqPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   ├── PolicyPage.jsx
│   │   │   └── ProductDetailsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                   # SPA rewrite rules
│   └── vite.config.js
└── .gitignore
```

---

## Frontend Pages

- Home (`/`)
- Cakes Collection (`/cakes`) — filterable & searchable
- Sweets Collection (`/sweets`) — filterable & searchable
- Product Details (`/product/:id`) — weight & quantity selector
- Shopping Cart (`/cart`) — `localStorage` persistence
- Checkout (`/checkout`) — server-verified order submission & order ID confirmation
- Track Order (`/track-order`) — look up order status and details by Order ID
- About Us (`/about`)
- Contact Us (`/contact`) — form + WhatsApp link + Vellore address
- FAQ (`/faq`)
- Privacy Policy (`/privacy-policy`)
- Terms & Conditions (`/terms`)
- Shipping Policy (`/shipping-policy`)
- Cancellation & Refund Policy (`/cancellation-refund`)
- Not Found (`*`)

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check (`status`, `uptime`, `timestamp`) |
| `GET` | `/api/products` | List products (supports `?category=`, `?search=`, `?featured=true`) |
| `GET` | `/api/products/:id` | Get single product details |
| `GET` | `/api/categories` | List product categories with item counts |
| `POST` | `/api/orders` | Create order (prices & totals computed strictly server-side) |
| `GET` | `/api/orders/:id` | Retrieve order confirmation by Order ID |
| `POST` | `/api/contact` | Submit contact inquiry |
| `*` | `/api/items` | Dev-only in-memory CRUD sample (disabled when `NODE_ENV=production`) |

---

## Key Features & Security

- **Server-side price integrity:** Client-submitted prices/totals are ignored; unit prices, weights, delivery fee (`₹50`, free at `₹1,000+`), and totals are calculated strictly from `products.json`.
- **Safe JSON persistence:** `fileStorage.js` serializes per-file operations using an in-memory queue and atomic temp-file renames (`crypto.randomUUID()`).
- **Input validation:** Strict payload, array-length, string-length, Indian mobile, email, `Asia/Kolkata` (IST) future-date, and delivery time-slot checks.
- **Security hardening:** Helmet headers, strict CORS allowlist (`FRONTEND_URL`), `trust proxy` for Render, `100kb` JSON body limit, global & write-endpoint rate limiting, and graceful `SIGTERM`/`SIGINT` shutdown.
- **Unique order IDs:** `GS-YYYYMMDD-XXXXXXXX` (IST date + 8 hex chars).
- **Excluded by design:** No authentication/login, JWT, MongoDB/external DB, admin dashboard, payment gateway, cron jobs, or SEO tooling.

---

## Local Development

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Run the Backend
```powershell
cd backend
copy .env.example .env
npm install
npm run dev
```
API runs at `http://localhost:10000` (health check: `http://localhost:10000/api/health`).

### 2. Run the Frontend
```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```
App runs at `http://localhost:5173`.

### 3. Production Build (Frontend)
```powershell
cd frontend
npm run build
```

---

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=10000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173,http://127.0.0.1:5173
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/gs_cakes_sweets?retryWrites=true&w=majority
```

Seed the 18 sample products into MongoDB once:
```powershell
cd backend
npm run seed
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:10000/api
```

---

## Deployment

### Backend on Render
1. Create a **New Web Service** connected to this repository.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Environment variables:
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = `https://<your-vercel-app>.vercel.app`
   - `MONGODB_URI` = `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/gs_cakes_sweets?retryWrites=true&w=majority`
   - *(Render injects `PORT` automatically.)*

### Frontend on Vercel
1. Import this repository in Vercel.
2. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
3. Environment variables:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
4. Deploy (or **Redeploy** after updating `VITE_API_URL`, since Vite injects env vars at build time). SPA routing is configured in `frontend/vercel.json`.

> **Important Storage Limitation:** Render's local filesystem on free instances is ephemeral — `orders.json` and `contacts.json` reset on redeploy or instance spin-down. Do not rely on local JSON files for permanent order history in production. `backend/src/utils/fileStorage.js` provides an async storage interface (`readJsonFile`, `writeJsonFile`, `updateJsonFile`) so you can swap in a persistent database or cloud storage later.

---

## Configuration

Update bakery phone number, WhatsApp number, email, Vellore address, hours, and delivery fee rules in `frontend/src/data/shopConfig.js`.
