<div align="center">

# 🎉 FESTIFY.

### COLLEGE FEST REGISTRATION PLATFORM

**Compete. Perform. Win.**

A full-stack MERN application designed to simplify college fest event discovery, team registration, participant management and online payments.

<br/>

[🌐 Live Website](https://festify-college-fest.vercel.app/) • [📂 GitHub Repository](https://github.com/ShivamPal-7/festify-college-fest)

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 📌 About the Project

**Festify** is a college fest registration platform built using the MERN stack.

It provides students with a centralized platform to discover events, explore event details, register individually or in teams, and complete online payments.

Administrators can manage events, monitor registrations, view participants and track payment information through a dedicated dashboard.

## ✨ Features

### 👨‍🎓 Student Features

- Student registration and login.
- Browse all available college fest events.
- Search, filter and sort events.
- View event descriptions, dates, venues, fees and prizes.
- Individual and team registration.
- Solo, Duo and Squad participation.
- Student dashboard.
- Track registration and payment status.

### 🛠️ Admin Features

- Dedicated admin dashboard.
- Dashboard statistics.
- Create, update and delete events.
- Manage event participants.
- Search participant information.
- View team details and registrations.
- Monitor payment information.

## 📸 Project Screenshots

### 🏠 Homepage
![Festify Homepage](screenshots/homepage.png)

### 🎯 Events Listing
![Events Listing](screenshots/events.png)

### 📝 Event Details & Registration
![Event Details](screenshots/event-details.png)

### ⚙️ Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### 💳 Payment System

- Razorpay payment gateway integration.
- Create payment orders through the backend.
- Server-side payment verification.
- Payment status management.

## 🖥️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Payments | Razorpay |
| Animations | Framer Motion |
| API Communication | Axios |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

```text
                 STUDENT / ADMIN
                       |
                       ▼
              REACT FRONTEND
                 (Vercel)
                       |
                       ▼
                EXPRESS API
                  (Render)
                       |
             ┌─────────┴─────────┐
             ▼                   ▼
        MONGODB ATLAS         RAZORPAY
          Database          Payment Gateway
```

### Project Structure

```text
festify-college-fest/
│
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── api.js
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone Repository

```bash
git clone https://github.com/ShivamPal-7/festify-college-fest.git

cd festify-college-fest
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Keep all credentials secure.

Never upload:

- MongoDB connection strings.
- JWT secrets.
- Razorpay secret keys.
- `.env` files.

Use environment variables in your hosting provider for production deployment.

## 🚀 Deployment

Festify is deployed using:

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Payment Gateway | Razorpay |

### Live Application

🌐 https://festify-college-fest.vercel.app/

## 👨‍💻 Developer

**Shivam Pal**

Computer Science Student | MERN Stack Developer

GitHub: [@ShivamPal-7](https://github.com/ShivamPal-7)

Project: [Festify – College Fest Registration System](https://github.com/ShivamPal-7/festify-college-fest)

---

<div align="center">

### ⭐ If you like this project, consider giving it a star!

**Built with ❤️ using the MERN Stack**

</div>