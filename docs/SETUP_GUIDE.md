# Company Registration & Verification Module - Setup Guide

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js 20.x or higher** - [Download here](https://nodejs.org/)
- **PostgreSQL 15** - [Download here](https://www.postgresql.org/download/)
- **Firebase Account** - [Create here](https://firebase.google.com/)
- **Cloudinary Account** - [Create here](https://cloudinary.com/)

## Database Setup

### 1. Download Database Schema

Download the SQL file from:
```
https://bluestock.in/backoffice-tech/company_db
```

Save it to `e:\BlueStock\database\company_db.sql`

### 2. Create PostgreSQL Database

Open PowerShell and run:

```powershell
# Connect to PostgreSQL (you may need to provide password)
psql -U postgres

# Create database
CREATE DATABASE company_module;

# Exit psql
\q
```

### 3. Import Schema

The database file is a binary PostgreSQL dump, so use `pg_restore`:

```powershell
# Restore the database dump
pg_restore -U postgres -d company_module -v e:\BlueStock\database\company_db
```

**Note:** You'll be prompted for the postgres password. The `-v` flag shows verbose output.

### 4. Verify Tables

```powershell
# Connect to database
psql -U postgres -d company_module

# List tables (should show 'users' and 'company_profile')
\dt

# Exit
\q
```

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Follow the setup wizard

### 2. Enable Authentication

1. In your Firebase project, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password**
3. Enable **Phone** (for SMS OTP)

### 3. Get Firebase Credentials

#### For Backend (Admin SDK):

1. Go to **Project Settings** > **Service Accounts**
2. Click "Generate New Private Key"
3. Download the JSON file
4. Save it as `e:\BlueStock\backend\config\firebase-service-account.json`

#### For Frontend (Client SDK):

1. Go to **Project Settings** > **General**
2. Scroll to "Your apps" section
3. Click the web icon `</>`
4. Register your app
5. Copy the configuration object

## Cloudinary Setup

### 1. Create Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/) and sign up
2. Complete email verification

### 2. Get Cloudinary Credentials

1. Go to **Dashboard**
2. Find your:
   - Cloud Name
   - API Key
   - API Secret

### 3. Create Upload Preset

1. Go to **Settings** > **Upload**
2. Scroll to "Upload presets"
3. Click "Add upload preset"
4. Set:
   - Preset name: `company_uploads`
   - Signing mode: `Unsigned`
5. Save

## Backend Configuration

### 1. Navigate to Backend Directory

```powershell
cd e:\BlueStock\backend
```

### 2. Create .env File

Create `e:\BlueStock\backend\.env` with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_module
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD

# JWT Configuration
JWT_SECRET=bluestock_company_module_secret_key_2025_change_in_production
JWT_EXPIRES_IN=90d

# Server Configuration
PORT=5000
NODE_ENV=development

# Firebase Admin SDK
FIREBASE_SERVICE_ACCOUNT_PATH=./config/firebase-service-account.json

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_API_KEY=YOUR_API_KEY
CLOUDINARY_API_SECRET=YOUR_API_SECRET

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Replace the placeholders:**
- `YOUR_POSTGRES_PASSWORD` - Your PostgreSQL password
- `YOUR_CLOUD_NAME`, `YOUR_API_KEY`, `YOUR_API_SECRET` - Your Cloudinary credentials

### 3. Install Dependencies

```powershell
npm install
```

### 4. Start Backend Server

```powershell
npm run dev
```

The server will start on `http://localhost:5000`

## Frontend Configuration

### 1. Navigate to Frontend Directory

Open a **new PowerShell window**:

```powershell
cd e:\BlueStock\frontend
```

### 2. Create .env File

Create `e:\BlueStock\frontend\.env` with the following content:

```env
# Firebase Configuration (replace with your values)
VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
VITE_CLOUDINARY_UPLOAD_PRESET=company_uploads

# Backend API URL
VITE_API_BASE_URL=http://localhost:5000/api
```

**Replace the placeholders** with your Firebase credentials from the earlier step.

### 3. Start Frontend Development Server

```powershell
npm run dev
```

The application will open at `http://localhost:5173`

## Verify Installation

### 1. Check Backend

- Open browser to `http://localhost:5000/health`
- You should see: `{"success":true,"message":"Server is running",...}`

### 2. Test Frontend

- Open `http://localhost:5173`
- You should see the login page

### 3. Test Complete Flow

1. **Register a new user:**
   - Click "Register here"
   - Fill in the registration form
   - Submit

2. **Login:**
   - Use your registered email and password
   - You should be redirected to the dashboard

3. **Register Company:**
   - Complete the multi-step company registration form
   - Submit

4. **View Profile:**
   - Your company details should display on the dashboard
   - Click "Settings" to edit

## Troubleshooting

### Backend Issues

**Database Connection Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
- Ensure PostgreSQL is running: `pg_ctl status`
- Check credentials in `.env` file

**Firebase Error:**
```
Firebase initialization error
```
- Verify `firebase-service-account.json` exists
- Check file path in `.env`

### Frontend Issues

**Cannot connect to backend:**
```
Network error
```
- Ensure backend server is running on port 5000
- Check CORS settings in backend

**Firebase not configured:**
- Verify all Firebase env variables are set
- Ensure no typos in credentials

## Next Steps

1. **Test all features:**
   - User registration and login
   - Company profile creation
   - Profile editing
   - Image uploads (when implemented)

2. **Review API Documentation:**
   - See `docs/API_DOCUMENTATION.md`

3. **Prepare for Demo:**
   - Test with sample data
   - Prepare Postman collection
   - Review all features

## Support

For critical issues, contact via WhatsApp: **9209550273**

**Note:** Keep all credentials confidential and never commit `.env` files to version control.
