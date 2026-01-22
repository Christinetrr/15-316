import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { problemsApi, Problem } from '../services/api';
import './ProblemList.css';

export default function ProblemList() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [filteredProblems, setFilteredProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const navigate = useNavigate();

  useEffect(() => {
    loadProblems();
  }, []);

  useEffect(() => {
    filterProblems();
  }, [problems, searchQuery, difficultyFilter]);

  const loadProblems = async () => {
    try {
      console.log('Fetching problems from API...');
      const response = await problemsApi.getAll();
      console.log('API Response:', response);
      console.log('Loaded problems:', response.data);
      
      if (response.data && Array.isArray(response.data)) {
        setProblems(response.data);
        setFilteredProblems(response.data); // Initialize filtered problems
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error: any) {
      console.error('Error loading problems:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response,
        code: error.code,
      });
      
      // Show detailed error to user
      const errorMessage = error.response 
        ? `Server error: ${error.response.status} - ${error.response.statusText}`
        : error.code === 'ECONNREFUSED' || error.message?.includes('Network')
        ? 'Cannot connect to backend server. Make sure it\'s running on port 5001.'
        : `Failed to load problems: ${error.message}`;
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const filterProblems = () => {
    let filtered = problems;

    // Filter by difficulty
    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(p => p.difficulty === difficultyFilter);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    setFilteredProblems(filtered);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#4caf50';
      case 'medium':
        return '#ff9800';
      case 'hard':
        return '#f44336';
      default:
        return '#666';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading problems...</div>
      </div>
    );
  }

  if (problems.length === 0 && !loading) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>⚠️ No Problems Found</h2>
          <p>Unable to load problems. Please check:</p>
          <ul>
            <li>Backend server is running on port 5001</li>
            <li>API endpoint is accessible</li>
            <li>Check browser console for errors</li>
          </ul>
          <button onClick={loadProblems} className="retry-button">
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="problem-list">
      <div className="problem-list-header">
        <div className="header-content">
          <div className="header-icon">🎤</div>
          <div>
            <h1>Voice Coding Practice Platform</h1>
            <p className="subtitle">Master the art of voicing your thoughts while coding. Practice explaining your approach, reasoning, and solutions out loud—just like in real interviews.</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-card">
            <div className="stat-number">{problems.length}</div>
            <div className="stat-label">Problems</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{problems.filter(p => p.difficulty === 'easy').length}</div>
            <div className="stat-label">Easy</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{problems.filter(p => p.difficulty === 'medium').length}</div>
            <div className="stat-label">Medium</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{problems.filter(p => p.difficulty === 'hard').length}</div>
            <div className="stat-label">Hard</div>
          </div>
        </div>
      </div>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search problems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="difficulty-filters">
          <button
            className={`filter-btn ${difficultyFilter === 'all' ? 'active' : ''}`}
            onClick={() => setDifficultyFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${difficultyFilter === 'easy' ? 'active' : ''}`}
            onClick={() => setDifficultyFilter('easy')}
          >
            Easy
          </button>
          <button
            className={`filter-btn ${difficultyFilter === 'medium' ? 'active' : ''}`}
            onClick={() => setDifficultyFilter('medium')}
          >
            Medium
          </button>
          <button
            className={`filter-btn ${difficultyFilter === 'hard' ? 'active' : ''}`}
            onClick={() => setDifficultyFilter('hard')}
          >
            Hard
          </button>
        </div>
      </div>

      <div className="problems-stats">
        <span>{filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''} found</span>
      </div>

      <div className="problems-grid">
        {filteredProblems.length === 0 ? (
          <div className="no-problems">No problems found matching your criteria.</div>
        ) : (
          filteredProblems.map((problem) => (
            <div
              key={problem.id}
              className="problem-card"
              onClick={() => navigate(`/practice/${problem.id}`)}
            >
              <div className="problem-header">
                <h3>{problem.title}</h3>
                <span
                  className="difficulty-badge"
                  style={{ backgroundColor: getDifficultyColor(problem.difficulty) }}
                >
                  {problem.difficulty}
                </span>
              </div>
              <p className="problem-description">{problem.description.substring(0, 150)}...</p>
              <div className="problem-footer">
                <div className="problem-meta">
                  <span>{problem.testCases.length} test cases</span>
                  {problem.tags && problem.tags.length > 0 && (
                    <div className="problem-tags">
                      {problem.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="tag-small">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
