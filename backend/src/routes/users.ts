import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../types.js';

const router = Router();

// In-memory storage (replace with database in production)
const users: User[] = [];

// Create a new user
router.post('/', (req, res) => {
  const { username, email } = req.body;
  
  if (!username || !email) {
    return res.status(400).json({ error: 'username and email are required' });
  }

  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({ error: 'User already exists' });
  }

  const user: User = {
    id: uuidv4(),
    username,
    email,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  res.status(201).json(user);
});

// Get user by ID
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// Get user by email
router.get('/email/:email', (req, res) => {
  const email = decodeURIComponent(req.params.email);
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

export default router;

