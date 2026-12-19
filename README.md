# College Fest Registration System

A MERN app: React (Vite + Tailwind) on the front end, Express and MongoDB on the back end.

## Run it locally

1. Server: `cd server`, copy `.env.example` to `.env`, set `MONGO_URI`, then run `npm install`, `npm run seed` and `npm run dev`.
2. Client: `cd client`, run `npm install` and `npm run dev`, then open http://localhost:5173.

Seeded admin: admin@college.test / admin123 (change it before deploying).

## Notes

- Payments are a demo. "Pay" marks a registration as paid without charging anyone. Replace it with a real gateway (such as Razorpay) and verify payments on the server before going live.
- Event images are URLs for now (see seed.js).
- The admin screen isn't built yet. Admins can add events with POST /api/events using an admin token.
