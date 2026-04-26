// API service for making HTTP requests
const API_BASE_URL = 'http://localhost:8080/api';

// Get auth token from localStorage
function getAuthToken() {
  return localStorage.getItem('token');
}

// Get auth headers
function getAuthHeaders() {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
}

// Auth API
export const authAPI = {
  // Register new user
  register: async (name, email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    return response.json();
  },

  // Login user
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error('Invalid email or password');
    }

    return response.json();
  }
};

// Tables API
export const tablesAPI = {
  // Get all available tables
  getAvailableTables: async () => {
    const response = await fetch(`${API_BASE_URL}/tables/available`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch tables');
    }

    return response.json();
  },

  // Get all tables
  getAllTables: async () => {
    const response = await fetch(`${API_BASE_URL}/tables`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch tables');
    }

    return response.json();
  }
};

// Reservations API
export const reservationsAPI = {
  // Create reservation
  createReservation: async (tableId, date, time, numberOfPeople) => {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        tableId,
        reservationDate: date,
        reservationTime: time,
        numberOfPeople
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create reservation');
    }

    return response.json();
  },

  // Get user reservations
  getUserReservations: async () => {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error('Failed to fetch reservations');
    }

    return response.json();
  },

  // Cancel reservation
  cancelReservation: async (id) => {
    const response = await fetch(`${API_BASE_URL}/reservations/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error('Failed to cancel reservation');
    }

    return response.text();
  }
};

export default { authAPI, tablesAPI, reservationsAPI };