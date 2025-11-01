require('dotenv').config();

const mongoose = require('mongoose');

console.log('MongoDB URI:', process.env.MONGODB_URI);  // Debug: ensure URI is loaded

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));
