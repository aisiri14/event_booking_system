const mongoose = require('mongoose');
const City = require('./models/City');
const Event = require('./models/Event');
require('dotenv').config();

const cities = [
  { name: 'Mumbai', state: 'Maharashtra' },
  { name: 'Delhi', state: 'Delhi' },
  { name: 'Bangalore', state: 'Karnataka' },
  { name: 'Hyderabad', state: 'Telangana' },
  { name: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Kolkata', state: 'West Bengal' },
  { name: 'Pune', state: 'Maharashtra' }
];

const events = [
  // Movies
  {
    name: 'Inception',
    category: 'movies',
    description: 'A thief who steals corporate secrets through dream-sharing technology.',
    artist: 'Christopher Nolan',
    image: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
    city: 'Mumbai',
    venue: 'PVR Cinemas, Phoenix Mall',
    venueAddress: 'Lower Parel, Mumbai',
    date: new Date('2025-10-25'),
    time: '7:00 PM',
    duration: '2h 28m',
    price: 350,
    totalSeats: 200,
    availableSeats: 200,
    language: 'English',
    rating: 8.8
  },
  {
    name: 'Interstellar',
    category: 'movies',
    description: 'A team of explorers travel through a wormhole in space.',
    artist: 'Christopher Nolan',
    image: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    city: 'Delhi',
    venue: 'INOX, Nehru Place',
    venueAddress: 'Nehru Place, New Delhi',
    date: new Date('2025-10-26'),
    time: '8:00 PM',
    duration: '2h 49m',
    price: 400,
    totalSeats: 180,
    availableSeats: 180,
    language: 'English',
    rating: 8.6
  },
  {
    name: 'The Dark Knight',
    category: 'movies',
    description: 'Batman faces the Joker in Gotham City.',
    artist: 'Christopher Nolan',
    image: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
    city: 'Bangalore',
    venue: 'Cinepolis, Mantri Square',
    venueAddress: 'Malleswaram, Bangalore',
    date: new Date('2025-10-27'),
    time: '6:30 PM',
    duration: '2h 32m',
    price: 320,
    totalSeats: 220,
    availableSeats: 220,
    language: 'English',
    rating: 9.0
  },
  // Stand-up Comedy
  {
    name: 'Laugh Out Loud',
    category: 'standup comedy',
    description: 'An evening of hilarious stand-up comedy.',
    artist: 'Zakir Khan',
    image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=500',
    city: 'Mumbai',
    venue: 'NCPA, Nariman Point',
    venueAddress: 'Nariman Point, Mumbai',
    date: new Date('2025-10-28'),
    time: '8:00 PM',
    duration: '2h',
    price: 800,
    totalSeats: 150,
    availableSeats: 150,
    language: 'Hindi',
    rating: 4.5
  },
  {
    name: 'Comedy Nights',
    category: 'standup comedy',
    description: 'Premium stand-up comedy show.',
    artist: 'Biswa Kalyan Rath',
    image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=500',
    city: 'Bangalore',
    venue: 'Chowdiah Memorial Hall',
    venueAddress: 'Malleswaram, Bangalore',
    date: new Date('2025-10-29'),
    time: '7:30 PM',
    duration: '1h 45m',
    price: 750,
    totalSeats: 120,
    availableSeats: 120,
    language: 'English',
    rating: 4.7
  },
  {
    name: 'Hilarious Hour',
    category: 'standup comedy',
    description: 'Non-stop comedy extravaganza.',
    artist: 'Kenny Sebastian',
    image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=500',
    city: 'Delhi',
    venue: 'Kamani Auditorium',
    venueAddress: 'Connaught Place, New Delhi',
    date: new Date('2025-10-30'),
    time: '7:00 PM',
    duration: '2h',
    price: 900,
    totalSeats: 160,
    availableSeats: 160,
    language: 'English',
    rating: 4.6
  },
  // Workshops
  {
    name: 'Photography Masterclass',
    category: 'workshop',
    description: 'Learn professional photography techniques.',
    artist: 'Atul Kasbekar',
    image: 'https://via.placeholder.com/300x400',
    city: 'Mumbai',
    venue: 'ITC Grand Central',
    venueAddress: 'Parel, Mumbai',
    date: new Date('2025-11-01'),
    time: '10:00 AM',
    duration: '4h',
    price: 2500,
    totalSeats: 40,
    availableSeats: 40,
    language: 'English',
    rating: 4.8
  },
  {
    name: 'Digital Marketing Workshop',
    category: 'workshop',
    description: 'Master the art of digital marketing.',
    artist: 'Sorav Jain',
    image: 'https://via.placeholder.com/300x400',
    city: 'Bangalore',
    venue: 'The Leela Palace',
    venueAddress: 'Old Airport Road, Bangalore',
    date: new Date('2025-11-02'),
    time: '11:00 AM',
    duration: '5h',
    price: 3000,
    totalSeats: 50,
    availableSeats: 50,
    language: 'English',
    rating: 4.9
  },
  {
    name: 'UI/UX Design Workshop',
    category: 'workshop',
    description: 'Create stunning user interfaces.',
    artist: 'Ranganath Krishnamani',
    image: 'https://via.placeholder.com/300x400',
    city: 'Hyderabad',
    venue: 'Taj Krishna',
    venueAddress: 'Banjara Hills, Hyderabad',
    date: new Date('2025-11-03'),
    time: '9:00 AM',
    duration: '6h',
    price: 2800,
    totalSeats: 35,
    availableSeats: 35,
    language: 'English',
    rating: 4.7
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await City.deleteMany({});
    await Event.deleteMany({});

    console.log('Cleared existing data');

    // Insert cities
    await City.insertMany(cities);
    console.log('Cities inserted');

    // Insert events
    await Event.insertMany(events);
    console.log('Events inserted');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
