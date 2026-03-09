import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Notifications from './pages/Notifications';
import Navbar from './components/Navbar';
import CitySelector from './components/CitySelector';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [selectedCity, setSelectedCity] = React.useState(localStorage.getItem('selectedCity') || '');
  const [showCitySelector, setShowCitySelector] = React.useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    
    if (!selectedCity && token) {
      setShowCitySelector(true);
    }
  }, [selectedCity]);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    localStorage.setItem('selectedCity', city);
    setShowCitySelector(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('selectedCity');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setSelectedCity('');
  };

  return (
    <Router>
      <div className="App">
        {isAuthenticated && (
          <Navbar 
            onLogout={handleLogout}
            selectedCity={selectedCity}
            onCityChange={() => setShowCitySelector(true)}
          />
        )}
        
        {showCitySelector && (
          <CitySelector 
            onSelectCity={handleCitySelect}
            onClose={() => setShowCitySelector(false)}
          />
        )}

        <Routes>
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" /> : <Login setIsAuthenticated={setIsAuthenticated} />
          } />
          <Route path="/register" element={
            isAuthenticated ? <Navigate to="/" /> : <Register setIsAuthenticated={setIsAuthenticated} />
          } />
          <Route path="/" element={
            isAuthenticated ? <Home selectedCity={selectedCity} /> : <Navigate to="/login" />
          } />
          <Route path="/events/:category" element={
            isAuthenticated ? <Events selectedCity={selectedCity} /> : <Navigate to="/login" />
          } />
          <Route path="/event/:id" element={
            isAuthenticated ? <EventDetails /> : <Navigate to="/login" />
          } />
          <Route path="/booking/:id" element={
            isAuthenticated ? <Booking /> : <Navigate to="/login" />
          } />
          <Route path="/my-bookings" element={
            isAuthenticated ? <MyBookings /> : <Navigate to="/login" />
          } />
          <Route path="/notifications" element={
            isAuthenticated ? <Notifications /> : <Navigate to="/login" />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
