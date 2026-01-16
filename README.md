# Company Registration & Verification Module

A full-stack web application for company registration, authentication, and profile management built with ReactJS 19, Node.js, PostgreSQL, Firebase, and Cloudinary.

## 🚀 Features

- **User Authentication**: Email/password and SMS OTP verification via Firebase
- **JWT Session Management**: 90-day token validity with secure storage
- **Multi-step Company Registration**: Comprehensive company profile creation with stepper
- **Profile Management**: Edit user and company details
- **Image Upload**: Company logo and banner storage via Cloudinary (requires configuration)
- **Secure API**: Input validation, sanitization, rate limiting, and protected endpoints
- **Responsive UI**: Mobile-friendly Material-UI design
- **State Management**: Redux Toolkit with React Query for data fetching

## 📊 Current Status

✅ **Backend:** Fully implemented (100%)  
✅ **Frontend:** Core features complete (90%)  
⚠️ **Configuration Needed:** Firebase & Cloudinary credentials  
📝 **Documentation:** Complete (API docs, setup guide, walkthrough)  

**Overall Completion:** ~85%

## 🏃 Quick Start

### 1. Prerequisites Check
- ✅ Node.js 20.x installed
- ✅ PostgreSQL 15 installed and running
- ⚠️ Firebase project created ([Get started](https://console.firebase.google.com/))
- ⚠️ Cloudinary account created ([Sign up](https://cloudinary.com/))

### 2. Database Setup
```powershell
# Download SQL file from: https://bluestock.in/backoffice-tech/company_db
# Then import:
psql -U postgres
CREATE DATABASE company_module;
\q
psql -U postgres -d company_module -f path\to\company_db.sql
```

### 3. Backend Setup
```powershell
cd backend
# Copy .env.example to .env and fill in your credentials
npm run dev
# Server will run on http://localhost:5000
```

### 4. Frontend Setup
```powershell
cd frontend  
# Copy .env.example to .env and fill in Firebase/Cloudinary credentials
npm run dev
# App will run on http://localhost:5173
```

### 5. Access Application
- 🌐 **Frontend:** http://localhost:5173
- 🔌 **Backend API:** http://localhost:5000/api
- 🏥 **Health Check:** http://localhost:5000/health

**📖 For detailed setup instructions, see [docs/SETUP_GUIDE.md](file:///e:/BlueStock/docs/SETUP_GUIDE.md)**

## 📁 Project Structure

```
BlueStock/
├── frontend/          # ReactJS 19 + Vite application
├── backend/           # Node.js + Express API server
├── database/          # PostgreSQL setup and scripts
└── docs/              # API and technical documentation
```

## 🛠️ Tech Stack

### Frontend
- ReactJS 19
- Vite
- Redux Toolkit
- React Query
- Material-UI
- Firebase (Client SDK)
- Cloudinary
- React Hook Form
- React Router DOM

### Backend
- Node.js 20.x
- Express
- PostgreSQL 15
- Firebase Admin SDK
- Cloudinary
- JWT
- Bcrypt
- Express Validator

## 📋 Prerequisites

- Node.js 20.x or higher
- PostgreSQL 15
- Firebase account with project setup
- Cloudinary account

## ⚙️ Installation

### 1. Clone and Setup

```bash
cd BlueStock
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure:
- PostgreSQL credentials
- Firebase Admin SDK credentials
- Cloudinary credentials
- JWT secret

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Copy `.env.example` to `.env` and configure:
- Firebase client SDK credentials
- Cloudinary configuration

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 4. Database Setup

Follow instructions in `database/README.md`:
1. Download SQL file from provided URL
2. Create PostgreSQL database
3. Import schema

## 🚦 Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Application runs on http://localhost:5173

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
npm run test:coverage
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

## 📚 Documentation

- **API Documentation**: See `docs/API_DOCUMENTATION.md`
- **Technical Documentation**: See `docs/TECHNICAL_DOCUMENTATION.md`
- **Setup Guide**: See `docs/SETUP_GUIDE.md`

## 🔐 Security Features

- Password hashing with bcrypt
- JWT authentication for protected routes
- Input validation and sanitization
- Secure HTTP headers with Helmet
- CORS configuration
- Rate limiting on authentication endpoints

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify-email` - Email verification
- `POST /api/auth/verify-mobile` - Mobile OTP verification

### Company Profile (Protected)
- `POST /api/company/register` - Create company profile
- `GET /api/company/profile` - Get company profile
- `PUT /api/company/profile` - Update company profile
- `POST /api/company/upload-logo` - Upload company logo
- `POST /api/company/upload-banner` - Upload company banner

## 📄 License

This project is confidential and part of Bluestock Fintech internship assignment. Not for public distribution.

## 👤 Author

Internship Assignment - Bluestock Fintech

---

**Important**: This is an internship assignment. All code and documentation are confidential per NDA agreement.
