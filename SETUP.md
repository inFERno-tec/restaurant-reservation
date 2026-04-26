# Restaurant Table Reservation System - Setup Instructions

## Prerequisites
- Java 17 or higher
- Node.js 14 or higher
- Maven (for backend)

## Project Structure
```
restaurant-reservation/
├── backend/          # Spring Boot application
│   └── src/
└── frontend/         # React application
    └── src/
```

## Backend Setup (Spring Boot)

### 1. Navigate to backend directory
```bash
cd restaurant-reservation/backend
```

### 2. Build and run the application
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Default Tables
The system automatically creates 6 default tables:
- T1: 2 people
- T2: 4 people
- T3: 4 people
- T4: 6 people
- T5: 8 people
- T6: 10 people

### 4. H2 Console (Optional)
Access H2 database console at: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:restaurantdb`
- Username: `sa`
- Password: (empty)

## Frontend Setup (React)

### 1. Navigate to frontend directory
```bash
cd restaurant-reservation/frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

The frontend will start on `http://localhost:3000`

## How to Use

### 1. Register a new account
- Click "Register" on the login page
- Enter your name, email, and password
- Click Register

### 2. Login
- Enter your email and password
- Click Login

### 3. Book a Table
- Click "Book Table" in the navigation
- Select a table from the available options
- Choose a date (must be today or future)
- Choose a time slot
- Enter number of people
- Click "Book Table"

### 4. View/Cancel Reservations
- On the Dashboard, you can see all your reservations
- Click "Cancel" to cancel a confirmed reservation

## Sample API Requests (Postman)

### 1. Register User
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 2. Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "name": "John Doe",
  "email": "john@example.com",
  "userId": 1
}
```

### 3. Get Available Tables
```
GET http://localhost:8080/api/tables/available
```

### 4. Create Reservation
```
POST http://localhost:8080/api/reservations
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "tableId": 1,
  "reservationDate": "2026-04-15",
  "reservationTime": "19:00:00",
  "numberOfPeople": 2
}
```

### 5. Get User Reservations
```
GET http://localhost:8080/api/reservations
Authorization: Bearer <your_token>
```

### 6. Cancel Reservation
```
DELETE http://localhost:8080/api/reservations/1
Authorization: Bearer <your_token>
```

## Features Implemented

1. **User Authentication**
   - Register with name, email, password
   - Login with JWT token
   - Token stored in localStorage

2. **Table Booking**
   - View available tables
   - Select date and time
   - Prevent double booking
   - Capacity validation

3. **User Dashboard**
   - View all reservations
   - Cancel reservations
   - Status tracking

## Notes
- This is a college-level project with simple implementation
- Uses H2 in-memory database (data resets on restart)
- JWT tokens expire after 24 hours
- No admin panel or payment system included