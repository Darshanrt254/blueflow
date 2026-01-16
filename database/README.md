# Database Setup Instructions

## Prerequisites
- PostgreSQL 15 installed and running on localhost
- Database credentials configured

## Setup Steps

### 1. Download Database Schema
Download the SQL file from:
```
https://bluestock.in/backoffice-tech/company_db
```

Save it to this directory as `company_db.sql`

### 2. Create Database
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE company_module;

# Exit psql
\q
```

### 3. Import Schema
```bash
# Import the SQL file
psql -U postgres -d company_module -f company_db.sql
```

### 4. Verify Tables
```bash
# Connect to the database
psql -U postgres -d company_module

# List tables
\dt

# View users table structure
\d users

# View company_profile table structure
\d company_profile

# Exit
\q
```

## Database Schema

### Tables:
1. **users** - Stores user authentication and personal details
2. **company_profile** - Stores company information linked to users via owner_id

### Connection Details:
- Host: localhost
- Port: 5432
- Database: company_module
- User: postgres (or your configured user)
- Password: (configure in backend .env file)

## Troubleshooting

If you encounter import errors:
1. Ensure PostgreSQL is running: `pg_ctl status`
2. Check credentials are correct 
3. Verify the SQL file is not corrupted
4. Check PostgreSQL logs for detailed error messages
