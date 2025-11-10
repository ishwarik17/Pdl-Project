import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// Get all feedback
router.get('/', async (req, res) => {
  try {
    const { sort } = req.query;
    const sortOption = sort === '-created_date' ? { created_date: -1 } : { created_date: 1 };
    const feedback = await Feedback.find().sort(sortOption);
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single feedback
router.get('/:id', async (req, res) => {
  try {
    const feedbackItem = await Feedback.findById(req.params.id);
    if (!feedbackItem) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json(feedbackItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create feedback
router.post('/', async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.status(201).json(feedback);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update feedback (e.g., add response)
router.put('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json(feedback);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete feedback
router.delete('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;


