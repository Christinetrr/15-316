import { Router } from 'express';
import { problems } from '../data/problems.js';

const router = Router();

// Get all problems
router.get('/', (req, res) => {
  res.json(problems);
});

// Get problem by ID
router.get('/:id', (req, res) => {
  const problem = problems.find(p => p.id === req.params.id);
  if (!problem) {
    return res.status(404).json({ error: 'Problem not found' });
  }
  res.json(problem);
});

export default router;

