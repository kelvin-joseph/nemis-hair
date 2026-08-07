# 💇‍♀️ Nemi's Hair — Full-Stack Luxury Salon Website

Dark luxury hair salon web app built with React + Vite (frontend) and Node.js + Express + Prisma (backend).

---

## 🗂️ Project Structure

```
nemis-hair/
├── backend/          # Express API + Prisma ORM
└── frontend/         # React + Vite + Tailwind CSS
```

---

## ⚡ Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials (see below)

npx prisma migrate dev --name init
npm run db:seed
npm run dev          # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

---

## 🔑 Environment Variables (backend/.env)

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Random secret for access tokens |
| `JWT_REFRESH_SECRET` | Random secret for refresh tokens |
| `FLW_PUBLIC_KEY` | Flutterwave public key |
| `FLW_SECRET_KEY` | Flutterwave secret key |
| `FLW_SECRET_HASH` | Flutterwave webhook secret hash |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `EMAIL_USER` | Gmail address |
| `EMAIL_PASS` | Gmail app password |
| `FRONTEND_URL` | e.g. http://localhost:5173 |

### Get your credentials

- **PostgreSQL**: Free on [Supabase](https://supabase.com) or [Railway](https://railway.app)
- **Flutterwave**: [dashboard.flutterwave.com](https://dashboard.flutterwave.com) → Settings → API Keys
- **Cloudinary**: [cloudinary.com](https://cloudinary.com) → free tier
- **Gmail App Password**: Google Account → Security → App Passwords

---

## 💳 Flutterwave Test Cards

| Card | Number | Expiry | CVV | PIN |
|---|---|---|---|---|
| Mastercard | 5531 8866 5214 2950 | 09/32 | 564 | 3310 |
| Visa | 4187 4274 1556 4246 | 09/32 | 828 | — |
| Verve | 5061 4600 0000 0000 | 01/26 | 123 | — |

Test OTP: `12345`

---

## 🛣️ API Routes

### Auth
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
GET  /api/auth/me
```

### Services
```
GET    /api/services?category=Cuts
GET    /api/services/:id
POST   /api/services          (Admin)
PUT    /api/services/:id      (Admin)
DELETE /api/services/:id      (Admin)
```

### Products
```
GET    /api/products?search=&category=&brand=&minPrice=&maxPrice=&rating=&sort=
GET    /api/products/:id
POST   /api/products          (Admin)
PUT    /api/products/:id      (Admin)
DELETE /api/products/:id      (Admin)
```

### Bookings
```
POST /api/bookings
GET  /api/bookings/my
GET  /api/bookings/availability?stylistId=&date=&serviceId=
PUT  /api/bookings/:id/cancel
GET  /api/bookings             (Admin)
PUT  /api/bookings/:id/status  (Admin)
```

### Payments
```
POST /api/payments/initiate
POST /api/payments/webhook    (Flutterwave → raw body)
GET  /api/payments/:id
```

### Reviews
```
GET    /api/reviews?serviceId=&productId=&rating=&sort=
POST   /api/reviews
DELETE /api/reviews/:id
```

### Cart & Orders
```
GET    /api/cart
POST   /api/cart
PUT    /api/cart/:itemId
DELETE /api/cart/:itemId
POST   /api/orders
GET    /api/orders/my
```

### Stylists
```
GET /api/stylists
GET /api/stylists/:id/availability?date=&serviceId=
```

---

## 🎨 Frontend Pages

| Route | Page |
|---|---|
| `/` | Home (Hero, Services, Products, Reviews, Gallery, CTA) |
| `/booking` | 6-step booking wizard |
| `/shop` | Product shop + checkout |
| `/login` | Login |
| `/register` | Register |
| `/account` | Booking history + profile |

---

## 🚀 Deploy

**Backend**: Railway, Render, or Heroku  
**Frontend**: Vercel or Netlify  
**Database**: Supabase (free PostgreSQL)

Set `FRONTEND_URL` in backend `.env` to your production frontend domain.

---

## 🧑‍💻 Seed Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@nemishair.com | admin123456 |
| Customer | test@customer.com | customer123 |

---

© 2026 Nemi's Hair
