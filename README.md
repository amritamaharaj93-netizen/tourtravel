# Wanderly — Travel & Tour Booking Platform

> **Discover the World. Create Memories.**

A modern full-stack Travel & Tour Booking web application built with **React (Vite)**, **Bootstrap 5**, **Tailwind CSS**, **Node.js**, **Express.js**, and **MySQL**.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Axios, Bootstrap 5, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js, MySQL (`mysql2`), JWT Authentication, `bcryptjs`, Express Validator

---

## Key Features

- Responsive luxury travel landing page with destination search and curated tour filtering
- Destination & tour package detail pages with itineraries, inclusions, and traveler reviews
- JWT-authenticated traveler registration, login, profile management, and booking history
- Multi-traveler booking flow with unique booking reference generation and cancellation support
- Role-protected Admin Dashboard for managing destinations, tour packages, bookings, users, and inquiries

---

## Running Locally

1. Configure your environment variables in `backend/.env` and `frontend/.env`.
2. Install dependencies and start the backend:
   ```bash
   cd backend
   npm install
   npm run db:seed
   npm run dev
   ```
3. Install dependencies and start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
