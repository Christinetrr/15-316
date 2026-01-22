import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CodeEditor from './CodeEditor';
import VoiceRecorder from './VoiceRecorder';
import { problemsApi, sessionsApi, Problem, PracticeSession as PracticeSessionType } from '../services/api';
import './PracticeSession.css';

export default function PracticeSession() {
  const { problemId } = useParams<{ problemId: string }>();
  const navigate = useNavigate();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [session, setSession] = useState<PracticeSessionType | null>(null);
  const [code, setCode] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId') || 'default-user';

  useEffect(() => {
    if (problemId) {
      loadProblem();
      createSession();
    }
  }, [problemId]);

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

  const handleRecordingComplete = async (audioBlob: Blob, duration: number) => {
    if (!session) return;

    // In a real app, you'd upload the audio blob to a storage service
    // For now, we'll just store the metadata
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

  if (loading) {
    return <div className="loading">Loading practice session...</div>;
  }

  if (!problem || !session) {
    return <div className="error">Problem or session not found</div>;
  }

  return (
    <div className="practice-session">
      <div className="session-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Problems
        </button>
        <h1>{problem.title}</h1>
        <button className="complete-button" onClick={handleCompleteSession}>
          Complete Session
        </button>
      </div>

      <div className="session-content">
        <div className="problem-panel">
          <div className="problem-info">
            <div className="difficulty-badge" data-difficulty={problem.difficulty}>
              {problem.difficulty}
            </div>
            <h2>Problem Description</h2>
            <p>{problem.description}</p>

            <h3>Test Cases</h3>
            <div className="test-cases">
              {problem.testCases.map((testCase, index) => (
                <div key={index} className="test-case">
                  <div className="test-input">
                    <strong>Input:</strong> {testCase.input}
                  </div>
                  <div className="test-output">
                    <strong>Expected:</strong> {testCase.expectedOutput}
                  </div>
                </div>
              ))}
            </div>

            {problem.hints && problem.hints.length > 0 && (
              <>
                <h3>Hints</h3>
                <ul className="hints">
                  {problem.hints.map((hint, index) => (
                    <li key={index}>{hint}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="coding-panel">
          <div className="editor-container">
            <div className="panel-header">
              <h2>Code Editor</h2>
            </div>
            <CodeEditor code={code} onChange={handleCodeChange} />
          </div>

          <div className="voice-panel">
            <div className="panel-header">
              <h2>Voice Practice</h2>
            </div>
            <VoiceRecorder
              isRecording={isRecording}
              onStartRecording={() => setIsRecording(true)}
              onStopRecording={() => setIsRecording(false)}
              onRecordingComplete={handleRecordingComplete}
            />
            <div className="session-stats">
              <p>
                <strong>Recordings:</strong> {session.audioRecordings.length}
              </p>
              <p>
                <strong>Session Time:</strong>{' '}
                {Math.floor(
                  (new Date().getTime() - new Date(session.startTime).getTime()) /
                    1000 /
                    60
                )}{' '}
                minutes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

