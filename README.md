# Wanderly — Premium Travel & Tour Booking Platform

> **Tagline:** *Discover the World. Create Memories.*

A production-style full-stack Travel & Tour Booking web application built with **React (Vite)**, **Bootstrap 5**, **Tailwind CSS**, **Node.js**, **Express.js (MVC Architecture)**, and **MySQL (`wanderly_db`)**.

---

## Project Architecture (MVC Pattern)

```text
tourtravel/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js                     # Express app, security middleware, CORS, error handling
│       ├── server.js                  # Server bootstrap & MySQL connection test
│       ├── config/
│       │   ├── db.js                  # mysql2/promise connection pool & query helper
│       │   └── env.js                 # Centralized environment configuration
│       ├── controllers/               # MVC Controllers (business & HTTP orchestration)
│       │   ├── adminController.js
│       │   ├── authController.js
│       │   ├── blogController.js
│       │   ├── bookingController.js
│       │   ├── contactController.js
│       │   ├── destinationController.js
│       │   ├── newsletterController.js
│       │   ├── reviewController.js
│       │   └── tourController.js
│       ├── database/
│       │   ├── schema.sql             # Relational MySQL schema (wanderly_db)
│       │   ├── init.js                # Executes schema.sql programmatically
│       │   └── seed.js                # Idempotent realistic seed data & bcrypt hashes
│       ├── middleware/
│       │   ├── authMiddleware.js      # JWT protect & role-based authorize('admin')
│       │   ├── errorMiddleware.js     # Central 404 & MySQL/API error handler
│       │   └── validateMiddleware.js  # Express Validator result processor
│       ├── models/                    # MVC Models (parameterized SQL queries)
│       │   ├── blogModel.js
│       │   ├── bookingModel.js
│       │   ├── contactModel.js
│       │   ├── destinationModel.js
│       │   ├── newsletterModel.js
│       │   ├── reviewModel.js
│       │   ├── tourModel.js
│       │   └── userModel.js
│       ├── routes/                    # Modular REST API route definitions
│       │   ├── adminRoutes.js
│       │   ├── authRoutes.js
│       │   ├── bookingRoutes.js
│       │   ├── destinationRoutes.js
│       │   ├── index.js
│       │   ├── publicRoutes.js
│       │   ├── reviewRoutes.js
│       │   └── tourRoutes.js
│       ├── utils/
│       │   ├── AppError.js
│       │   ├── asyncHandler.js
│       │   ├── helpers.js             # Booking reference generator, slugify, JSON parser
│       │   └── jwt.js
│       └── validators/                # Express Validator input schemas
│           ├── authValidator.js
│           ├── bookingValidator.js
│           ├── destinationValidator.js
│           ├── engagementValidator.js
│           └── tourValidator.js
└── frontend/
    ├── .env.example
    ├── index.html                     # Google Fonts (Playfair Display & Poppins)
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js             # preflight: false for seamless Bootstrap 5 coexistence
    ├── vite.config.js                 # /api proxy to http://localhost:5000
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/
        │   ├── common/                # Navbar, Footer, Loader, ToastContainer, RouteGuards, RatingStars
        │   ├── destinations/          # DestinationCard
        │   ├── home/                  # Hero, ValueSections, EngagementSections
        │   └── tours/                 # TourCard
        ├── context/                   # AuthContext, ToastContext
        ├── hooks/                     # useDebounce, useDocumentTitle
        ├── layouts/                   # MainLayout, DashboardLayout, AdminLayout
        ├── pages/                     # 16 Public/User pages + 6 Admin CRUD pages
        ├── routes/                    # AppRoutes
        ├── services/                  # Axios client & domain API services
        └── styles/                    # tokens.css & global.css
```

---

## Local Setup & Running Instructions

### 1. Start MySQL (XAMPP / MySQL Server)
Ensure MySQL is running on `127.0.0.1:3306` (default XAMPP credentials: `root` with empty password, or update `backend/.env`).

### 2. Configure & Initialize Backend
```bash
cd backend
cp .env.example .env    # Edit DB_USER / DB_PASSWORD / JWT_SECRET if needed
npm install
npm run db:seed         # Creates wanderly_db, all tables, and realistic seed data
npm run dev             # Starts Express API at http://localhost:5000
```

> **Alternative SQL Import:** You can also import `backend/src/database/schema.sql` directly via phpMyAdmin or MySQL Workbench, then run `npm run db:seed` to populate bcrypt-hashed users and sample travel data.

### 3. Configure & Run Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev             # Starts Vite React app at http://localhost:5173
```

---

## Demo Accounts (Seeded)

| Role     | Email                  | Password     |
| -------- | ---------------------- | ------------ |
| Admin    | `admin@wanderly.com`   | `Admin@1234` |
| Traveler | `traveler@wanderly.com`| `Travel@1234`|

---

## Key REST API Endpoints

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile`, `PUT /api/auth/password`
- **Destinations:** `GET /api/destinations`, `GET /api/destinations/:idOrSlug`, `POST /api/destinations` (Admin), `PUT /api/destinations/:id` (Admin), `DELETE /api/destinations/:id` (Admin)
- **Tours:** `GET /api/tours`, `GET /api/tours/:idOrSlug`, `POST /api/tours` (Admin), `PUT /api/tours/:id` (Admin), `DELETE /api/tours/:id` (Admin)
- **Bookings:** `POST /api/bookings` (Auth), `GET /api/bookings/my` (Auth), `GET /api/bookings/:id` (Auth), `PATCH /api/bookings/:id/cancel` (Auth)
- **Reviews, Blog, Contact & Newsletter:** `GET /api/reviews/featured`, `POST /api/reviews` (Auth), `GET /api/blogs`, `GET /api/blogs/:idOrSlug`, `POST /api/contact`, `POST /api/newsletter/subscribe`
- **Admin Console:** `GET /api/admin/overview`, `GET /api/admin/users`, `PATCH /api/admin/users/:id`, `GET /api/admin/bookings`, `PATCH /api/admin/bookings/:id/status`, `GET /api/admin/inquiries`, `PATCH /api/admin/inquiries/:id`
