import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const response = await eventAPI.getById(id);
      setEvent(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching event details:', error);
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading event details...</div>;
  }

  if (!event) {
    return (
      <div className="container">
        <div className="error-message">Event not found</div>
      </div>
    );
  }

  return (
    <div className="event-details-container">
      <div className="event-details-banner" style={{ backgroundImage: `url(${event.image})` }}>
        <div className="banner-overlay">
          <div className="container">
            <span className="event-category-badge">{event.category}</span>
            <h1>{event.name}</h1>
            <p className="event-artist-name">By {event.artist}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="event-details-content">
          <div className="event-info">
            <div className="info-section">
              <h2>About the Event</h2>
              <p>{event.description}</p>
            </div>

            <div className="info-section">
              <h3>Event Details</h3>
              <div className="detail-row">
                <span className="detail-icon">📅</span>
                <div>
                  <strong>Date & Time</strong>
                  <p>{formatDate(event.date)} at {event.time}</p>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">📍</span>
                <div>
                  <strong>Venue</strong>
                  <p>{event.venue}</p>
                  <p className="venue-address">{event.venueAddress}, {event.city}</p>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">⏱️</span>
                <div>
                  <strong>Duration</strong>
                  <p>{event.duration}</p>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">🗣️</span>
                <div>
                  <strong>Language</strong>
                  <p>{event.language}</p>
                </div>
              </div>

              {event.rating > 0 && (
                <div className="detail-row">
                  <span className="detail-icon">⭐</span>
                  <div>
                    <strong>Rating</strong>
                    <p>{event.rating}/10</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="booking-sidebar">
            <div className="booking-card">
              <h3>Book Tickets</h3>
              <div className="price-info">
                <span className="price-label">Price per ticket</span>
                <span className="price-amount">₹{event.price}</span>
              </div>

              <div className="seats-info">
                <span className="seats-label">Available Seats</span>
                <span className="seats-count">{event.availableSeats}/{event.totalSeats}</span>
              </div>

              {event.availableSeats > 0 ? (
                <button
                  className="btn btn-primary btn-block"
                  onClick={() => navigate(`/booking/${event._id}`)}
                >
                  Book Now
                </button>
              ) : (
                <button className="btn btn-secondary btn-block" disabled>
                  Sold Out
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
