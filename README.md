# table-reservation-system
this   A full-stack restaurant table reservation system built with React and Spring Boot. Users can register, login, and book tables at a restaurant.    The system features a luxurious dark theme with gold accents and a stunning landing page
  ---
  Features

  - User registration and authentication (JWT)
  - View available tables
  - Book tables with date, time, and party size
  - View and manage personal reservations
  - Cancel reservations
  - Beautiful luxury-themed UI
  - Responsive design for all devices

  ---
  Tech Stack

  Frontend:
  - React.js
  - CSS3 (Custom luxury theme)

  Backend:
  - Java Spring Boot
  - Spring Security
  - Spring Data JPA / Hibernate
  - JWT Authentication

  Database:
  - H2 (In-memory)

  ---
  Getting Started

  Prerequisites

  - Node.js & npm
  - Java 17+

  Installation

  Backend:
  cd restaurant-reservation/backend/target
  java -jar restaurant-reservation-1.0.0.jar

  Frontend:
  cd restaurant-reservation/frontend
  npm install
  npm start

  Access

  - Frontend: http://localhost:3000
  - Backend API: http://localhost:8080

  ---
  API Endpoints

  ## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/tables` | Get all tables |
| GET | `/api/tables/available` | Get available tables |
| GET | `/api/reservations` | Get user reservations |
| POST | `/api/reservations` | Create reservation |
| DELETE | `/api/reservations/{id}` | Cancel reservation |
  ---
  License

  MIT License

  ---
