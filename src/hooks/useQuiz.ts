import { createContext, useCallback, useContext, useEffect, useReducer, useRef } from 'react';
import type { QuizAction, QuizState } from '../types/quiz';
import { getQuestionsByDifficulty } from '../data/questions';
import { calculatePoints } from '../utils/scoring';
import { useTimer } from './useTimer';

const INITIAL_STATE: QuizState = {
  mode: 'welcome',
  selectedDifficulty: 'complete',
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  answers: [],
  timeLeft: 20,
  lastAnswerCorrect: null,
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'START_QUIZ':
      return { ...state, mode: 'level-select' };

    case 'SELECT_DIFFICULTY': {
      const questions = getQuestionsByDifficulty(action.difficulty);
      return {
        ...INITIAL_STATE,
        mode: 'playing',
        selectedDifficulty: action.difficulty,
        questions,
        timeLeft: 20,
      };
    }

    case 'SUBMIT_ANSWER': {
      const question = state.questions[state.currentIndex];
      if (!question) return state;
      const isCorrect = action.answer === question.answer;
      const pointsEarned = calculatePoints(isCorrect, action.timeLeft);
      const newStreak = isCorrect ? state.streak + 1 : 0;
      return {
        ...state,
        mode: 'feedback',
        score: state.score + pointsEarned,
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
        lastAnswerCorrect: isCorrect,
        timeLeft: action.timeLeft,
        answers: [
          ...state.answers,
          {
            questionId: question.id,
            userAnswer: action.answer,
            isCorrect,
            timeSpent: 20 - action.timeLeft,
            pointsEarned,
          },
        ],
      };
    }

    case 'TIMEOUT': {
      const question = state.questions[state.currentIndex];
      if (!question) return state;
      return {
        ...state,
        mode: 'feedback',
        streak: 0,
        lastAnswerCorrect: false,
        timeLeft: 0,
        answers: [
          ...state.answers,
          {
            questionId: question.id,
            userAnswer: null,
            isCorrect: false,
            timeSpent: 20,
            pointsEarned: 0,
          },
        ],
      };
    }

    case 'NEXT_QUESTION': {
      const isLast = state.currentIndex + 1 >= state.questions.length;
      if (isLast) return { ...state, mode: 'result' };
      return {
        ...state,
        mode: 'playing',
        currentIndex: state.currentIndex + 1,
        timeLeft: 20,
      };
    }

    case 'RESTART':
      return { ...INITIAL_STATE };
  }
}

export interface QuizContextValue {
  state: QuizState;
  dispatch: React.Dispatch<QuizAction>;
  timeLeft: number;
  resetTimer: () => void;
}

export const QuizContext = createContext<QuizContextValue>({
  state: INITIAL_STATE,
  dispatch: () => undefined,
  timeLeft: 20,
  resetTimer: () => undefined,
});

export function useQuizContext() {
  return useContext(QuizContext);
}

export function useQuiz(): QuizContextValue {
  const [state, dispatch] = useReducer(quizReducer, INITIAL_STATE);

  const handleTimeout = useCallback(() => {
    dispatch({ type: 'TIMEOUT' });
  }, []);

  const { timeLeft, resetTimer } = useTimer({
    initialTime: 20,
    isActive: state.mode === 'playing',
    onExpire: handleTimeout,
  });

  // Reset timer after feedback → playing transition
  const prevModeRef = useRef(state.mode);
  useEffect(() => {
    if (prevModeRef.current === 'feedback' && state.mode === 'playing') {
      resetTimer();
    }
    prevModeRef.current = state.mode;
  }, [state.mode, resetTimer]);

  return { state, dispatch, timeLeft, resetTimer };
}
