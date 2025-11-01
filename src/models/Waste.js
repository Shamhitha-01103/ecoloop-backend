const mongoose = require('mongoose');

const wasteSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  category: { 
    type: String,
    enum: ['plastic', 'paper', 'metal', 'glass', 'organic', 'other'],
    required: true 
  },
  quantity: { 
    type: Number, 
    required: true 
  },
  recycled: { 
    type: Boolean, 
    default: false 
  },
  timestamp: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Waste', wasteSchema);
