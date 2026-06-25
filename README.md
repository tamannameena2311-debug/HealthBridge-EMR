# HealthBridge EMR

HealthBridge EMR is a comprehensive Electronic Medical Records (EMR) and clinic management platform built with the MERN stack (MongoDB, Express, React, Node.js). It provides a seamless experience for patients to book appointments and view records, doctors to manage consultations and prescriptions, and admins to oversee the entire clinic operations.

## Features

- **Role-Based Access Control**: Separate dashboards for Patient, Doctor, and Admin.
- **Patient Management**: Patients can register, book appointments, and upload lab reports.
- **Doctor Consultation**: Doctors can view assigned appointments and write digital prescriptions.
- **Medical Records**: Centralized digital storage of patient's medical history and prescriptions.
- **Admin Dashboard**: Analytics and complete management of doctors, patients, and appointments.
- **Security**: JWT-based authentication and password hashing using bcrypt.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, React Query, Recharts.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB & Mongoose.
- **Authentication**: JSON Web Tokens (JWT).
- **File Upload**: Multer (for lab reports).

## Folder Structure

```
HealthBridge-EMR/
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── controllers/  # API Controllers for different roles
│   │   ├── middleware/   # JWT Auth & Upload Middlewares
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # Express route definitions
│   │   └── utils/        # Seeders and Helpers
│   ├── server.js         # Entry point
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios instance and endpoints
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # React Auth Context
│   │   ├── pages/        # Role-based React pages
│   │   └── main.jsx      # Vite entry point
│   └── tailwind.config.js
└── README.md
```

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tamanna2311/HealthBridge-EMR.git
   cd HealthBridge-EMR
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=30d
   ```
   Seed the database:
   ```bash
   node src/utils/seeder.js
   ```
   Start the backend server:
   ```bash
   npm run dev
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Access the Application:**
   Open `http://localhost:5173` in your browser.

## Demo Login Credentials

You can use the following credentials to explore the different dashboards:

- **Admin Account**:
  - Email: `admin@healthbridge.com`
  - Password: `Admin@123`
- **Doctor Account**:
  - Email: `cardio@healthbridge.com`
  - Password: `Doctor@123`
- **Patient Account**:
  - Email: `patient1@test.com`
  - Password: `Patient@123`

## API Endpoints Summary

- `POST /api/auth/login` - Authenticate User
- `POST /api/auth/register` - Register new Patient
- `GET /api/admin/dashboard` - Admin stats
- `GET /api/doctor/appointments` - Doctor's consultations
- `POST /api/patient/appointments` - Book appointment
- `POST /api/doctor/prescriptions` - Create prescription

## Future Improvements

- Video consultation integration via WebRTC or Zoom API.
- Payment gateway integration (Stripe/Razorpay) for consultation fees.
- SMS and Email notifications for appointment reminders.
- Cloud storage for lab reports (AWS S3) instead of local storage.
- FHIR-compatible healthcare data APIs.
- Export prescriptions as PDF.
