const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// Get all events with filtering, sorting, and searching
router.get('/', async (req, res) => {
  try {
    const { city, category, sortBy, search, date } = req.query;
    
    let query = { isActive: true };

    // Filter by city
    if (city) {
      query.city = city;
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by date
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: searchDate, $lt: nextDay };
    }

    // Search by name, artist, or venue
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { artist: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } }
      ];
    }

    // Sorting
    let sort = {};
    if (sortBy === 'date') {
      sort.date = 1;
    } else if (sortBy === 'venue') {
      sort.venue = 1;
    } else if (sortBy === 'price') {
      sort.price = 1;
    } else {
      sort.date = 1; // default sort by date
    }

    const events = await Event.find(query).sort(sort);
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get events by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { city, search, sortBy } = req.query;

    let query = { category: category };

    if (city) {
      query.city = city;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { venue: { $regex: search, $options: 'i' } },
        { artist: { $regex: search, $options: 'i' } }
      ];
    }

    let sort = {};
    switch (sortBy) {
      case 'name':
        sort = { name: 1 };
        break;
      case 'price':
        sort = { price: 1 };
        break;
      default:
        sort = { date: 1 };
    }

    const events = await Event.find(query).sort(sort);
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create event (Admin only - simplified for demo)
router.post('/', async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update event seats after booking
router.put('/:id/seats', async (req, res) => {
  try {
    const { seatsBooked } = req.body;
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.availableSeats < seatsBooked) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    event.availableSeats -= seatsBooked;
    await event.save();
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
