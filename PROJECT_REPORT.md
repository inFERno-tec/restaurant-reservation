# Restaurant Table Reservation System
## Comprehensive Project Report

---

## Table of Contents
1. [Introduction](#1-introduction)
2. [Technology Stack](#2-technology-stack)
3. [Features Implemented](#3-features-implemented)
4. [Project Architecture](#4-project-architecture)
5. [Database Design](#5-database-design)
6. [API Documentation](#6-api-documentation)
7. [Code Implementation](#7-code-implementation)
8. [System Flow & Diagrams](#8-system-flow--diagrams)
9. [Security Implementation](#9-security-implementation)
10. [How to Run](#10-how-to-run)
11. [Testing](#11-testing)
12. [Limitations & Future Enhancements](#12-limitations--future-enhancements)
13. [Conclusion](#13-conclusion)

---

## 1. Introduction

### 1.1 Project Overview

The **Restaurant Table Reservation System** is a full-stack web application designed to automate the table booking process for restaurants. The system allows customers to create accounts, browse available tables, make reservations, and manage their bookings through an intuitive web interface.

### 1.2 Objectives

- Provide an online platform for customers to book restaurant tables
- Implement secure user authentication
- Prevent double bookings through validation
- Allow users to view and cancel their reservations
- Demonstrate full-stack development skills using modern technologies

### 1.3 Scope

This project is developed as a college-level educational project with the following scope:
- User registration and authentication
- Table browsing and selection
- Reservation creation with validation
- Reservation management (view/cancel)
- Clean, minimal UI design

---

## 2. Technology Stack

### 2.1 Frontend Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18.2.0 | UI Framework |
| **React DOM** | 18.2.0 | React rendering |
| **React Scripts** | 5.0.1 | Build and dev server |

### 2.2 Backend Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Spring Boot** | 3.2.0 | Backend framework |
| **Spring Data JPA** | 3.2.0 | ORM & Database access |
| **Spring Security** | 3.2.0 | Security framework |
| **Java** | 17 | Programming language |

### 2.3 Database

| Technology | Type | Purpose |
|-----------|------|---------|
| **H2 Database** | In-memory | Data storage |
| **Hibernate** | ORM | Database mapping |

### 2.4 Security & Authentication

| Technology | Purpose |
|-----------|---------|
| **JWT (JSON Web Tokens)** | Stateless authentication |
| **BCrypt** | Password encryption |

### 2.5 Build Tools

| Tool | Purpose |
|------|---------|
| **Maven** | Backend build & dependency management |
| **npm** | Frontend package management |

---

## 3. Features Implemented

### 3.1 User Authentication

#### Registration
- **Input:** Name, Email, Password
- **Validation:** Email uniqueness check
- **Storage:** Password encrypted using BCrypt

#### Login
- **Input:** Email, Password
- **Process:** Verify credentials, generate JWT token
- **Output:** JWT token, user details

#### Token Management
- Token stored in localStorage
- Token included in Authorization header
- Token expiration: 24 hours

### 3.2 Table Management

- **Pre-loaded Tables:** 6 default tables (T1-T6)
- **Capacity Range:** 2-10 people
- **Availability Status:** Boolean flag

### 3.3 Reservation System

- **Booking Fields:**
  - Table selection
  - Reservation date
  - Reservation time (16 time slots)
  - Number of people
- **Validation:**
  - Capacity check (party size vs table capacity)
  - Double booking prevention
  - Date must be today or future

### 3.4 User Dashboard

- View all personal reservations
- Display reservation details (table, date, time, status)
- Cancel confirmed reservations
- Status tracking: CONFIRMED / CANCELLED

---

## 4. Project Architecture

### 4.1 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                               │
│  ┌─────────┐   ┌──────────┐   ┌───────────┐   ┌────────────┐     │
│  │  Login  │   │ Register  │   │ Dashboard │   │ Book Table │     │
│  │  Page   │   │   Page    │   │   Page    │   │   Page     │     │
│  └────┬────┘   └─────┬─────┘   └─────┬─────┘   └──────┬─────┘     │
│       │             │               │                 │           │
│       └─────────────┴───────────────┴─────────────────┘           │
│                               │                                    │
│                    ┌──────────▼──────────┐                        │
│                    │    API Service      │                        │
│                    │   (api.js)          │                        │
│                    └──────────┬──────────┘                        │
└───────────────────────────────┼────────────────────────────────────┘
                                │ HTTP Requests
                                │ (localStorage: token)
┌───────────────────────────────▼────────────────────────────────────┐
│                        SERVER (Spring Boot)                          │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    REST Controllers                           │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐   │  │
│  │  │AuthController│  │TableController│ │ReservationController │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                               │                                       │
│  ┌───────────────────────────▼───────────────────────────────────┐ │
│  │                       Services                                  │ │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐   │ │
│  │  │UserService│  │JwtService │  │TableService│ │Reservation│   │ │
│  │  └───────────┘  └───────────┘  └───────────┘  │Service    │   │ │
│  │                                             └───────────┘   │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                               │                                       │
│  ┌───────────────────────────▼───────────────────────────────────┐ │
│  │                    Repositories                                │ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────────────┐       │ │
│  │  │UserRepository│ │TableRepository│ │ReservationRepository│      │ │
│  │  └────────────┘  └────────────┘  └────────────────────┘       │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                               │                                       │
│  ┌───────────────────────────▼───────────────────────────────────┐ │
│  │                        Database                                │ │
│  │                    H2 In-Memory DB                            │ │
│  │  ┌─────────┐  ┌─────────────────┐  ┌────────────────┐        │ │
│  │  │  Users  │  │RestaurantTables │  │Reservations    │        │ │
│  │  └─────────┘  └─────────────────┘  └────────────────┘        │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Security Layer                            │  │
│  │  ┌────────────────┐  ┌────────────────────┐  ┌─────────────┐  │  │
│  │  │SecurityConfig │  │JwtAuthenticationFilter│ │PasswordEncoder│  │ │
│  │  └────────────────┘  └────────────────────┘  └─────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────┘
```

### 4.2 Backend Package Structure

```
backend/src/main/java/com/restaurant/
├── RestaurantReservationApplication.java    # Main application
├── entity/
│   ├── User.java                             # User entity
│   ├── RestaurantTable.java                  # Table entity
│   └── Reservation.java                     # Reservation entity
├── repository/
│   ├── UserRepository.java                   # User data access
│   ├── TableRepository.java                  # Table data access
│   └── ReservationRepository.java           # Reservation data access
├── service/
│   ├── UserService.java                     # User business logic
│   ├── JwtService.java                      # JWT token operations
│   ├── TableService.java                    # Table business logic
│   └── ReservationService.java              # Reservation business logic
├── controller/
│   ├── AuthController.java                  # Auth endpoints
│   ├── TableController.java                # Table endpoints
│   └── ReservationController.java           # Reservation endpoints
├── dto/
│   ├── RegisterRequest.java                 # Registration request
│   ├── LoginRequest.java                    # Login request
│   ├── AuthResponse.java                    # Auth response
│   ├── ReservationRequest.java              # Reservation request
│   └── ReservationResponse.java             # Reservation response
└── config/
    ├── SecurityConfig.java                 # Spring Security config
    ├── JwtAuthenticationFilter.java         # JWT filter
    └── GlobalExceptionHandler.java          # Exception handling
```

### 4.3 Frontend Package Structure

```
frontend/src/
├── index.js                                 # React entry point
├── index.css                                # Global styles
├── App.js                                   # Main App component
├── pages/
│   ├── Login.js                            # Login page
│   ├── Register.js                          # Register page
│   ├── Dashboard.js                         # User dashboard
│   └── BookTable.js                        # Book table page
└── services/
    └── api.js                              # API service layer
```

---

## 5. Database Design

### 5.1 Entity Relationship Diagram

```
┌─────────────────────────┐         ┌─────────────────────────┐
│         USERS            │         │   RESTAURANT_TABLES     │
├─────────────────────────┤         ├─────────────────────────┤
│ id (PK)                │◄────────┤ id (PK)                 │
│ email                 │         │ table_number            │
│ password              │         │ capacity                │
│ name                  │         │ available               │
└───────────┬───────────┘         └─────────────────────────┘
            │
            │ 1:N
            │
┌───────────▼───────────┐
│    RESERVATIONS        │
├───────────────────────┤
│ id (PK)               │
│ user_id (FK)──────────┼──► USERS.id
│ table_id (FK)────────┼──► RESTAURANT_TABLES.id
│ reservation_date     │
│ reservation_time     │
│ number_of_people      │
│ status               │
└───────────────────────┘
```

### 5.2 Table Definitions

#### Users Table
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL
);
```

#### Restaurant Tables Table
```sql
CREATE TABLE restaurant_tables (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    table_number VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    available BOOLEAN DEFAULT TRUE
);
```

#### Reservations Table
```sql
CREATE TABLE reservations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    table_id BIGINT NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    number_of_people INT NOT NULL,
    status VARCHAR(255) DEFAULT 'CONFIRMED',
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (table_id) REFERENCES restaurant_tables(id)
);
```

---

## 6. API Documentation

### 6.1 Authentication Endpoints

#### POST /api/auth/register
Register a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "name": "John Doe",
  "email": "john@example.com",
  "userId": 1
}
```

**Response (Error):**
```json
null
```

#### POST /api/auth/login
Authenticate user and get JWT token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "name": "John Doe",
  "email": "john@example.com",
  "userId": 1
}
```

### 6.2 Table Endpoints

#### GET /api/tables/available
Get all available tables.

**Response:**
```json
[
  {
    "id": 1,
    "tableNumber": "T1",
    "capacity": 2,
    "available": true
  },
  {
    "id": 2,
    "tableNumber": "T2",
    "capacity": 4,
    "available": true
  }
]
```

### 6.3 Reservation Endpoints

#### POST /api/reservations
Create a new reservation. **Requires JWT Token**

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request:**
```json
{
  "tableId": 1,
  "reservationDate": "2026-04-20",
  "reservationTime": "19:00:00",
  "numberOfPeople": 2
}
```

**Response (Success):**
```json
{
  "id": 1,
  "userName": "John Doe",
  "userEmail": "john@example.com",
  "tableId": 1,
  "tableNumber": "T1",
  "tableCapacity": 2,
  "reservationDate": "2026-04-20",
  "reservationTime": "19:00:00",
  "numberOfPeople": 2,
  "status": "CONFIRMED"
}
```

#### GET /api/reservations
Get all user reservations. **Requires JWT Token**

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
[
  {
    "id": 1,
    "userName": "John Doe",
    "userEmail": "john@example.com",
    "tableId": 1,
    "tableNumber": "T1",
    "tableCapacity": 2,
    "reservationDate": "2026-04-20",
    "reservationTime": "19:00:00",
    "numberOfPeople": 2,
    "status": "CONFIRMED"
  }
]
```

#### DELETE /api/reservations/{id}
Cancel a reservation. **Requires JWT Token**

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```
Reservation cancelled successfully
```

---

## 7. Code Implementation

### 7.1 Backend Configuration

#### application.properties
```properties
# Server Configuration
server.port=8080

# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:restaurantdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JWT Configuration
jwt.secret=MySecretKeyForJWTTokenGeneration12345678901234567890
jwt.expiration=86400000
```

### 7.2 Entity Classes

#### User.java
```java
package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String name;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Reservation> reservations = new ArrayList<>();
}
```

#### Reservation.java
```java
package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "reservations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "table_id", nullable = false)
    private RestaurantTable restaurantTable;

    @Column(nullable = false)
    private LocalDate reservationDate;

    @Column(nullable = false)
    private LocalTime reservationTime;

    @Column(nullable = false)
    private Integer numberOfPeople;

    @Column(nullable = false)
    private String status = "CONFIRMED";
}
```

### 7.3 Security Configuration

#### SecurityConfig.java
```java
package com.restaurant.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers("/api/tables/**").permitAll()
                        .requestMatchers("/api/reservations/**").authenticated()
                        .requestMatchers("/h2-console/**").permitAll()
                        .anyRequest().authenticated()
                )
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .headers(headers -> headers
                        .frameOptions(frame -> frame.disable())
                );

        http.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("*"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setExposedHeaders(Arrays.asList("Authorization"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

### 7.4 JWT Service

#### JwtService.java
```java
package com.restaurant.service;

import com.restaurant.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.expiration}")
    private Long expiration;

    public String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", user.getId());
        claims.put("email", user.getEmail());
        claims.put("name", user.getName());
        return createToken(claims, user.getEmail());
    }

    private String createToken(Map<String, Object> claims, String subject) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .claims(claims)
                .subject(subject)
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }

    private SecretKey getSigningKey() {
        byte[] keyBytes = secretKey.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String extractEmail(String token) {
        return extractClaims(token).getSubject();
    }

    public Long extractUserId(String token) {
        return extractClaims(token).get("userId", Long.class);
    }

    public boolean isTokenExpired(String token) {
        return extractClaims(token).getExpiration().before(new Date());
    }

    public boolean validateToken(String token, String email) {
        return (extractEmail(token).equals(email) && !isTokenExpired(token));
    }

    private Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
```

### 7.5 Authentication Controller

#### AuthController.java
```java
package com.restaurant.controller;

import com.restaurant.dto.AuthResponse;
import com.restaurant.dto.LoginRequest;
import com.restaurant.dto.RegisterRequest;
import com.restaurant.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        try {
            AuthResponse response = userService.register(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        try {
            AuthResponse response = userService.login(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }
}
```

### 7.6 Frontend App Component

#### App.js
```javascript
import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookTable from './pages/BookTable';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    const userId = localStorage.getItem('userId');

    if (token && userName) {
      setUser({ token, name: userName, email: userEmail, id: userId });
      setCurrentPage('dashboard');
    }
  }, []);

  const handleAuthSuccess = (authData) => {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('userName', authData.name);
    localStorage.setItem('userEmail', authData.email);
    localStorage.setItem('userId', authData.userId);
    setUser(authData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');
    setUser(null);
    setCurrentPage('login');
  };

  const renderNavbar = () => {
    if (!user) {
      return (
        <nav className="navbar">
          <a href="/" className="navbar-brand">Restaurant Reservation</a>
          <div className="navbar-links">
            <a href="#login" onClick={() => setCurrentPage('login')}>Login</a>
            <a href="#register" onClick={() => setCurrentPage('register')}>Register</a>
          </div>
        </nav>
      );
    }
    return (
      <nav className="navbar">
        <a href="/" className="navbar-brand">Restaurant Reservation</a>
        <div className="navbar-links">
          <a href="#dashboard" onClick={() => setCurrentPage('dashboard')}>My Reservations</a>
          <a href="#book" onClick={() => setCurrentPage('book')}>Book Table</a>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleAuthSuccess} onSwitchToRegister={() => setCurrentPage('register')} />;
      case 'register':
        return <Register onRegister={handleAuthSuccess} onSwitchToLogin={() => setCurrentPage('login')} />;
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'book':
        return <BookTable user={user} onBookingComplete={() => setCurrentPage('dashboard')} />;
      default:
        return <Login onLogin={handleAuthSuccess} onSwitchToRegister={() => setCurrentPage('register')} />;
    }
  };

  return (
    <div className="app">
      {renderNavbar()}
      <div className="container">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
```

### 7.7 API Service Layer

#### api.js
```javascript
const API_BASE_URL = 'http://localhost:8080/api';

function getAuthToken() {
  return localStorage.getItem('token');
}

function getAuthHeaders() {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
}

export const authAPI = {
  register: async (name, email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    if (!response.ok) throw new Error('Registration failed');
    return response.json();
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error('Invalid email or password');
    return response.json();
  }
};

export const tablesAPI = {
  getAvailableTables: async () => {
    const response = await fetch(`${API_BASE_URL}/tables/available`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error('Failed to fetch tables');
    return response.json();
  }
};

export const reservationsAPI = {
  createReservation: async (tableId, date, time, numberOfPeople) => {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ tableId, reservationDate: date, reservationTime: time, numberOfPeople })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create reservation');
    }
    return response.json();
  },

  getUserReservations: async () => {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch reservations');
    return response.json();
  },

  cancelReservation: async (id) => {
    const response = await fetch(`${API_BASE_URL}/reservations/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to cancel reservation');
    return response.text();
  }
};
```

---

## 8. System Flow & Diagrams

### 8.1 User Registration Flow

```
┌──────────┐     ┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  User   │────►│Registration │────►│  Validate    │────►│  Save User  │
│  Input  │     │   Form      │     │  Input       │     │  to DB      │
└──────────┘     └─────────────┘     └──────────────┘     └─────────────┘
                                                                     │
                           ┌─────────────────────────────────────────┘
                           ▼
                    ┌──────────────┐     ┌──────────────┐
                    │   Generate  │────►│   Return     │
                    │   JWT Token │     │   Response   │
                    └──────────────┘     └──────────────┘
```

### 8.2 User Login Flow

```
┌──────────┐     ┌──────────┐     ┌─────────────┐     ┌─────────────┐
│  User   │────►│  Login   │────►│  Find User  │────►│   Verify    │
│  Input  │     │   Form   │     │   by Email  │     │  Password   │
└──────────┘     └──────────┘     └─────────────┘     └─────────────┘
                                                                 │
                          ┌──────────────────────────────────────┘
                          ▼
                   ┌──────────────┐     ┌──────────────┐
                   │   Generate  │────►│   Store      │
                   │   JWT Token │     │  in localStorage
                   └──────────────┘     └──────────────┘
```

### 8.3 Reservation Booking Flow

```
┌────────────┐     ┌────────────┐     ┌────────────┐     ┌────────────┐
│  Select   │────►│   Select   │────►│   Select   │────►│   Select   │
│  Table    │     │    Date    │     │    Time    │     │    Guests  │
└────────────┘     └────────────┘     └────────────┘     └────────────┘
                                                              │
                           ┌───────────────────────────────────┘
                           ▼
                    ┌────────────┐     ┌────────────┐     ┌────────────┐
                    │  Validate │────►│   Check    │────►│   Create  │
                    │  Capacity │     │   Double   │     │ Reservation│
                    └────────────┘     │  Booking   │     └────────────┘
                                       └────────────┘
```

### 8.4 API Request-Response Flow

```
┌─────────┐                                    ┌──────────────┐
│ Client  │                                    │   Backend    │
└────┬────┘                                    └──────┬───────┘
     │                                                  │
     │  1. POST /api/auth/login                         │
     │  {email, password}                               │
     ├────────────────────────────────────────────────►│
     │                                                  │
     │  2. Validate credentials                         │
     │  3. Generate JWT token                           │
     │                                                  │
     │  4. Return {token, userInfo}                     │
     │◄────────────────────────────────────────────────┤
     │                                                  │
     │  5. POST /api/reservations                      │
     │  Authorization: Bearer <token>                 │
     │  {tableId, date, time, people}                 │
     ├────────────────────────────────────────────────►│
     │                                                  │
     │  6. JWT Filter validates token                   │
     │  7. Extract user from token                     │
     │  8. Validate booking (capacity, double-book)    │
     │  9. Save reservation to database               │
     │                                                  │
     │  10. Return reservation details                 │
     │◄────────────────────────────────────────────────┤
```

### 8.5 Overall System Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         RESTAURANT RESERVATION SYSTEM                        │
└─────────────────────────────────────────────────────────────────────────────┘

START
  │
  ▼
┌──────────────────┐
│  Is User Logged? │
└────────┬─────────┘
         │
    ┌────┴────┐
    │         │
   YES        NO
    │         │
    ▼         ▼
┌─────────┐  ┌────────────┐
│ Show    │  │  Show      │
│ Dashboard│  │ Login Page │
└────┬────┘  └─────┬──────┘
     │             │
     │        ┌────┴────┐
     │        │         │
     │       Login    Register
     │        │         │
     │        ▼         ▼
     │   ┌────────┐  ┌──────────┐
     │   │Validte│  │  Create  │
     │   │creds │  │  Account │
     │   └────┬─┘  └────┬─────┘
     │        │         │
     │        ▼         ▼
     │    ┌───────┐  ┌────────┐
     │    │JWT    │  │JWT     │
     │    │Token  │  │Token   │
     │    └──┬────┘  └───┬────┘
     │       │          │
     └───────┴──────────┘
              │
              ▼
       ┌─────────────┐
       │  Dashboard  │
       │  (Logged In)│
       └──────┬──────┘
              │
    ┌─────────┼─────────┐
    │         │         │
    ▼         ▼         ▼
┌────────┐ ┌──────┐ ┌─────────┐
│ Book  │ │ View │ │ Logout  │
│ Table │ │Reserv│ │         │
└───┬───┘ └──┬───┘ └────┬────┘
    │        │          │
    │   ┌────┴────┐     │
    │   │         │     │
    ▼   ▼         ▼     ▼
┌──────────────────────┐
│      END             │
└──────────────────────┘
```

---

## 9. Security Implementation

### 9.1 Password Security

- **Algorithm:** BCrypt
- **Strength:** 10 rounds (default)
- **Implementation:** `PasswordEncoder` bean in `SecurityConfig`

### 9.2 JWT Token

- **Algorithm:** HMAC-SHA256
- **Secret Key:** Configured in `application.properties`
- **Expiration:** 24 hours (86400000 ms)
- **Claims:** userId, email, name

### 9.3 API Security

- **Stateless Authentication:** No server-side session
- **Token in Header:** `Authorization: Bearer <token>`
- **Protected Endpoints:** `/api/reservations/**`
- **Public Endpoints:** `/api/auth/**`, `/api/tables/**`

### 9.4 CORS Configuration

- **Allowed Origins:** All (`*`)
- **Allowed Methods:** GET, POST, PUT, DELETE, OPTIONS
- **Allowed Headers:** All
- **Exposed Headers:** Authorization

---

## 10. How to Run

### 10.1 Prerequisites

| Requirement | Minimum Version |
|-------------|-----------------|
| Java | 17 |
| Node.js | 14 |
| Maven | 3.6+ |

### 10.2 Backend Setup

```bash
# Navigate to backend directory
cd restaurant-reservation/backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

**Backend runs on:** `http://localhost:8080`

### 10.3 Frontend Setup

```bash
# Navigate to frontend directory
cd restaurant-reservation/frontend

# Install dependencies
npm install

# Run the development server
npm start
```

**Frontend runs on:** `http://localhost:3000`

### 10.4 H2 Console Access

For database debugging, access the H2 console at:
- **URL:** `http://localhost:8080/h2-console`
- **JDBC URL:** `jdbc:h2:mem:restaurantdb`
- **Username:** `sa`
- **Password:** (empty)

---

## 11. Testing

### 11.1 Testing with Postman

#### Test 1: Register New User
```http
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123"
}
```

#### Test 2: Login
```http
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "test123"
}
```

#### Test 3: Get Available Tables
```http
GET http://localhost:8080/api/tables/available
```

#### Test 4: Create Reservation
```http
POST http://localhost:8080/api/reservations
Authorization: Bearer <token>
Content-Type: application/json

{
  "tableId": 1,
  "reservationDate": "2026-04-25",
  "reservationTime": "19:00:00",
  "numberOfPeople": 2
}
```

#### Test 5: Get User Reservations
```http
GET http://localhost:8080/api/reservations
Authorization: Bearer <token>
```

#### Test 6: Cancel Reservation
```http
DELETE http://localhost:8080/api/reservations/1
Authorization: Bearer <token>
```

---

## 12. Limitations & Future Enhancements

### 12.1 Current Limitations

| Limitation | Description |
|------------|-------------|
| In-memory DB | Data resets when backend restarts |
| No Admin Panel | Only user functionality |
| No Payment | Booking is free |
| No Notifications | No email/SMS alerts |
| Basic Validation | Limited input validation |

### 12.2 Recommended Enhancements

#### Phase 1: Database
- [ ] Migrate to MySQL or PostgreSQL
- [ ] Add database connection pooling
- [ ] Implement data backup/restore

#### Phase 2: Features
- [ ] Admin dashboard for managing tables and reservations
- [ ] Table availability calendar view
- [ ] Waitlist for fully booked times
- [ ] Reservation history

#### Phase 3: Notifications
- [ ] Email confirmation on booking
- [ ] Reminder notifications
- [ ] Cancellation notifications

#### Phase 4: Payments
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Deposit collection
- [ ] Cancellation with refund

#### Phase 5: UI/UX
- [ ] Restaurant menu display
- [ ] Online ordering
- [ ] Reviews/ratings
- [ ] Responsive design improvements

---

## 13. Conclusion

### 13.1 Project Summary

The Restaurant Table Reservation System successfully demonstrates a complete full-stack web application with:

1. **Authentication:** JWT-based stateless authentication with secure password storage
2. **REST API:** Well-structured REST endpoints following best practices
3. **Database:** JPA/Hibernate integration with H2 in-memory database
4. **Frontend:** React-based single-page application with clean UI
5. **Security:** BCrypt password encryption, JWT token validation, CORS configuration

### 13.2 Key Learnings

- Spring Boot application setup and configuration
- Spring Security integration with JWT
- React component-based architecture
- RESTful API design
- Database modeling with JPA/Hibernate
- Stateless authentication implementation
- Cross-origin resource sharing (CORS)

### 13.3 Skills Demonstrated

- Java backend development
- Spring Framework ecosystem
- React frontend development
- Database design
- REST API development
- JWT authentication
- Security best practices
- Version control (Git)

---

## Appendix

### A. Default Tables

| ID | Table Number | Capacity | Available |
|----|-------------|----------|-----------|
| 1 | T1 | 2 | Yes |
| 2 | T2 | 4 | Yes |
| 3 | T3 | 4 | Yes |
| 4 | T4 | 6 | Yes |
| 5 | T5 | 8 | Yes |
| 6 | T6 | 10 | Yes |

### B. Available Time Slots

| Time | Display |
|------|---------|
| 11:00:00 | 11:00 AM |
| 11:30:00 | 11:30 AM |
| 12:00:00 | 12:00 PM |
| 12:30:00 | 12:30 PM |
| 13:00:00 | 1:00 PM |
| 13:30:00 | 1:30 PM |
| 14:00:00 | 2:00 PM |
| 17:00:00 | 5:00 PM |
| 17:30:00 | 5:30 PM |
| 18:00:00 | 6:00 PM |
| 18:30:00 | 6:30 PM |
| 19:00:00 | 7:00 PM |
| 19:30:00 | 7:30 PM |
| 20:00:00 | 8:00 PM |
| 20:30:00 | 8:30 PM |
| 21:00:00 | 9:00 PM |

---

**Project Created:** April 2026  
**Technologies Used:** React + Spring Boot + JWT + H2 Database + Maven + npm  
**Developer:** College Student Project