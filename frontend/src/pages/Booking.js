import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';
import { handleRazorpayPayment } from '../utils/razorpayHandler';
import './Booking.css';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seats, setSeats] = useState([]);

  useEffect(() => {
    fetchEventDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const response = await eventAPI.getById(id);
      setEvent(response.data);
      generateSeats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching event:', error);
      setLoading(false);
    }
  };

  const generateSeats = (eventData) => {
    const seatLayout = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = 10;

    rows.forEach((row) => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const seatNumber = `${row}${i}`;
        seatLayout.push({
          number: seatNumber,
          isBooked: eventData.bookedSeats?.includes(seatNumber) || false
        });
      }
    });
    setSeats(seatLayout);
  };

  const handleSeatClick = (seatNumber) => {
    const seat = seats.find(s => s.number === seatNumber);
    if (seat?.isBooked) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleProceedToPay = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    const totalAmount = selectedSeats.length * event.price;
    handleRazorpayPayment(event, selectedSeats, totalAmount, navigate);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!event) {
    return <div className="error">Event not found</div>;
  }

  const totalAmount = selectedSeats.length * event.price;

  return (
    <div className="booking-container">
      <div className="event-header">
        <h2>{event.name}</h2>
        <p>{event.venue}, {event.city}</p>
        <p>{new Date(event.date).toLocaleString()}</p>
      </div>

      <div className="seat-selection-container">
        <h3>Select Your Seats</h3>
        <div className="screen">SCREEN</div>
        
        <div className="seats-grid">
          {seats.map((seat) => (
            <div
              key={seat.number}
              className={`seat ${seat.isBooked ? 'booked' : ''} ${
                selectedSeats.includes(seat.number) ? 'selected' : ''
              }`}
              onClick={() => handleSeatClick(seat.number)}
            >
              {seat.number}
            </div>
          ))}
        </div>

        <div className="legend">
          <div><span className="box available"></span> Available</div>
          <div><span className="box selected"></span> Selected</div>
          <div><span className="box booked"></span> Booked</div>
        </div>
      </div>

      <div className="booking-summary">
        <h3>Booking Summary</h3>
        <p>Selected Seats: <strong>{selectedSeats.join(', ') || 'None'}</strong></p>
        <p>Number of Seats: <strong>{selectedSeats.length}</strong></p>
        <p>Price per Seat: <strong>₹{event.price}</strong></p>
        <h4>Total: ₹{totalAmount}</h4>
        
        <button 
          className="btn-pay"
          onClick={handleProceedToPay}
          disabled={selectedSeats.length === 0}
        >
          Proceed to Pay ₹{totalAmount}
        </button>
      </div>
    </div>
  );
};

export default Booking;
