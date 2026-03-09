const express = require('express');
const router = express.Router();
const City = require('../models/City');

// Get all cities
router.get('/', async (req, res) => {
  try {
    const cities = await City.find({ isActive: true }).sort({ name: 1 });
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get city by name
router.get('/:name', async (req, res) => {
  try {
    const city = await City.findOne({ name: req.params.name, isActive: true });
    if (!city) {
      return res.status(404).json({ message: 'City not found' });
    }
    res.json(city);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add city (Admin only - simplified for demo)
router.post('/', async (req, res) => {
  try {
    const { name, state } = req.body;
    
    const existingCity = await City.findOne({ name });
    if (existingCity) {
      return res.status(400).json({ message: 'City already exists' });
    }

    const city = new City({ name, state });
    await city.save();
    
    res.status(201).json(city);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
