require('dotenv').config();
const { sendOrderConfirmation } = require('./utils/emailService'); // Correct import

// Test email
sendOrderConfirmation('usamarajput531@gmail.com', {
  _id: 'TEST123',
  totalAmount: 100,
  status: 'Pending',
}).then(() => console.log('Test email sent'))
  .catch(err => console.error(err));
