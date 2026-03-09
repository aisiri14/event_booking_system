import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="event-card" onClick={() => navigate(`/event/${event._id}`)}>
      <div className="event-image">
        <img src={event.image} alt={event.name} />
        <span className="event-category">{event.category}</span>
      </div>
      <div className="event-details">
        <h3>{event.name}</h3>
        <p className="event-artist">By {event.artist}</p>
        <p className="event-venue">📍 {event.venue}</p>
        <p className="event-date">📅 {formatDate(event.date)} at {event.time}</p>
        <div className="event-footer">
          <span className="event-price">₹{event.price}</span>
          <span className="event-seats">{event.availableSeats} seats left</span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
