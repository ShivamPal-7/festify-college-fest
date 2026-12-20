# 🎉 Festify – College Fest Registration System

A full-stack College Fest Registration System built using the MERN stack. Festify provides a platform for students to explore college events, register individually or as teams, manage their registrations, and complete online payments.

The platform also provides an admin dashboard for managing events, participants, and registrations.

## ✨ Features

### 👨‍🎓 Student Features
- Student registration and login.
- Browse and explore college fest events.
- Search, filter, and sort events.
- View detailed event information.
- Register for individual and team events.
- Student dashboard with registration details.
- Track registration and payment status.
- Online payment integration using Razorpay.

### 🛠️ Admin Features
- Dedicated admin dashboard.
- Dashboard overview and statistics.
- Create and manage fest events.
- Manage participants and registrations.
- View payment information.

### 💳 Payment Integration
- Razorpay payment gateway integration.
- Server-side payment verification.
- Payment status management.

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Payments | Razorpay |
| Animations | Framer Motion |
| API Communication | Axios |
| Development Tools | VS Code, Git, GitHub |

## 📁 Project Structure

```text
college-fest/
│
├── client/
│   ├── public/
│   │   └── images/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       └── api.js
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

Make sure you have installed:

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ShivamPal-7/festify-college-fest.git
```

```bash
cd festify-college-fest
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Replace the placeholder values with your actual credentials.

Run the database seed script if you want to populate the initial event and admin data:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

`http://localhost:5173`

## 🔐 Environment Variables

Never upload `.env` files, database credentials, JWT secrets, or Razorpay secret keys to GitHub.

Use your own credentials when setting up the project.

For production deployment, configure the environment variables through your hosting provider's dashboard.

## 💳 Razorpay Configuration

Festify uses Razorpay for online payments.

To configure payments:

1. Create a Razorpay account.
2. Obtain your API keys from the Razorpay dashboard.
3. Add the keys to the backend environment variables.
4. Configure the frontend with the appropriate public API key if required.

Use Razorpay test mode while developing and testing.

Never expose your Razorpay secret key in frontend code.

## 🚀 Deployment

The project is prepared for deployment using:

- Backend: Render
- Frontend: Vercel
- Database: MongoDB Atlas

Production environment variables and frontend API configuration must be updated before deployment.

## 👨‍💻 Developer

**Shivam Pal**

Computer Science Student | MERN Stack Developer

GitHub: [ShivamPal-7](https://github.com/ShivamPal-7)

Project Repository: [Festify – College Fest Registration System](https://github.com/ShivamPal-7/festify-college-fest)

---

⭐ If you find this project interesting, consider giving the repository a star!