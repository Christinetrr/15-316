import { useState, useRef, useEffect } from 'react';
import './VoiceRecorder.css';

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob, duration: number) => void;
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

interface VoiceFeedback {
  speakingTime: number;
  silenceTime: number;
  wordCount: number;
  averagePause: number;
}

export default function VoiceRecorder({
  onRecordingComplete,
  isRecording,
  onStartRecording,
  onStopRecording,
}: VoiceRecorderProps) {
  const [duration, setDuration] = useState(0);
  const [voiceFeedback, setVoiceFeedback] = useState<VoiceFeedback | null>(null);
  const [recordingStartTime, setRecordingStartTime] = useState<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const intervalRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const silenceStartRef = useRef<number | null>(null);
  const speakingTimeRef = useRef(0);
  const silenceTimeRef = useRef(0);
  const pauseCountRef = useRef(0);

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = window.setInterval(() => {
        setDuration((prev) => prev + 1);
        analyzeAudio();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRecording]);

  const analyzeAudio = () => {
    if (!analyserRef.current) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((a, b) => a + b) / bufferLength;
    const threshold = 30; // Adjust based on testing
    const now = Date.now();

    if (average > threshold) {
      // Speaking detected
      if (silenceStartRef.current) {
        const silenceDuration = (now - silenceStartRef.current) / 1000;
        if (silenceDuration > 0.5) {
          // Pause detected (more than 0.5 seconds)
          pauseCountRef.current++;
          silenceTimeRef.current += silenceDuration;
        }
        silenceStartRef.current = null;
      }
      speakingTimeRef.current += 1; // Add 1 second for this interval
    } else {
      // Silence detected
      if (!silenceStartRef.current) {
        silenceStartRef.current = now;
      }
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Set up audio analysis
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      analyser.fftSize = 256;
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        
        // Calculate feedback
        const totalTime = duration;
        const speakingTime = speakingTimeRef.current;
        const silenceTime = silenceTimeRef.current;
        const averagePause = pauseCountRef.current > 0 ? silenceTime / pauseCountRef.current : 0;
        
        // Estimate word count (rough: ~2 words per second of speaking)
        const estimatedWordCount = Math.round(speakingTime * 2);

        const feedback: VoiceFeedback = {
          speakingTime,
          silenceTime,
          wordCount: estimatedWordCount,
          averagePause: Math.round(averagePause * 10) / 10,
        };

        setVoiceFeedback(feedback);
        onRecordingComplete(audioBlob, duration);
        
        // Reset
        setDuration(0);
        speakingTimeRef.current = 0;
        silenceTimeRef.current = 0;
        pauseCountRef.current = 0;
        silenceStartRef.current = null;
        
        stream.getTracks().forEach((track) => track.stop());
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
      };

      mediaRecorder.start();
      setRecordingStartTime(Date.now());
      setDuration(0);
      speakingTimeRef.current = 0;
      silenceTimeRef.current = 0;
      pauseCountRef.current = 0;
      onStartRecording();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      onStopRecording();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getFeedbackMessage = () => {
    if (!voiceFeedback) return null;

    const speakingPercentage = (voiceFeedback.speakingTime / duration) * 100;
    let message = '';
    let emoji = '';

    if (speakingPercentage > 70) {
      emoji = '🎉';
      message = 'Great! You\'re speaking consistently.';
    } else if (speakingPercentage > 50) {
      emoji = '👍';
      message = 'Good speaking time. Try to explain more as you code.';
    } else {
      emoji = '💡';
      message = 'Try to voice your thoughts more while coding.';
    }

    return { emoji, message };
  };

  const feedback = getFeedbackMessage();

  return (
    <div className="voice-recorder">
      <div className="recorder-controls">
        {!isRecording ? (
          <button
            className="record-button start"
            onClick={startRecording}
            title="Start Recording"
          >
            🎤 Start Recording
          </button>
        ) : (
          <button
            className="record-button stop"
            onClick={stopRecording}
            title="Stop Recording"
          >
            ⏹ Stop Recording
          </button>
        )}
        {isRecording && (
          <div className="recording-indicator">
            <span className="pulse"></span>
            <span className="timer-display">⏱️ {formatTime(duration)}</span>
          </div>
        )}
      </div>
      
      {isRecording && (
        <div className="live-feedback">
          <div className="feedback-item">
            <span className="feedback-label">Speaking:</span>
            <span className="feedback-value">{formatTime(speakingTimeRef.current)}</span>
          </div>
          <div className="feedback-item">
            <span className="feedback-label">Silence:</span>
            <span className="feedback-value">{formatTime(silenceTimeRef.current)}</span>
          </div>
        </div>
      )}

      {voiceFeedback && !isRecording && (
        <div className="voice-feedback-panel">
          <div className="feedback-header">
            <span className="feedback-icon">📊</span>
            <span className="feedback-title">Voice Analysis</span>
          </div>
          <div className="feedback-stats">
            <div className="feedback-stat">
              <div className="stat-label">Speaking Time</div>
              <div className="stat-value">{formatTime(voiceFeedback.speakingTime)}</div>
            </div>
            <div className="feedback-stat">
              <div className="stat-label">Estimated Words</div>
              <div className="stat-value">{voiceFeedback.wordCount}</div>
            </div>
            <div className="feedback-stat">
              <div className="stat-label">Pauses</div>
              <div className="stat-value">{pauseCountRef.current}</div>
            </div>
          </div>
          {feedback && (
            <div className="feedback-message">
              <span className="feedback-emoji">{feedback.emoji}</span>
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      )}

      <p className="recorder-hint">
        Practice voicing your thoughts while coding. Click to start/stop recording.
      </p>
    </div>
  );
}
