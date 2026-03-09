import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';
import './Movies.css';

const Movies = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const selectedCity = localStorage.getItem('selectedCity') || '';

  useEffect(() => {
    fetchMovies();
  }, [selectedCity, sortBy]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const params = {
        city: selectedCity,
        sortBy: sortBy
      };
      
      const response = await eventAPI.getByCategory('movies', params);
      setEvents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const params = {
        city: selectedCity,
        search: searchTerm,
        sortBy: sortBy
      };
      const response = await eventAPI.getByCategory('movies', params);
      setEvents(response.data);
    } catch (error) {
      console.error('Error searching:', error);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading movies...</div>;
  }

  return (
    <div className="movies-page">
      <div className="hero-section">
        <h1>Movies</h1>
        <p>Showing events in {selectedCity || 'all cities'}</p>
      </div>

      <div className="container">
        <div className="search-section">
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

          <div className="sort-section">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {events.length === 0 ? (
          <div className="no-events">
            <h2>No events found</h2>
            <p>Try changing your search criteria or check back later</p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <div 
                key={event._id} 
                className="event-card"
                onClick={() => navigate(`/event/${event._id}`)}
              >
                <div className="event-image">
                  <img src={event.image} alt={event.name} />
                </div>
                <div className="event-info">
                  <h3>{event.name}</h3>
                  <p className="event-category">{event.category}</p>
                  <p className="event-date">📅 {formatDate(event.date)}</p>
                  <p className="event-venue">📍 {event.venue}, {event.city}</p>
                  <p className="event-price">💰 ₹{event.price} onwards</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;