# Voice Coding Practice Platform

A habit and behavioral training platform for CS jobseekers in Pittsburgh to practice voicing their thoughts while coding during online interviews.

## Project Structure

```
.
├── frontend/          # React + TypeScript + Vite frontend
├── backend/           # Node.js + Express + TypeScript backend
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Development

- Backend API: `http://localhost:5000`
- Frontend: `http://localhost:3000`
- The frontend is configured to proxy API requests to the backend

## Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features

### ✅ Implemented Features

1. **Code Editor**
   - Monaco Editor integration for syntax highlighting and code editing
   - Real-time code updates saved to practice sessions

2. **Voice Recording**
   - Record audio while coding to practice voicing your thoughts
   - Start/stop recording with visual indicators
   - Recording duration tracking

3. **Practice Sessions**
   - Create and manage coding practice sessions
   - Track code changes and audio recordings
   - Session completion tracking

4. **Problem Library**
   - Pre-loaded coding problems (Two Sum, Reverse Linked List, Binary Tree Maximum Path Sum)
   - Difficulty levels (Easy, Medium, Hard)
   - Problem descriptions, test cases, and hints

5. **User Authentication**
   - Simple user registration/login system
   - User session management with localStorage
   - User-specific practice sessions

6. **Practice Interface**
   - Split-screen layout: problem description on left, code editor and voice recorder on right
   - Real-time code synchronization
   - Session statistics (recordings count, time spent)

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- React Router
- Axios
- Monaco Editor (@monaco-editor/react)

### Backend
- Node.js
- Express
- TypeScript
- CORS
- dotenv
- UUID (for ID generation)

## API Endpoints

### Problems
- `GET /api/problems` - Get all problems
- `GET /api/problems/:id` - Get problem by ID

### Sessions
- `POST /api/sessions` - Create a new practice session
- `GET /api/sessions/:id` - Get session by ID
- `GET /api/sessions/user/:userId` - Get all sessions for a user
- `PATCH /api/sessions/:id/code` - Update session code
- `POST /api/sessions/:id/audio` - Add audio recording to session
- `PATCH /api/sessions/:id/complete` - Complete a session

### Users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/email/:email` - Get user by email

## Usage

1. Start both servers (backend and frontend)
2. Navigate to `http://localhost:3000`
3. Login with your username and email
4. Select a problem from the problem list
5. Start coding and use the voice recorder to practice voicing your thoughts
6. Complete the session when done

## Next Steps (Future Enhancements)

- Audio playback and analysis
- Voice clarity feedback
- Code execution and testing
- Progress tracking and analytics
- More coding problems
- Database integration (currently using in-memory storage)
- Audio file storage (currently storing metadata only)

