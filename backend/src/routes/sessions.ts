import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { PracticeSession, AudioRecording } from '../types.js';

const router = Router();

// In-memory storage (replace with database in production)
const sessions: PracticeSession[] = [];

// Create a new practice session
router.post('/', (req, res) => {
  const { userId, problemId } = req.body;
  
  if (!userId || !problemId) {
    return res.status(400).json({ error: 'userId and problemId are required' });
  }

  const session: PracticeSession = {
    id: uuidv4(),
    userId,
    problemId,
    code: '',
    audioRecordings: [],
    startTime: new Date().toISOString(),
    completed: false,
  };

  sessions.push(session);
  res.status(201).json(session);
});

// Get session by ID
router.get('/:id', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  res.json(session);
});

// Get all sessions for a user
router.get('/user/:userId', (req, res) => {
  const userSessions = sessions.filter(s => s.userId === req.params.userId);
  res.json(userSessions);
});

// Update session code
router.patch('/:id/code', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  session.code = req.body.code || session.code;
  res.json(session);
});

// Add audio recording to session
router.post('/:id/audio', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const recording: AudioRecording = {
    id: uuidv4(),
    timestamp: new Date().toISOString(),
    duration: req.body.duration || 0,
    audioUrl: req.body.audioUrl,
  };

  session.audioRecordings.push(recording);
  res.status(201).json(recording);
});

// Complete session
router.patch('/:id/complete', (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  session.completed = true;
  session.endTime = new Date().toISOString();
  res.json(session);
});

export default router;

