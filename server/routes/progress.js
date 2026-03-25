const express = require('express');
const UserProgress = require('../models/UserProgress');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user's progress
router.get('/', auth, async (req, res) => {
  try {
    const progress = await UserProgress.find({ userId: req.user.id });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update progress
router.patch('/:problemId', auth, async (req, res) => {
  const { completed } = req.body;
  try {
    let progress = await UserProgress.findOne({ userId: req.user.id, problemId: req.params.problemId });
    if (!progress) {
      progress = new UserProgress({ userId: req.user.id, problemId: req.params.problemId, completed });
    } else {
      progress.completed = completed;
      if (completed) progress.completedAt = new Date();
    }
    await progress.save();
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;