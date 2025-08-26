const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');
const CategoryRouter = require('./Routes/CategoryRouter');
const OrderRouter = require('./Routes/OrderRouter');
const CartRouter = require('./Routes/CartRouter');
const SearchRouter = require('./Routes/SearchRouter');
const PaymentRouter = require('./Routes/PaymentRouter');
const StripeRouter = require('./Routes/StripeRouter');
const ReviewRouter = require('./Routes/ReviewRouter');
const ContactRouter = require('./Routes/ContactRouter');


require('dotenv').config();
require('./Models/db');
const PORT = process.env.PORT || 8080;

// Middleware setup
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
app.use(cookieParser()); // move this above the routes
app.use(bodyParser.json());

// Routes
app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);
app.use('/categories', CategoryRouter);
app.use('/orders', OrderRouter);
app.use('/cart', CartRouter);
app.use('/api/search', SearchRouter);
app.use('/api/payments', PaymentRouter);
app.use('/reviews', ReviewRouter);
app.use('/stripe', StripeRouter);
app.use("/contact", ContactRouter);
app.use("/admin/contacts", ContactRouter);
app.get("/test", (req, res) => res.send("Server is running"));




// Test endpoint
app.get('/ping', (req, res) => {
    res.send('PONG');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
