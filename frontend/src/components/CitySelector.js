import React, { useState, useEffect } from 'react';
import { cityAPI, authAPI } from '../services/api';
import './CitySelector.css';

const CitySelector = ({ onSelectCity, onClose }) => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await cityAPI.getAll();
      setCities(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching cities:', error);
      setLoading(false);
    }
  };

  const handleCitySelect = async (cityName) => {
    try {
      await authAPI.updateCity(cityName);
      onSelectCity(cityName);
    } catch (error) {
      console.error('Error updating city:', error);
    }
  };

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content city-selector">
        <div className="modal-header">
          <h2>Select Your City</h2>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for your city"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="loading">Loading cities...</div>
        ) : (
          <div className="cities-grid">
            {filteredCities.map((city) => (
              <div
                key={city._id}
                className="city-card"
                onClick={() => handleCitySelect(city.name)}
              >
                <h3>{city.name}</h3>
                <p>{city.state}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CitySelector;
