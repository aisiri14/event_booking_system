# BookMyShow Clone

A full-stack event booking application where users can browse and book tickets for movies, stand-up comedy shows, and workshops. Built with React, Node.js, Express, and MongoDB.

## Features

### User Features
- 🏙️ **City Selection** - Select your city to view events
- 🎬 **Browse Events** - Browse events by categories (Movies, Stand-up Comedy, Workshops)
- 🔍 **Search & Filter** - Search by event name, artist, or venue
- 📅 **Sort Events** - Sort by date, venue, or price
- 💺 **Seat Selection** - Interactive seat map for booking
- 🎫 **Book Tickets** - Select seats and book tickets
- 📋 **View Bookings** - View all your booked tickets
- 🔔 **Notifications** - Get notified about upcoming events and booking confirmations
- ✅ **Booking Management** - Cancel bookings if needed

### Technical Features
- User authentication with JWT
- RESTful API design
- Scheduled notifications for upcoming events
- Responsive design for all devices
- Real-time seat availability

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Node-cron for scheduled tasks
- Nodemailer for email notifications

## Project Structure

```
project/
├── backend/
│   ├── models/          # Database models
│   │   ├── User.js
│   │   ├── City.js
│   │   ├── Event.js
│   │   ├── Booking.js
│   │   └── Notification.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── cities.js
│   │   ├── events.js
│   │   ├── bookings.js
│   │   └── notifications.js
│   ├── middleware/      # Custom middleware
│   │   └── auth.js
│   ├── utils/           # Utility functions
│   │   └── scheduler.js
│   ├── server.js        # Server entry point
│   └── seed.js          # Database seeding
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/  # React components
│       │   ├── Navbar.js
│       │   ├── CitySelector.js
│       │   └── EventCard.js
│       ├── pages/       # Page components
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Home.js
│       │   ├── Events.js
│       │   ├── EventDetails.js
│       │   ├── Booking.js
│       │   ├── MyBookings.js
│       │   └── Notifications.js
│       ├── services/    # API services
│       │   └── api.js
│       ├── App.js
│       └── index.js
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Step 1: Clone the repository
```bash
cd c:\Users\laksh\OneDrive\Desktop\project
```

### Step 2: Install Backend Dependencies
```bash
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

### Step 4: Configure Environment Variables
Create a `.env` file in the root directory with the following:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookmyshow
JWT_SECRET=your_jwt_secret_key_here_change_in_production
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

**Important:** Replace the values with your actual credentials.

### Step 5: Start MongoDB
Make sure MongoDB is running on your system:

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or start MongoDB manually
mongod
```

### Step 6: Seed the Database (Optional but Recommended)
This will populate the database with sample cities and events:

```bash
node backend/seed.js
```

### Step 7: Start the Backend Server
```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

### Step 8: Start the Frontend (in a new terminal)
```bash
cd frontend
npm start
```

The React app will start on `http://localhost:3000`

## Usage

### 1. Register/Login
- Navigate to `http://localhost:3000`
- Create a new account or login with existing credentials

### 2. Select City
- After login, select your city from the modal
- This will filter events for your selected city

### 3. Browse Events
- Click on any category from the home page (Movies, Stand-up Comedy, Workshops)
- Use the search bar to find specific events
- Sort events by date, venue, or price

### 4. Book Tickets
- Click on any event to view details
- Click "Book Now"
- Select the number of tickets
- Choose your seats from the interactive seat map
- Confirm your booking

### 5. View Bookings
- Click on "My Bookings" in the navbar
- View all your confirmed bookings
- Cancel bookings if needed

### 6. Check Notifications
- Click on "Notifications" in the navbar
- View booking confirmations and event reminders
- Notifications are automatically sent for events happening within 24 hours

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/city` - Update selected city

### Cities
- `GET /api/cities` - Get all cities
- `GET /api/cities/:name` - Get city by name
- `POST /api/cities` - Add new city

### Events
- `GET /api/events` - Get all events (with filters)
- `GET /api/events/category/:category` - Get events by category
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create new event

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/my-bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `PUT /api/notifications/read-all` - Mark all as read
- `GET /api/notifications/unread-count` - Get unread count

## Features Breakdown

### 1. City Selection
Users can select their city, and all events are filtered based on the selected city.

### 2. Event Categories
Three main categories:
- **Movies** - Latest movie screenings
- **Stand-up Comedy** - Live comedy shows
- **Workshops** - Educational and skill-building workshops

### 3. Search & Sort
- Search by event name, artist name, or venue
- Sort by date, venue, or price
- Real-time filtering

### 4. Seat Selection
- Interactive 10x10 seat map
- Visual indication of available, selected, and booked seats
- Seat number display
- Real-time availability

### 5. Booking System
- Multi-step booking process
- Seat selection validation
- Automatic seat inventory management
- Booking confirmation with unique booking ID

### 6. Notification System
- Booking confirmations
- Event reminders (24 hours before event)
- Automated notifications using node-cron
- Read/unread status tracking

## Scheduled Tasks

The application runs a cron job every day at 9 AM to:
- Check for events happening in the next 24 hours
- Send reminder notifications to users with bookings
- Prevent duplicate notifications

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation
- CORS enabled

## Future Enhancements

- Payment gateway integration
- Email/SMS notifications
- QR code for tickets
- Event recommendations
- User reviews and ratings
- Admin dashboard
- Multiple show timings
- Dynamic pricing
- Seat type categories (Premium, Regular, etc.)
- Real-time seat updates with WebSockets

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the MONGODB_URI in .env file
- Verify MongoDB service is started

### Port Already in Use
- Change the PORT in .env file
- Kill the process using the port:
  ```bash
  # Windows PowerShell
  Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
  ```

### Frontend Not Loading
- Clear browser cache
- Delete node_modules and reinstall:
  ```bash
  rm -rf node_modules
  npm install
  ```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is created for educational purposes.

## Contact

For any queries or issues, please create an issue in the repository.

---

**Happy Booking! 🎉**
