import { useContext, useEffect } from 'react';
import { QuizContext } from '../hooks/useQuiz';

export function WelcomeScreen() {
  const { dispatch } = useContext(QuizContext);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === 'Enter') dispatch({ type: 'START_QUIZ' });
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [dispatch]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <div className="max-w-lg w-full">
        {/* Logo */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-quiz-primary/20 border-2 border-quiz-primary flex items-center justify-center text-5xl">
          🤖
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-quiz-text mb-3">
          Quiz <span className="text-quiz-accent">Claude Code</span>
        </h1>

        <p className="text-quiz-muted text-lg mb-2">
          Teste seus conhecimentos sobre o Claude Code
        </p>
        <p className="text-quiz-muted/70 text-sm mb-10">
          35 perguntas Verdadeiro/Falso · 3 níveis de dificuldade · Timer de 20s
        </p>

        <button
          onClick={() => dispatch({ type: 'START_QUIZ' })}
          className="w-full sm:w-auto px-10 py-4 rounded-xl bg-quiz-primary hover:bg-quiz-primary/80 text-white font-bold text-lg transition-colors shadow-lg focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none"
          aria-label="Iniciar o quiz"
        >
          Iniciar Quiz →
        </button>

        <p className="text-quiz-muted/50 text-xs mt-8 font-mono">
          Pressione Enter para começar
        </p>
      </div>
    </div>
  );
}
