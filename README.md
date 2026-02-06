# Food Ordering System

A production-ready food ordering system built with modern web technologies.

## Tech Stack

**Frontend:**
- React 18 + TypeScript (Vite)
- React Router (Navigation)
- TanStack Query (Server State)
- React Hook Form + Zod (Validation)
- Tailwind CSS (Styling)
- Axios (API Client)

**Backend:**
- Node.js + Express
- TypeScript
- Prisma ORM (SQLite)
- Zod (Validation)

## Features

- **Product Selection:** View products, add to cart, adjust quantities.
- **Order Placement:** 2-step wizard, validation, optimistic updates.
- **Admin Dashboard:** View all orders, sortable tables, order details.
- **Security:** Input validation, Admin Authentication (Header-based).

## Setup Instructions

### Prerequisites
- Node.js (v20+)
- npm

### 1. Backend Setup

```bash
cd backend
npm install
npx prisma migrate dev --name init
npx ts-node scripts/seed.ts  # Seed the database
npm run dev
```
The server will start on `http://localhost:3000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
The application will start on `http://localhost:5173`.

## Environment Variables

### Backend (`backend/.env`)
```env
DATABASE_URL="file:./dev.db"
PORT=3000
ADMIN_TOKEN="admin-secret-123"
```

### Frontend (`frontend/.env`)
```env
VITE_ADMIN_TOKEN="admin-secret-123"
```

## Architecture

- **Clean Architecture:** Separation of concerns (Controllers -> Services -> Repositories).
- **SOLID Principles:** Applied throughout the backend logic.
- **DTOs:** Typed interfaces for request/response data.
- **Error Handling:** Centralized middleware with Zod validation support.
