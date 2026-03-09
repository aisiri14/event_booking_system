import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateCity: (city) => api.put('/auth/city', { city }),
};

// City APIs
export const cityAPI = {
  getAll: () => api.get('/cities'),
  getByName: (name) => api.get(`/cities/${name}`),
};

// Event APIs
export const eventAPI = {
  getAll: (params) => api.get('/events', { params }),
  getByCategory: (category, params) => api.get(`/events/category/${category}`, { params }),
  getById: (id) => api.get(`/events/${id}`),
};

// Booking APIs
export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my-bookings'),
  cancel: (id) => api.delete(`/bookings/${id}`),
};

// Notification APIs
export const notificationAPI = {
  getAll: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  getUnreadCount: () => api.get('/notifications/unread-count'),
};

// Payment APIs
export const paymentAPI = {
  createOrder: (data) => api.post('/payment/create-order', data),
  verifyPayment: (data) => api.post('/payment/verify-payment', data),
};

export default api;

// Handle Razorpay Payment
export const handleRazorpayPayment = async (eventData, selectedSeats, totalAmount, navigate) => {
  try {
    console.log('Creating order...', { eventData, selectedSeats, totalAmount });
    
    const orderResponse = await paymentAPI.createOrder({
      amount: totalAmount,
      eventId: eventData._id,
      seats: selectedSeats
    });

    console.log('Order created:', orderResponse.data);

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: orderResponse.data.amount,
      currency: orderResponse.data.currency,
      name: 'BookMyShow',
      description: eventData.name,
      order_id: orderResponse.data.id,
      handler: async function (response) {
        try {
          const verifyResponse = await paymentAPI.verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature
          });

          if (verifyResponse.data.success) {
            await bookingAPI.create({
              eventId: eventData._id,
              seats: selectedSeats,
              totalAmount: totalAmount,
              paymentId: response.razorpay_payment_id
            });

            navigate('/my-bookings', {
              state: { message: 'Booking confirmed successfully!' }
            });
          }
        } catch (error) {
          console.error('Payment verification failed:', error);
          alert('Payment verification failed. Please contact support.');
        }
      },
      theme: {
        color: '#dc3558'
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      alert('Payment failed: ' + response.error.description);
    });
    rzp.open();
  } catch (error) {
    console.error('Error initiating payment:', error);
    throw error;
  }
};
