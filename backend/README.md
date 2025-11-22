# AI-Margdarshi Backend API

## Setup Instructions

### 1. Install MongoDB
Make sure MongoDB is installed and running on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Update the `.env` file with your configuration:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: Change to a secure random string
- `PORT`: Server port (default: 5000)

### 4. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `POST /api/auth/forgot-password` - Request password reset
- `PUT /api/auth/reset-password/:token` - Reset password

### User
- `PUT /api/user/profile` - Update user profile (Protected)
- `PUT /api/user/interests` - Update user interests (Protected)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/recommended` - Get recommended courses (Protected)

### Colleges
- `GET /api/colleges` - Get all colleges
- `GET /api/colleges/nearby` - Get nearby colleges (Protected)

### Scholarships
- `GET /api/scholarships` - Get all scholarships
- `GET /api/scholarships/active` - Get active scholarships (Protected)

## Database Models

### User
- fullName, email, phone, password
- currentClass (Class 10, Class 12, Pass-out)
- interests (array)
- profilePicture
- timestamps

### Course
- title, description, duration, level
- category, icon, color
- isActive

### College
- name, type (Government/Private)
- location (city, state, address, coordinates)
- courses, rating, website, contact

### Scholarship
- title, description, amount
- eligibility, deadline, provider
- applicationLink, category
- isActive

## Security Features
- Password hashing with bcrypt
- JWT authentication
- Protected routes with middleware
- Input validation with express-validator
- CORS enabled

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing
