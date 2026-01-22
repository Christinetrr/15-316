import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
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
  testCases: Array<{ input: string; expectedOutput: string; inputValue?: any; expectedValue?: any }>;
  hints?: string[];
  examples?: Array<{ input: string; output: string; explanation?: string }>;
  constraints?: string[];
  tags?: string[];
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

// API functions
export const problemsApi = {
  getAll: () => api.get<Problem[]>('/problems'),
  getById: (id: string) => api.get<Problem>(`/problems/${id}`),
};

export const sessionsApi = {
  create: (userId: string, problemId: string) =>
    api.post<PracticeSession>('/sessions', { userId, problemId }),
  getById: (id: string) => api.get<PracticeSession>(`/sessions/${id}`),
  getByUserId: (userId: string) =>
    api.get<PracticeSession[]>(`/sessions/user/${userId}`),
  updateCode: (id: string, code: string) =>
    api.patch<PracticeSession>(`/sessions/${id}/code`, { code }),
  addAudio: (id: string, duration: number, audioUrl?: string) =>
    api.post<AudioRecording>(`/sessions/${id}/audio`, { duration, audioUrl }),
  complete: (id: string) =>
    api.patch<PracticeSession>(`/sessions/${id}/complete`),
};

export const usersApi = {
  create: (username: string, email: string) =>
    api.post<User>('/users', { username, email }),
  getById: (id: string) => api.get<User>(`/users/${id}`),
  getByEmail: (email: string) => api.get<User>(`/users/email?email=${encodeURIComponent(email)}`),
};

export const executeApi = {
  runTests: (code: string, testCases: any[]) =>
    api.post('/execute', { code, testCases }),
};

export default api;

