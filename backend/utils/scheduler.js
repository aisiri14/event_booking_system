const cron = require('node-cron');
const Notification = require('../models/Notification');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

// Run every day at 9 AM to check for upcoming events
const scheduleNotifications = () => {
  cron.schedule('0 9 * * *', async () => {
    try {
      console.log('Running notification scheduler...');
      
      // Get events happening in the next 24 hours
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      
      const dayAfterTomorrow = new Date(tomorrow);
      dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

      const upcomingEvents = await Event.find({
        date: { $gte: tomorrow, $lt: dayAfterTomorrow },
        isActive: true
      });

      // For each upcoming event, notify users who have booked tickets
      for (const event of upcomingEvents) {
        const bookings = await Booking.find({ 
          event: event._id, 
          status: 'confirmed' 
        });

        for (const booking of bookings) {
          // Check if notification already sent
          const existingNotification = await Notification.findOne({
            user: booking.user,
            event: event._id,
            type: 'event_reminder',
            createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
          });

          if (!existingNotification) {
            const notification = new Notification({
              user: booking.user,
              event: event._id,
              message: `Reminder: ${event.name} is happening tomorrow at ${event.time}. Venue: ${event.venue}`,
              type: 'event_reminder'
            });
            await notification.save();
          }
        }
      }

      console.log(`Sent reminders for ${upcomingEvents.length} upcoming events`);
    } catch (error) {
      console.error('Error in notification scheduler:', error);
    }
  });

  console.log('Notification scheduler initialized');
};

module.exports = scheduleNotifications;
