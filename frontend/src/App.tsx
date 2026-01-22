import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProblemList from './components/ProblemList';
import PracticeSession from './components/PracticeSession';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ProblemList />} />
          <Route path="/practice/:problemId" element={<PracticeSession />} />
          {/* Redirect any old /login routes to home */}
          <Route path="/login" element={<Navigate to="/" replace />} />
          {/* Catch-all: redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

