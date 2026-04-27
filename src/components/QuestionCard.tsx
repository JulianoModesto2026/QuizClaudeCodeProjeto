import { useContext, useEffect } from 'react';
import { QuizContext } from '../hooks/useQuiz';
import { ProgressBar } from './ProgressBar';
import { Timer } from './Timer';
import { StreakIndicator } from './StreakIndicator';
import { FeedbackPanel } from './FeedbackPanel';

export function QuestionCard() {
  const { state, dispatch, timeLeft } = useContext(QuizContext);
  const { currentIndex, questions, mode, streak } = state;
  const question = questions[currentIndex];

  const isPlaying = mode === 'playing';
  const isFeedback = mode === 'feedback';
  const isLast = currentIndex + 1 >= questions.length;

  // Keyboard shortcuts
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (isPlaying) {
        if (e.key === 'v' || e.key === '1') dispatch({ type: 'SUBMIT_ANSWER', answer: true, timeLeft });
        if (e.key === 'f' || e.key === '2') dispatch({ type: 'SUBMIT_ANSWER', answer: false, timeLeft });
      }
      if (isFeedback && e.key === 'Enter') dispatch({ type: 'NEXT_QUESTION' });
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isPlaying, isFeedback, dispatch, timeLeft]);

  if (!question) return null;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 animate-slide-in">
      <div className="mb-4">
        <ProgressBar current={currentIndex + 1} total={questions.length} />
      </div>

      <div className="bg-quiz-surface rounded-2xl p-6 shadow-lg">
        {/* Header row */}
        <div className="flex items-center justify-between mb-5">
          <StreakIndicator streak={streak} />
          <Timer timeLeft={timeLeft} totalTime={20} />
        </div>

        {/* Question text */}
        <p className="text-quiz-text text-lg sm:text-xl font-medium leading-relaxed mb-6 min-h-[3.5rem]">
          {question.text}
        </p>

        {/* Answer buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => isPlaying && dispatch({ type: 'SUBMIT_ANSWER', answer: true, timeLeft })}
            disabled={!isPlaying}
            aria-label="Responder Verdadeiro"
            aria-disabled={!isPlaying}
            className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none
              ${isPlaying
                ? 'bg-quiz-correct/20 border-2 border-quiz-correct text-quiz-correct hover:bg-quiz-correct/30 cursor-pointer'
                : 'bg-quiz-surface border-2 border-quiz-muted/30 text-quiz-muted cursor-not-allowed opacity-60'
              }`}
          >
            ✓ Verdadeiro
          </button>
          <button
            onClick={() => isPlaying && dispatch({ type: 'SUBMIT_ANSWER', answer: false, timeLeft })}
            disabled={!isPlaying}
            aria-label="Responder Falso"
            aria-disabled={!isPlaying}
            className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none
              ${isPlaying
                ? 'bg-quiz-wrong/20 border-2 border-quiz-wrong text-quiz-wrong hover:bg-quiz-wrong/30 cursor-pointer'
                : 'bg-quiz-surface border-2 border-quiz-muted/30 text-quiz-muted cursor-not-allowed opacity-60'
              }`}
          >
            ✗ Falso
          </button>
        </div>

        {/* Keyboard hint */}
        {isPlaying && (
          <p className="text-quiz-muted text-xs text-center mt-3 font-mono">
            Atalhos: <kbd className="bg-quiz-bg px-1 rounded">V</kbd> Verdadeiro &nbsp;
            <kbd className="bg-quiz-bg px-1 rounded">F</kbd> Falso
          </p>
        )}

        {/* Feedback */}
        {isFeedback && (
          <FeedbackPanel
            isCorrect={state.lastAnswerCorrect ?? false}
            explanation={question.explanation}
            isLast={isLast}
            onNext={() => dispatch({ type: 'NEXT_QUESTION' })}
          />
        )}
      </div>
    </div>
  );
}
