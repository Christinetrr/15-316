# Voice Coding Practice Platform

A comprehensive training platform for CS jobseekers to practice voicing their thoughts while solving coding problems. Unlike LeetCode, this platform focuses on helping you articulate your thought process while coding, preparing you for technical interviews.

## 🎯 Key Features

### ✅ Fully Implemented

1. **LeetCode-Style Problem Library**
   - 6+ coding problems with varying difficulty (Easy, Medium, Hard)
   - Detailed problem descriptions with examples and explanations
   - Constraints and hints for each problem
   - Problem tags (Array, Hash Table, Dynamic Programming, etc.)

2. **Code Editor & Execution**
   - Monaco Editor with syntax highlighting
   - Real-time code editing
   - **Run Tests** - Execute your code against test cases
   - **Submit** - Validate your solution
   - Test results with detailed feedback (passed/failed, expected vs actual)

3. **Voice Practice System**
   - Record audio while coding to practice voicing your thoughts
   - Start/stop recording with visual indicators
   - Recording duration tracking
   - Multiple recordings per session

4. **Practice Session Management**
   - Automatic session creation when starting a problem
   - Real-time code synchronization
   - Session timer tracking
   - Session statistics (recordings, time spent, code changes)
   - Complete session tracking

5. **Problem Discovery**
   - Search problems by title, description, or tags
   - Filter by difficulty (Easy, Medium, Hard, All)
   - Professional card-based problem display
   - Problem metadata (test cases, tags, difficulty)

6. **Professional UI/UX**
   - Modern, clean interface
   - Split-screen practice layout
   - Responsive design
   - Professional color scheme and typography

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd 15316
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Backend runs on `http://localhost:5000`

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:3000`

4. **Open your browser**
Navigate to `http://localhost:3000`

## 📚 Problem Library

The platform includes the following problems:

### Easy
- **Two Sum** - Array, Hash Table
- **Best Time to Buy and Sell Stock** - Array, Dynamic Programming
- **Valid Parentheses** - String, Stack

### Medium
- **Reverse Linked List** - Linked List, Recursion
- **Longest Substring Without Repeating Characters** - Hash Table, String, Sliding Window

### Hard
- **Binary Tree Maximum Path Sum** - Dynamic Programming, Tree, DFS

Each problem includes:
- Detailed description with examples
- Constraints
- Test cases
- Hints (toggleable)
- Starter code template

## 🎮 How to Use

1. **Browse Problems**
   - View all available problems on the home page
   - Use search to find specific problems
   - Filter by difficulty level

2. **Start Practicing**
   - Click on any problem card to start a practice session
   - Read the problem description, examples, and constraints
   - Review hints if needed (click "Show Hints")

3. **Code & Voice**
   - Write your solution in the code editor
   - Click "🎤 Start Recording" to begin voicing your thoughts
   - Explain your approach, thought process, and reasoning while coding
   - Stop recording when done

4. **Test Your Solution**
   - Click "▶ Run Tests" to execute your code against test cases
   - Review test results (passed/failed with details)
   - Fix any issues and run tests again
   - Click "✓ Submit" when ready

5. **Track Progress**
   - Monitor session timer
   - View number of recordings made
   - See code change status
   - Complete session when finished

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Monaco Editor** - Code editor
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **VM2** - Safe code execution
- **UUID** - ID generation

## 📡 API Endpoints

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

### Code Execution
- `POST /api/execute` - Execute code and run test cases

### Users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/email?email=...` - Get user by email

## 🎨 Features in Detail

### Code Execution
- Safe code execution using VM2 sandbox
- Automatic test case validation
- Detailed error reporting
- Test result visualization (passed/failed)

### Voice Recording
- Browser-based audio capture
- Multiple recordings per session
- Recording duration tracking
- Visual recording indicators

### Session Tracking
- Automatic session creation
- Real-time code synchronization
- Session timer
- Progress statistics

## 🔒 Security

- Code execution runs in a sandboxed VM2 environment
- Input validation on all API endpoints
- CORS protection
- Safe handling of user code

## 📝 Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚧 Future Enhancements

- [ ] Audio playback and analysis
- [ ] Voice clarity feedback using speech recognition
- [ ] More coding problems (50+ problems)
- [ ] User progress dashboard with statistics
- [ ] Session history and replay
- [ ] Code execution time tracking
- [ ] Leaderboard and achievements
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Audio file storage (AWS S3/Cloudinary)
- [ ] User authentication with JWT
- [ ] Problem difficulty adjustment based on performance
- [ ] Collaborative coding sessions
- [ ] Export session recordings

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built for CS jobseekers in Pittsburgh and beyond** 🚀
