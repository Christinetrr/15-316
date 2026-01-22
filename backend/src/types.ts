export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  starterCode: string;
  testCases: TestCase[];
  hints?: string[];
  examples?: Example[];
  constraints?: string[];
  tags?: string[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  inputValue?: any;
  expectedValue?: any;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface PracticeSession {
  id: string;
  userId: string;
  problemId: string;
  code: string;
  audioRecordings: AudioRecording[];
  startTime: string;
  endTime?: string;
  completed: boolean;
}

export interface AudioRecording {
  id: string;
  timestamp: string;
  duration: number;
  audioUrl?: string;
}

export interface SessionProgress {
  sessionId: string;
  problemId: string;
  timeSpent: number;
  codeChanges: number;
  voiceTime: number;
}

