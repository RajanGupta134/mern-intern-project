# MERN Intern Assignment – Auth + Role-based Dashboard

Mini MERN project for the “MERN Stack Intern Assignment” with authentication, role-based access (Admin / Student), and dashboards for student CRUD and self-profile management.[file:1]

---

## Tech Stack

- **Frontend**: React, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Auth**: Email + password, JWT tokens, role-based protection (admin / student)[file:1]

---


---

## Backend Setup

### 1. Install dependencies

cd backend
npm install


### 2. Environment variables (`backend/.env`)



- `MONGO_URI`: change if using another DB or cloud MongoDB.
- `JWT_SECRET`: use a strong random string.

### 3. Run backend
cd backend
npm run dev 


Backend runs on: `http://localhost:5000`.

## Backend Routes

### Auth

- `POST /api/auth/signup`  
  Body: `{ name, email, password, role: "admin" | "student" }`  
  Returns: `{ user, token }`

- `POST /api/auth/login`  
  Body: `{ email, password }`  
  Returns: `{ user, token }`

### Students (protected, JWT in `Authorization: Bearer <token>`)

- **Admin only**
  - `GET /api/students` – get all students
  - `POST /api/students` – create student
  - `PUT /api/students/:id` – update student
  - `DELETE /api/students/:id` – delete student

- **Student only**
  - `GET /api/students/me/profile` – get own profile
  - `PUT /api/students/me/profile` – update own profile




