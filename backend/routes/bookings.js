const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { eventId, seats, totalAmount } = req.body;

    // Check if event exists and has enough seats
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.availableSeats < seats.length) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    // Generate booking ID
    const bookingId = 'BMS' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Create booking
    const booking = new Booking({
      user: req.userId,
      event: eventId,
      seats,
      totalAmount,
      bookingId
    });

    await booking.save();

    // Update event seats
    event.availableSeats -= seats.length;
    await event.save();

    // Create notification
    const notification = new Notification({
      user: req.userId,
      event: eventId,
      message: `Your booking for ${event.name} has been confirmed. Booking ID: ${bookingId}`,
      type: 'booking_confirmation'
    });
    await notification.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate('event')
      .populate('user', '-password');

    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.userId, status: { $ne: 'cancelled' } })
      .populate('event')
      .sort({ bookingDate: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get booking by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('event')
      .populate('user', '-password');
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user
    if (booking.user._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Return seats to event
    const event = await Event.findById(booking.event);
    if (event) {
      event.availableSeats += booking.seats.length;
      await event.save();
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
