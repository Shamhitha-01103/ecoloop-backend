const router = require('express').Router();
const auth = require('../middleware/auth');
const Waste = require('../models/Waste');

// Log waste
router.post('/', auth, async (req, res) => {
  try {
    const waste = await Waste.create({
      user: req.user.id,
      ...req.body
    });
    
    res.status(201).json({
      message: 'Waste logged successfully',
      waste
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user waste records
router.get('/', auth, async (req, res) => {
  try {
    const records = await Waste.find({ user: req.user.id })
      .sort('-timestamp');
    
    res.json({
      count: records.length,
      records
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
