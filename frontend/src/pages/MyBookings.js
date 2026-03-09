import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { bookingAPI } from '../services/api';
import './MyBookings.css';

const MyBookings = () => {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
      setTimeout(() => setMessage(''), 5000);
    }
    fetchBookings();
  }, [location]);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getMyBookings();
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingAPI.cancel(bookingId);
      setMessage('Booking cancelled successfully');
      fetchBookings();
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading your bookings...</div>;
  }

  return (
    <div className="my-bookings-container">
      <div className="container">
        <h1>My Bookings</h1>

        {message && <div className="success-message">{message}</div>}

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <h2>No bookings yet</h2>
            <p>Book your first event and it will appear here</p>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header-section">
                  <div className="booking-status">
                    <span className={`status-badge ${booking.status}`}>
                      {booking.status}
                    </span>
                    <span className="booking-id">#{booking.bookingId}</span>
                  </div>
                  <div className="booking-date">
                    Booked on {formatDate(booking.bookingDate)}
                  </div>
                </div>

                {booking.event ? (
                  <div className="booking-content">
                    <div className="event-image">
                      <img src={booking.event.image} alt={booking.event.name} />
                    </div>

                    <div className="booking-details">
                      <h2>{booking.event.name}</h2>
                      <p className="event-category">{booking.event.category}</p>

                      <div className="booking-info">
                        <div className="info-item">
                          <span className="info-icon">📅</span>
                          <span>{formatDate(booking.event.date)} at {booking.event.time}</span>
                        </div>

                        <div className="info-item">
                          <span className="info-icon">📍</span>
                          <span>{booking.event.venue}, {booking.event.city}</span>
                        </div>

                        <div className="info-item">
                          <span className="info-icon">🎫</span>
                          <span>
                            {booking.seats.length} Ticket(s) - 
                            {booking.seats.map(s => s.seatNumber).join(', ')}
                          </span>
                        </div>

                        <div className="info-item">
                          <span className="info-icon">💰</span>
                          <span className="total-price">₹{booking.totalAmount}</span>
                        </div>
                      </div>

                      {booking.status === 'confirmed' && (
                        <button
                          className="btn btn-secondary cancel-btn"
                          onClick={() => handleCancelBooking(booking._id)}
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="booking-content">
                    <p>Event details not available</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
