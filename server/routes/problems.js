const express = require('express');
const Problem = require('../models/Problem');

const router = express.Router();

// Get problems by topic
router.get('/', async (req, res) => {
  const { topicId } = req.query;
  try {
    const problems = await Problem.find({ topicId }).sort({ order: 1 });
    res.json(problems);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;