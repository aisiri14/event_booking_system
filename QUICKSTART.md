# Quick Start Guide

## Prerequisites Check
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running
- [ ] Git (optional)

## Installation Steps

### 1. Install Dependencies

**Backend:**
```powershell
cd c:\Users\laksh\OneDrive\Desktop\project
npm install
```

**Frontend:**
```powershell
cd frontend
npm install
cd ..
```

### 2. Configure Environment

The `.env` file is already created. Update these values:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Change to a secure random string
- `EMAIL_USER` & `EMAIL_PASS` - For email notifications (optional)

### 3. Start MongoDB

**Windows:**
```powershell
net start MongoDB
```

Or if not installed as service:
```powershell
mongod
```

### 4. Seed Database (First Time Only)

```powershell
node backend/seed.js
```

This creates sample:
- 7 cities (Mumbai, Delhi, Bangalore, etc.)
- 9 events (3 movies, 3 comedy shows, 3 workshops)

### 5. Start Backend Server

```powershell
npm run dev
```

Server starts at: http://localhost:5000

### 6. Start Frontend (New Terminal)

```powershell
cd frontend
npm start
```

App opens at: http://localhost:3000

## Test the Application

### Sample User Flow:
1. **Register** - Create a new account
2. **Select City** - Choose from Mumbai, Delhi, Bangalore, etc.
3. **Browse** - Click on "Movies", "Stand-up Comedy", or "Workshops"
4. **Search** - Try searching for "Inception" or "Zakir Khan"
5. **Book** - Click on an event, select seats, confirm booking
6. **View Bookings** - Check "My Bookings" to see your tickets
7. **Notifications** - Check notification bell icon

## Default Test Data

### Cities Available:
- Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune

### Sample Events:
**Movies:**
- Inception (Mumbai)
- Interstellar (Delhi)
- The Dark Knight (Bangalore)

**Stand-up Comedy:**
- Laugh Out Loud - Zakir Khan (Mumbai)
- Comedy Nights - Biswa Kalyan Rath (Bangalore)
- Hilarious Hour - Kenny Sebastian (Delhi)

**Workshops:**
- Photography Masterclass (Mumbai)
- Digital Marketing Workshop (Bangalore)
- UI/UX Design Workshop (Hyderabad)

## Troubleshooting

### MongoDB Connection Failed
```powershell
# Check if MongoDB is running
Get-Service MongoDB

# If not running, start it
net start MongoDB
```

### Port 5000 Already in Use
```powershell
# Find and kill the process
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

### Frontend Not Starting
```powershell
cd frontend
rm -rf node_modules
npm install
npm start
```

## Features to Test

✅ User registration and login  
✅ City selection  
✅ Browse events by category  
✅ Search events by name/artist/venue  
✅ Sort events by date/venue/price  
✅ View event details  
✅ Interactive seat selection (10x10 grid)  
✅ Book tickets  
✅ View booking history  
✅ Cancel bookings  
✅ Receive notifications  
✅ Mark notifications as read  

## API Testing (Optional)

Use Postman or similar tools:

### Register User
```
POST http://localhost:5000/api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

### Get Events
```
GET http://localhost:5000/api/events?city=Mumbai&category=movies
```

### Check Server Health
```
GET http://localhost:5000/api/health
```

## Next Steps

After successful setup:
1. Explore the codebase
2. Customize the UI/UX
3. Add your own events
4. Modify the seat layout
5. Integrate payment gateway
6. Deploy to production

## Production Deployment

Before deploying:
- [ ] Change JWT_SECRET to strong random string
- [ ] Update MONGODB_URI to production database
- [ ] Set up email service for notifications
- [ ] Build frontend: `cd frontend && npm run build`
- [ ] Set NODE_ENV=production
- [ ] Configure proper CORS origins
- [ ] Set up SSL/HTTPS
- [ ] Configure environment-specific settings

---

Need help? Check README.md for detailed documentation!
