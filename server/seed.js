const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Topic = require('./models/Topic');
const Problem = require('./models/Problem');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dsa-sheet';

const topics = [
  { name: 'Arrays', description: 'Core array operations and patterns', order: 1 },
  { name: 'Strings', description: 'String traversal and transformations', order: 2 },
  { name: 'Linked Lists', description: 'Singly and doubly linked list problems', order: 3 },
  { name: 'Trees', description: 'Binary tree and BST questions', order: 4 }
];

const problems = [
  {
    topicName: 'Arrays',
    title: 'Two Sum',
    description: 'Find two numbers that add to a target',
    difficulty: 'Easy',
    codeforcesLink: 'https://codeforces.com',
    order: 1
  },
  {
    topicName: 'Arrays',
    title: 'Subarray Sum Equals K',
    description: 'Count subarrays whose sum equals k',
    difficulty: 'Medium',
    order: 2
  },
  {
    topicName: 'Strings',
    title: 'Longest Palindromic Substring',
    description: 'Find the longest palindrome inside a string',
    difficulty: 'Medium',
    order: 1
  },
  {
    topicName: 'Linked Lists',
    title: 'Detect Cycle',
    description: 'Detect cycle using fast/slow pointers',
    difficulty: 'Easy',
    order: 1
  },
  {
    topicName: 'Trees',
    title: 'Validate Binary Search Tree',
    description: 'Check if a binary tree is a valid BST',
    difficulty: 'Medium',
    order: 1
  }
];

(async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected for seeding.');

    // Clear existing data (optional)
    await Topic.deleteMany({});
    await Problem.deleteMany({});

    const createdTopics = await Topic.insertMany(topics);
    console.log(`Inserted ${createdTopics.length} topics.`);

    const topicMap = createdTopics.reduce((acc, t) => ({ ...acc, [t.name]: t._id }), {});

    const problemsWithIds = problems.map((p) => ({
      topicId: topicMap[p.topicName],
      title: p.title,
      description: p.description,
      difficulty: p.difficulty,
      youtubeLink: p.youtubeLink || '',
      codeforcesLink: p.codeforcesLink || '',
      articleLink: p.articleLink || '',
      order: p.order || 0
    }));

    const createdProblems = await Problem.insertMany(problemsWithIds);
    console.log(`Inserted ${createdProblems.length} problems.`);

    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
})();