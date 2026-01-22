import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CodeEditor from './CodeEditor';
import VoiceRecorder from './VoiceRecorder';
import VoicePracticeGuide from './VoicePracticeGuide';
import { problemsApi, sessionsApi, executeApi, Problem, PracticeSession as PracticeSessionType } from '../services/api';
import './PracticeSession.css';

interface TestResult {
  testCase: number;
  passed: boolean;
  input: string;
  expected: any;
  actual: any;
  error: string | null;
}

export default function PracticeSession() {
  const { problemId } = useParams<{ problemId: string }>();
  const navigate = useNavigate();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [session, setSession] = useState<PracticeSessionType | null>(null);
  const [code, setCode] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(true);
  const [testResults, setTestResults] = useState<TestResult[] | null>(null);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const userId = localStorage.getItem('userId') || 'default-user';

  useEffect(() => {
    if (problemId) {
      loadProblem();
      createSession();
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [problemId]);

  useEffect(() => {
    if (session) {
      intervalRef.current = window.setInterval(() => {
        setSessionTime(Math.floor((new Date().getTime() - new Date(session.startTime).getTime()) / 1000));
      }, 1000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [session]);

  const loadProblem = async () => {
    if (!problemId) return;
    try {
      const response = await problemsApi.getById(problemId);
      setProblem(response.data);
      setCode(response.data.starterCode);
    } catch (error) {
      console.error('Error loading problem:', error);
    }
  };

  const createSession = async () => {
    if (!problemId) return;
    try {
      const response = await sessionsApi.create(userId, problemId);
      setSession(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error creating session:', error);
      setLoading(false);
    }
  };

  const handleCodeChange = async (value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    if (session) {
      try {
        await sessionsApi.updateCode(session.id, newCode);
      } catch (error) {
        console.error('Error updating code:', error);
      }
    }
  };

  const handleRunTests = async () => {
    if (!problem || !session) return;
    setIsRunningTests(true);
    setTestResults(null);

    try {
      const response = await executeApi.runTests(code, problem.testCases);
      setTestResults(response.data.results);
    } catch (error: any) {
      console.error('Error running tests:', error);
      setTestResults([{
        testCase: 1,
        passed: false,
        input: '',
        expected: '',
        actual: null,
        error: error.response?.data?.message || 'Failed to execute code',
      }]);
    } finally {
      setIsRunningTests(false);
    }
  };

  const handleSubmit = async () => {
    await handleRunTests();
    // Could add submission logic here
  };

  const handleRecordingComplete = async (audioBlob: Blob, duration: number) => {
    if (!session) return;

    try {
      await sessionsApi.addAudio(session.id, duration);
      console.log('Audio recording saved');
    } catch (error) {
      console.error('Error saving audio:', error);
    }
  };

  const handleCompleteSession = async () => {
    if (!session) return;
    try {
      await sessionsApi.complete(session.id);
      navigate('/');
    } catch (error) {
      console.error('Error completing session:', error);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return <div className="loading">Loading practice session...</div>;
  }

  if (!problem || !session) {
    return <div className="error">Problem or session not found</div>;
  }

  const passedTests = testResults ? testResults.filter(r => r.passed).length : 0;
  const totalTests = problem.testCases.length;

  return (
    <div className="practice-session">
      <div className="session-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Problems
        </button>
        <div className="header-center">
          <h1>{problem.title}</h1>
          <div className="problem-meta">
            <span className={`difficulty-badge ${problem.difficulty}`}>{problem.difficulty}</span>
            <div className="session-timer-container">
              <span className="timer-icon">⏱️</span>
              <span className="session-timer">{formatTime(sessionTime)}</span>
            </div>
          </div>
        </div>
        <button className="complete-button" onClick={handleCompleteSession}>
          Complete Session
        </button>
      </div>

      <div className="session-content">
        <div className="problem-panel">
          <div className="problem-info">
            <div className="section">
              <h2>Description</h2>
              <div className="description-text" dangerouslySetInnerHTML={{ __html: problem.description.replace(/`([^`]+)`/g, '<code>$1</code>') }} />
            </div>

            {problem.examples && problem.examples.length > 0 && (
              <div className="section">
                <h2>Examples</h2>
                {problem.examples.map((example, index) => (
                  <div key={index} className="example">
                    <div className="example-input">
                      <strong>Input:</strong> <code>{example.input}</code>
                    </div>
                    <div className="example-output">
                      <strong>Output:</strong> <code>{example.output}</code>
                    </div>
                    {example.explanation && (
                      <div className="example-explanation">
                        <strong>Explanation:</strong> {example.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {problem.constraints && problem.constraints.length > 0 && (
              <div className="section">
                <h2>Constraints</h2>
                <ul className="constraints">
                  {problem.constraints.map((constraint, index) => (
                    <li key={index}>{constraint}</li>
                  ))}
                </ul>
              </div>
            )}

            {problem.hints && problem.hints.length > 0 && (
              <div className="section">
                <button className="hints-toggle" onClick={() => setShowHints(!showHints)}>
                  {showHints ? 'Hide' : 'Show'} Hints ({problem.hints.length})
                </button>
                {showHints && (
                  <ol className="hints">
                    {problem.hints.map((hint, index) => (
                      <li key={index}>{hint}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}

            {problem.tags && problem.tags.length > 0 && (
              <div className="section">
                <div className="tags">
                  {problem.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="coding-panel">
          <div className="editor-container">
            <div className="panel-header">
              <h2>Code Editor</h2>
              <div className="editor-actions">
                <button 
                  className="run-button" 
                  onClick={handleRunTests}
                  disabled={isRunningTests}
                >
                  {isRunningTests ? 'Running...' : '▶ Run Tests'}
                </button>
                <button 
                  className="submit-button" 
                  onClick={handleSubmit}
                  disabled={isRunningTests}
                >
                  ✓ Submit
                </button>
              </div>
            </div>
            <CodeEditor code={code} onChange={handleCodeChange} />
            
            {testResults && (
              <div className="test-results">
                <div className="test-summary">
                  <h3>Test Results</h3>
                  <div className={`test-status ${passedTests === totalTests ? 'all-passed' : 'some-failed'}`}>
                    {passedTests} / {totalTests} tests passed
                  </div>
                </div>
                <div className="test-details">
                  {testResults.map((result, index) => (
                    <div key={index} className={`test-result ${result.passed ? 'passed' : 'failed'}`}>
                      <div className="test-header">
                        <span className="test-icon">{result.passed ? '✓' : '✗'}</span>
                        <span className="test-name">Test Case {result.testCase}</span>
                      </div>
                      {!result.passed && (
                        <div className="test-error">
                          <div><strong>Input:</strong> {result.input}</div>
                          <div><strong>Expected:</strong> {String(result.expected)}</div>
                          <div><strong>Got:</strong> {result.actual !== null ? String(result.actual) : 'N/A'}</div>
                          {result.error && <div><strong>Error:</strong> {result.error}</div>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="voice-panel">
            <div className="panel-header">
              <h2>🎤 Voice Practice</h2>
              <span className="panel-subtitle">Practice explaining your approach</span>
            </div>
            <VoicePracticeGuide />
            <VoiceRecorder
              isRecording={isRecording}
              onStartRecording={() => setIsRecording(true)}
              onStopRecording={() => setIsRecording(false)}
              onRecordingComplete={handleRecordingComplete}
            />
            <div className="session-stats">
              <div className="stats-header">Session Statistics</div>
              <div className="stat-item">
                <span className="stat-icon">🎙️</span>
                <div>
                  <strong>Recordings:</strong> {session.audioRecordings.length}
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">⏱️</span>
                <div>
                  <strong>Session Time:</strong> {formatTime(sessionTime)}
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">📝</span>
                <div>
                  <strong>Code Status:</strong> {code !== problem.starterCode ? 'Modified' : 'Original'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
