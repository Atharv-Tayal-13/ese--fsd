# AI-Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that analyzes employee performance data and provides AI-powered recommendations for HR/Admin users.

---

## 📁 Project Structure

```
employee-analytics/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js       # Signup / Login / Profile
│   │   ├── employeeController.js   # CRUD for employees
│   │   └── aiController.js         # AI recommendation logic
│   ├── middleware/
│   │   ├── authMiddleware.js       # JWT protect middleware
│   │   ├── errorHandler.js         # Global error handler
│   │   └── validationMiddleware.js # express-validator rules
│   ├── models/
│   │   ├── User.js                 # User schema (bcrypt hashed password)
│   │   └── Employee.js             # Employee schema
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth
│   │   ├── employeeRoutes.js       # /api/employees
│   │   └── aiRoutes.js             # /api/ai
│   ├── .env.example
│   ├── package.json
│   └── server.js                   # Express entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js           # Navigation bar
│   │   │   ├── PrivateRoute.js     # Auth guard
│   │   │   ├── EmployeeCard.js     # Card UI for employee
│   │   │   ├── EmployeeForm.js     # Reusable add/edit form
│   │   │   └── SearchFilter.js     # Search & filter section
│   │   ├── context/
│   │   │   └── AuthContext.js      # JWT auth context
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── SignupPage.js
│   │   │   ├── DashboardPage.js    # Analytics & rankings
│   │   │   ├── EmployeeListPage.js # Grid/table view + search
│   │   │   ├── AddEmployeePage.js
│   │   │   ├── EditEmployeePage.js
│   │   │   ├── EmployeeDetailPage.js
│   │   │   └── AIRecommendationsPage.js
│   │   ├── services/
│   │   │   └── api.js              # Axios instance + all API calls
│   │   ├── App.js                  # Routes
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json                    # Root scripts (concurrently)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- OpenRouter API key (https://openrouter.ai) — or any OpenAI-compatible API

---

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd employee-analytics
```

---

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/employee_analytics
JWT_SECRET=your_super_secret_jwt_key
OPENROUTER_API_KEY=sk-or-...
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
AI_MODEL=openai/gpt-3.5-turbo
```

Install dependencies and start:

```bash
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Install dependencies and start:

```bash
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

### 4. Run Both Together (from root)

```bash
npm install
npm run install-all
npm run dev
```

---

## 📡 API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Register new user | ❌ |
| POST | `/api/auth/login` | Login and get JWT | ❌ |
| GET | `/api/auth/profile` | Get current user | ✅ |

### Employees

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/employees` | Add employee | ✅ |
| GET | `/api/employees` | Get all employees | ✅ |
| GET | `/api/employees/search?department=Dev` | Search/filter | ✅ |
| GET | `/api/employees/:id` | Get by ID | ✅ |
| PUT | `/api/employees/:id` | Update employee | ✅ |
| DELETE | `/api/employees/:id` | Delete employee | ✅ |

### AI

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/ai/recommend` | Get AI recommendations | ✅ |

**AI Request Body** (optional — omit `employeeIds` to analyze all):
```json
{
  "employeeIds": ["id1", "id2"]
}
```

---

## 🔐 Authentication

- JWT-based authentication via `Authorization: Bearer <token>` header
- Passwords hashed with **bcrypt** (salt rounds: 10)
- All employee and AI routes are protected

---

## 🧪 Sample Request Bodies

### Add Employee
```json
{
  "name": "Aman Verma",
  "email": "aman@gmail.com",
  "department": "Development",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 85,
  "experience": 3
}
```

### Login
```json
{
  "email": "admin@company.com",
  "password": "password123"
}
```

---

## ☁️ Deployment on Render

### Backend
1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add all environment variables from `.env.example`

### Frontend
1. Create a new **Static Site** on Render
2. Set root directory to `frontend`
3. Build command: `npm install && npm run build`
4. Publish directory: `build`
5. Add `REACT_APP_API_URL` pointing to your backend Render URL

### MongoDB
- Use **MongoDB Atlas** free tier
- Whitelist `0.0.0.0/0` in Network Access for Render compatibility

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | express-validator |
| AI | OpenRouter API (OpenAI-compatible) |
| Deployment | Render |

---

## 📝 Submission Checklist

- [ ] Code uploaded to GitHub with clean commit history
- [ ] `.env` files NOT committed (only `.env.example`)
- [ ] Postman screenshots for all endpoints
- [ ] MongoDB screenshot showing stored documents
- [ ] Render deployment screenshots
- [ ] Live frontend URL
- [ ] Backend API URL
- [ ] PDF report submitted on Moodle
