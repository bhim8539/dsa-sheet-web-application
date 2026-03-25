const express = require('express');
const Topic = require('../models/Topic');

const router = express.Router();

// Get all topics
router.get('/', async (req, res) => {
  try {
    const topics = await Topic.find().sort({ order: 1 });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;