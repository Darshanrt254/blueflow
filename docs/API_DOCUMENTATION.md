# API Documentation - Company Registration & Verification Module

## Base URL

```
http://localhost:5000/api
```

## Authentication

Protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Token validity: **90 days**

---

## Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user account

**Access:** Public

**Request Body:**

```json
{
  "email": "company@example.com",
  "password": "Password123!",
  "full_name": "John Doe",
  "gender": "m",
  "mobile_no": "+919876543210",
  "signup_type": "e"
}
```

**Field Validations:**
- `email`: Valid email format, unique
- `password`: Min 8 chars, must contain uppercase, lowercase, and number
- `full_name`: 2-255 chars, letters and spaces only
- `gender`: `m` (male), `f` (female), or `o` (other)
- `mobile_no`: Valid phone number with country code
- `signup_type`: `e` (email), `g` (google), `f` (facebook)

**Success Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully. Please verify your email and mobile number.",
  "data": {
    "user_id": 1,
    "email": "company@example.com",
    "full_name": "John Doe",
    "mobile_no": "+919876543210",
    "is_email_verified": false,
    "is_mobile_verified": false
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive JWT token

**Access:** Public

**Request Body:**

```json
{
  "email": "company@example.com",
  "password": "Password123!"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "gender": "m",
      "mobile_no": "+919876543210",
      "is_email_verified": true,
      "is_mobile_verified": true
    }
  }
}
```

**Error Response (401):**

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Verify Email

**Endpoint:** `GET /api/auth/verify-email?userId=1`

**Description:** Verify user's email address

**Access:** Public

**Query Parameters:**
- `userId`: User ID to verify

**Success Response (200):**

```json
{
  "success": true,
  "message": "Email verified successfully",
  "data": {
    "user_id": 1,
    "email": "company@example.com",
    "is_email_verified": true
  }
}
```

---

### 4. Verify Mobile OTP

**Endpoint:** `POST /api/auth/verify-mobile`

**Description:** Verify mobile number with OTP

**Access:** Public

**Request Body:**

```json
{
  "userId": 1,
  "otp": "123456"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Mobile number verified successfully",
  "data": {
    "user_id": 1,
    "is_mobile_verified": true
  }
}
```

---

### 5. Get Current User

**Endpoint:** `GET /api/auth/me`

**Description:** Get authenticated user's profile

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "gender": "m",
      "mobile_no": "+919876543210",
      "is_email_verified": true,
      "is_mobile_verified": true,
      "created_at": "2025-01-12T10:30:00.000Z",
      "updated_at": "2025-01-12T10:30:00.000Z"
    }
  }
}
```

---

## Company Profile Endpoints

### 6. Register Company

**Endpoint:** `POST /api/company/register`

**Description:** Create a company profile for authenticated user

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**

```json
{
  "company_name": "Tech Innovations Ltd",
  "address": "123 Business Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "country": "India",
  "postal_code": "400001",
  "website": "https://techinnovations.com",
  "industry": "Information Technology",
  "founded_date": "2020-01-15",
  "description": "Leading tech company specializing in software solutions",
  "logo_url": "https://res.cloudinary.com/...",
  "banner_url": "https://res.cloudinary.com/...",
  "social_links": {
    "linkedin": "https://linkedin.com/company/techinnovations",
    "twitter": "https://twitter.com/techinnovations"
  }
}
```

**Required Fields:**
- `company_name`, `address`, `city`, `state`, `country`, `postal_code`, `industry`

**Optional Fields:**
- `website`, `logo_url`, `banner_url`, `founded_date`, `description`, `social_links`

**Success Response (201):**

```json
{
  "success": true,
  "message": "Company profile created successfully",
  "data": {
    "company": {
      "id": 1,
      "owner_id": 1,
      "company_name": "Tech Innovations Ltd",
      "address": "123 Business Street",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "postal_code": "400001",
      "website": "https://techinnovations.com",
      "logo_url": "https://res.cloudinary.com/...",
      "banner_url": "https://res.cloudinary.com/...",
      "industry": "Information Technology",
      "founded_date": "2020-01-15",
      "description": "Leading tech company...",
      "social_links": {...},
      "created_at": "2025-01-12T11:00:00.000Z",
      "updated_at": "2025-01-12T11:00:00.000Z"
    }
  }
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Company profile already exists for this user"
}
```

---

### 7. Get Company Profile

**Endpoint:** `GET /api/company/profile`

**Description:** Get company profile for authenticated user

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "company": {
      "id": 1,
      "owner_id": 1,
      "company_name": "Tech Innovations Ltd",
      ...
    }
  }
}
```

**Error Response (404):**

```json
{
  "success": false,
  "message": "Company profile not found"
}
```

---

### 8. Update Company Profile

**Endpoint:** `PUT /api/company/profile`

**Description:** Update company profile details

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:** (All fields optional)

```json
{
  "company_name": "Updated Company Name",
  "website": "https://newwebsite.com",
  "description": "Updated description"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Company profile updated successfully",
  "data": {
    "company": {
      "id": 1,
      "company_name": "Updated Company Name",
      ...
    }
  }
}
```

---

### 9. Upload Company Logo

**Endpoint:** `POST /api/company/upload-logo`

**Description:** Upload company logo image

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:** (FormData)
- `image`: Image file (JPEG, PNG, GIF, WebP, max 5MB)

**Success Response (200):**

```json
{
  "success": true,
  "message": "Logo uploaded successfully",
  "data": {
    "logo_url": "https://res.cloudinary.com/...",
    "company": {...}
  }
}
```

---

### 10. Upload Company Banner

**Endpoint:** `POST /api/company/upload-banner`

**Description:** Upload company banner image

**Access:** Private (requires JWT)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:** (FormData)
- `image`: Image file (JPEG, PNG, GIF, WebP, max 5MB)

**Success Response (200):**

```json
{
  "success": true,
  "message": "Banner uploaded successfully",
  "data": {
    "banner_url": "https://res.cloudinary.com/...",
    "company": {...}
  }
}
```

---

## Error Codes

| Status Code | Description |
|------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (invalid/missing token) |
| 404 | Not Found |
| 429 | Too Many Requests (rate limit exceeded) |
| 500 | Internal Server Error |

## Rate Limiting

- **Authentication endpoints:** 100 requests per 15 minutes per IP
- **Login endpoint:** 5 attempts per 15 minutes per IP

## Notes

- All timestamps are in ISO 8601 format (UTC)
- All requests return JSON responses
- Images are stored in Cloudinary and URLs are returned
- JWT tokens are valid for 90 days
- Phone numbers must include country code (e.g., +919876543210)
