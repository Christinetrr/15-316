import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { problemsApi, Problem } from '../services/api';
import './ProblemList.css';

export default function ProblemList() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = async () => {
    try {
      const response = await problemsApi.getAll();
      setProblems(response.data);
    } catch (error) {
      console.error('Error loading problems:', error);
    } finally {
      setLoading(false);
    }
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
    return <div className="loading">Loading problems...</div>;
  }

  return (
    <div className="problem-list">
      <h1>Practice Problems</h1>
      <p className="subtitle">Select a problem to start practicing voicing your thoughts while coding</p>
      <div className="problems-grid">
        {problems.map((problem) => (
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
            <p className="problem-description">{problem.description}</p>
            <div className="problem-footer">
              <span>{problem.testCases.length} test cases</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

