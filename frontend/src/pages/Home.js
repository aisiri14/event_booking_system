import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = ({ selectedCity }) => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'movies',
      name: 'Movies',
      icon: '🎬',
      description: 'Book tickets for the latest movies',
      color: '#e74c3c'
    },
    {
      id: 'standup comedy',
      name: 'Stand-up Comedy',
      icon: '😄',
      description: 'Enjoy live comedy shows',
      color: '#f39c12'
    },
    {
      id: 'workshop',
      name: 'Workshops',
      icon: '📚',
      description: 'Learn new skills and knowledge',
      color: '#3498db'
    }
  ];

  return (
    <div className="home-container">
      <div className="home-banner">
        <h1>Welcome to BookMyShow</h1>
        <p>Book tickets for Movies, Events, and Workshops in {selectedCity || 'your city'}</p>
      </div>

      <div className="container">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              style={{ borderColor: category.color }}
              onClick={() => navigate(`/events/${category.id}`)}
            >
              <div className="category-icon" style={{ background: category.color }}>
                {category.icon}
              </div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <button className="btn btn-primary">Explore</button>
            </div>
          ))}
        </div>

        <div className="features-section">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎟️</div>
              <h3>Easy Booking</h3>
              <p>Book tickets in just a few clicks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Secure Payment</h3>
              <p>100% secure payment gateway</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Instant Notifications</h3>
              <p>Get alerts for upcoming events</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Best Prices</h3>
              <p>Get the best deals and offers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
