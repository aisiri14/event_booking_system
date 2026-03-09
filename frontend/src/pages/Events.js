import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { eventAPI } from '../services/api';
import EventCard from '../components/EventCard';
import './Events.css';

const Events = ({ selectedCity }) => {
  const { category } = useParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('date');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEvents();
  }, [category, selectedCity, sortBy, searchTerm]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = {
        city: selectedCity,
        sortBy,
        search: searchTerm
      };

      const response = await eventAPI.getByCategory(category, params);
      setEvents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching events:', error);
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>{category.charAt(0).toUpperCase() + category.slice(1)}</h1>
        <p>Showing events in {selectedCity}</p>
      </div>

      <div className="container">
        <div className="events-controls">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search by name, artist, or venue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div className="sort-controls">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="venue">Venue</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="no-events">
            <h2>No events found</h2>
            <p>Try changing your search criteria or check back later</p>
          </div>
        ) : (
          <div className="grid">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
