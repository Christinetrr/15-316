import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import problemsRouter from './routes/problems.js';
import sessionsRouter from './routes/sessions.js';
import usersRouter from './routes/users.js';
import executeRouter from './routes/execute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Voice Coding Practice API is running' });
});

// API Routes
app.use('/api/problems', problemsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/users', usersRouter);
app.use('/api/execute', executeRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

