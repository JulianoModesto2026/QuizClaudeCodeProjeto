export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Question {
  id: string;
  text: string;
  answer: boolean;
  explanation: string;
  difficulty: Difficulty;
  topic: string;
}

export interface AnsweredQuestion {
  questionId: string;
  userAnswer: boolean | null;
  isCorrect: boolean;
  timeSpent: number;
  pointsEarned: number;
}

export interface BadgeResult {
  emoji: string;
  title: string;
  message: string;
  tier: 'explorer' | 'practitioner' | 'specialist' | 'master';
}

export interface QuizState {
  mode: 'welcome' | 'level-select' | 'playing' | 'feedback' | 'result';
  selectedDifficulty: Difficulty | 'complete';
  questions: Question[];
  currentIndex: number;
  score: number;
  streak: number;
  maxStreak: number;
  answers: AnsweredQuestion[];
  timeLeft: number;
  lastAnswerCorrect: boolean | null;
}

export type QuizAction =
  | { type: 'START_QUIZ' }
  | { type: 'SELECT_DIFFICULTY'; difficulty: Difficulty | 'complete' }
  | { type: 'SUBMIT_ANSWER'; answer: boolean; timeLeft: number }
  | { type: 'TIMEOUT' }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESTART' };
