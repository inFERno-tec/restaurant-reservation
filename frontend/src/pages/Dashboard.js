import React, { useState, useEffect } from 'react';
import { reservationsAPI } from '../services/api';

function Dashboard({ user }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch user reservations on load
  useEffect(() => {
    fetchReservations();
  }, []);

  // Fetch reservations from API
  const fetchReservations = async () => {
    try {
      setLoading(true);
      const data = await reservationsAPI.getUserReservations();
      setReservations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel reservation
  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    try {
      await reservationsAPI.cancelReservation(id);
      // Refresh the list
      fetchReservations();
    } catch (err) {
      alert(err.message);
    }
  };

  // Format date for display
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format time for display
  const formatTime = (timeStr) => {
    // Time comes as "HH:MM:SS" format
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return <div className="dashboard-container">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}!</h2>
      <h3>My Reservations</h3>

      {error && <p className="error">{error}</p>}

      {reservations.length === 0 ? (
        <div className="no-reservations">
          <p>You have no reservations yet.</p>
          <p>Book a table to get started!</p>
        </div>
      ) : (
        reservations.map((reservation) => (
          <div key={reservation.id} className="reservation-card">
            <div className="reservation-info">
              <h3>Table {reservation.tableNumber}</h3>
              <p><strong>Date:</strong> {formatDate(reservation.reservationDate)}</p>
              <p><strong>Time:</strong> {formatTime(reservation.reservationTime)}</p>
              <p><strong>Party Size:</strong> {reservation.numberOfPeople} people</p>
              <p><strong>Status:</strong> <span className={`status-${reservation.status.toLowerCase()}`}>{reservation.status}</span></p>
            </div>
            <div className="reservation-actions">
              {reservation.status === 'CONFIRMED' && (
                <button
                  className="btn btn-danger"
                  onClick={() => handleCancel(reservation.id)}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;