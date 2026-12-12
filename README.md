# Student Management System

A full-stack MERN application designed to manage student records, attendance, and role-based access for an educational institution.

## Features

### Admin
- Secure Admin Login
- Dashboard with dynamic student and attendance statistics
- Add, View, Edit and Delete student records
- Generate temporary passwords for new students
- Mark and view student attendance
- Admin Profile and Settings
- Role-based access control

### Student
- Secure Student Login
- View personal profile and academic details
- View personal attendance records
- Search attendance records
- View attendance statistics
- Mandatory password change on first login

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Lucide React
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
StudentManagementSystem/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env
    ├── server.js
    ├── seedAdmin.js
    └── package.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd StudentManagementSystem
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Create the Admin account:

```bash
node seedAdmin.js
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Authentication and Security

- JWT-based authentication
- Password hashing using bcryptjs
- Protected API routes
- Admin and Student role authorization
- Students can access only their own records
- Mandatory password change for newly created student accounts

## Project Purpose

This project was developed to understand and implement full-stack web development concepts using the MERN stack, including REST APIs, database management, authentication, authorization, and frontend-backend integration.

## Developer

Developed as a BSc Computer Science project.
