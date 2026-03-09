// Create this NEW file
import { paymentAPI, bookingAPI } from '../services/api';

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