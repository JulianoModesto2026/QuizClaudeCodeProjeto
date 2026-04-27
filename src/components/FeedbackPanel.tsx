import { useEffect, useRef } from 'react';

interface FeedbackPanelProps {
  isCorrect: boolean;
  explanation: string;
  isLast: boolean;
  onNext: () => void;
}

export function FeedbackPanel({ isCorrect, explanation, isLast, onNext }: FeedbackPanelProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();
  }, []);

  return (
    <div
      className={`rounded-xl border p-5 mt-4 ${
        isCorrect
          ? 'bg-quiz-correct/10 border-quiz-correct'
          : 'bg-quiz-wrong/10 border-quiz-wrong'
      }`}
      aria-live="polite"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl" aria-hidden="true">
          {isCorrect ? '✅' : '❌'}
        </span>
        <span
          className={`font-bold text-lg ${isCorrect ? 'text-quiz-correct' : 'text-quiz-wrong'}`}
        >
          {isCorrect ? 'Correto!' : 'Errado!'}
        </span>
      </div>
      <p className="text-quiz-text/90 text-sm leading-relaxed mb-4">{explanation}</p>
      <button
        ref={buttonRef}
        onClick={onNext}
        className="w-full py-2.5 px-4 rounded-lg bg-quiz-primary hover:bg-quiz-primary/80 text-white font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none"
        aria-label={isLast ? 'Ver resultado final' : 'Ir para próxima pergunta'}
      >
        {isLast ? 'Ver Resultado' : 'Próxima Pergunta →'}
      </button>
    </div>
  );
}
