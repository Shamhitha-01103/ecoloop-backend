const router = require('express').Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

// Log activity
router.post('/', auth, async (req, res) => {
  try {
    const { type, data } = req.body;
    
    // Calculate emissions (simple example)
    const emissions = calculateEmissions(type, data);
    
    const activity = await Activity.create({
      user: req.user.id,
      type,
      data,
      emissions
    });
    
    res.status(201).json({
      message: 'Activity logged successfully',
      activity
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user activities
router.get('/', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user.id })
      .sort('-timestamp')
      .limit(50);
    
    res.json({
      count: activities.length,
      activities
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Simple emission calculation (replace with real formula)
function calculateEmissions(type, data) {
  if (type === 'transport') {
    // Example: 0.2 kg CO2 per km by car
    return (data.distance || 0) * 0.2;
  } else if (type === 'energy') {
    // Example: 0.5 kg CO2 per kWh
    return (data.kwh || 0) * 0.5;
  }
  return 10; // Default
}

module.exports = router;
