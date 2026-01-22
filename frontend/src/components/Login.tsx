import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersApi } from '../services/api';
import './Login.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Try to get existing user first
      let user;
      try {
        const response = await usersApi.getByEmail(email);
        user = response.data;
      } catch (err: any) {
        // If 404, user doesn't exist, create new one
        if (err.response?.status === 404) {
          try {
            const response = await usersApi.create(username, email);
            user = response.data;
          } catch (createErr: any) {
            throw createErr;
          }
        } else {
          // Other error (network, server, etc.)
          throw err;
        }
      }

      // Store user ID in localStorage
      localStorage.setItem('userId', user.id);
      localStorage.setItem('username', user.username);
      // Reload to update auth state
      window.location.href = '/';
    } catch (err: any) {
      console.error('Login error:', err);
      if (err.code === 'ECONNREFUSED' || err.message?.includes('Network Error')) {
        setError('Cannot connect to server. Make sure the backend is running on port 5001.');
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.response?.status === 409) {
        setError('A user with this email already exists. Please use a different email.');
      } else {
        setError(`Failed to login: ${err.message || 'Unknown error'}. Please check the console for details.`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Voice Coding Practice</h1>
        <p className="subtitle">Practice voicing your thoughts while coding</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Loading...' : 'Start Practicing'}
          </button>
        </form>
      </div>
    </div>
  );
}

