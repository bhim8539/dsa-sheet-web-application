const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
  title: { type: String, required: true },
  description: String,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  youtubeLink: String,
  leetcodeLink: String,
  codeforcesLink: String,
  articleLink: String,
  order: Number,
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);