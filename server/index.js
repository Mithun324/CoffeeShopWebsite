const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const contactRoutes = require('./routes/contact');

const connectDB = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🔥 Dark Roast Pro API running on http://localhost:${PORT}`);
});
