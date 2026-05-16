import express from 'express';
import Feedback from '../models/feedback.js';

const router = express.Router();

// Add feedback
router.post('/', async (req, res) => {
  const feedback = await Feedback.create(req.body);
  res.status(201).json(feedback);
});

// Get all feedbacks
router.get('/', async (req, res) => {
  const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  res.json(feedbacks);
});

export default router;
