import React, { useState, useEffect } from 'react';
import { tablesAPI, reservationsAPI } from '../services/api';

function BookTable({ user, onBookingComplete }) {
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [numberOfPeople, setNumberOfPeople] = useState(2);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Available time slots
  const timeSlots = [
    '11:00:00', '11:30:00', '12:00:00', '12:30:00',
    '13:00:00', '13:30:00', '14:00:00', '17:00:00',
    '17:30:00', '18:00:00', '18:30:00', '19:00:00',
    '19:30:00', '20:00:00', '20:30:00', '21:00:00'
  ];

  // Fetch available tables on load
  useEffect(() => {
    fetchTables();
  }, []);

  // Fetch tables from API
  const fetchTables = async () => {
    try {
      setLoading(true);
      const data = await tablesAPI.getAvailableTables();
      setTables(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Format time for display
  const formatTimeDisplay = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Handle table selection
  const handleTableSelect = (table) => {
    setSelectedTable(table);
    setError('');
    setSuccess('');
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!selectedTable) {
      setError('Please select a table');
      return;
    }

    if (!date) {
      setError('Please select a date');
      return;
    }

    if (!time) {
      setError('Please select a time');
      return;
    }

    if (numberOfPeople > selectedTable.capacity) {
      setError(`This table can accommodate up to ${selectedTable.capacity} people`);
      return;
    }

    setSubmitting(true);

    try {
      await reservationsAPI.createReservation(
        selectedTable.id,
        date,
        time,
        numberOfPeople
      );
      setSuccess('Reservation created successfully!');
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        onBookingComplete();
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Set minimum date to today
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (loading) {
    return <div className="booking-form">Loading tables...</div>;
  }

  return (
    <div className="booking-form">
      <h2>Book a Table</h2>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleSubmit}>
        {/* Table Selection */}
        <div className="form-group">
          <label>Select a Table</label>
          <div className="tables-container" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {tables.map((table) => (
              <div
                key={table.id}
                className={`table-card ${selectedTable?.id === table.id ? 'selected' : ''}`}
                onClick={() => handleTableSelect(table)}
                style={{
                  border: selectedTable?.id === table.id ? '2px solid #3498db' : '2px solid transparent',
                  cursor: 'pointer'
                }}
              >
                <h3>Table {table.tableNumber}</h3>
                <p>Capacity: {table.capacity} people</p>
                <p className="available">Available</p>
              </div>
            ))}
          </div>
        </div>

        {/* Date Selection */}
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={getMinDate()}
            required
          />
        </div>

        {/* Time Selection */}
        <div className="form-group">
          <label>Select Time</label>
          <div className="time-slots">
            {timeSlots.map((slot) => (
              <div
                key={slot}
                className={`time-slot ${time === slot ? 'selected' : ''}`}
                onClick={() => setTime(slot)}
              >
                {formatTimeDisplay(slot)}
              </div>
            ))}
          </div>
        </div>

        {/* Number of People */}
        <div className="form-group">
          <label>Number of People</label>
          <input
            type="number"
            value={numberOfPeople}
            onChange={(e) => setNumberOfPeople(parseInt(e.target.value))}
            min="1"
            max={selectedTable ? selectedTable.capacity : 10}
            required
          />
        </div>

        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Booking...' : 'Book Table'}
        </button>
      </form>
    </div>
  );
}

export default BookTable;