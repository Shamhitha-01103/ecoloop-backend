require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/db');   // Connect to database

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint - displays welcome message
app.get('/', (req, res) => {
  res.send('🌱 Welcome to Ecoloop Backend!');
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.send('✅ Server is running!');
});

// Mount routes (we'll add these later)
// Mount routes


app.use('/api/auth', require('./routes/auth'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/waste', require('./routes/waste'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
