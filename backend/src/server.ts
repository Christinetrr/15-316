import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import problemsRouter from './routes/problems.js';
import sessionsRouter from './routes/sessions.js';
import usersRouter from './routes/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Voice Coding Practice API is running' });
});

// API Routes
app.use('/api/problems', problemsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/users', usersRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

