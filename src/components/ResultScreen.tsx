import { useContext } from 'react';
import { QuizContext } from '../hooks/useQuiz';
import { getBadge } from '../utils/scoring';

const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
  complete: 'Modo Completo',
};

export function ResultScreen() {
  const { state, dispatch } = useContext(QuizContext);
  const { score, answers, questions, maxStreak, selectedDifficulty } = state;

  const total = questions.length;
  const badge = getBadge(score, total);
  const correct = answers.filter((a) => a.isCorrect).length;
  const wrong = answers.filter((a) => !a.isCorrect && a.userAnswer !== null).length;
  const timedOut = answers.filter((a) => a.userAnswer === null).length;
  const speedBonuses = answers.filter((a) => a.pointsEarned === 15).length;
  const maxBase = total * 10;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
      <div className="max-w-lg w-full">
        {/* Badge */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-3">{badge.emoji}</div>
          <h2 className="text-3xl font-bold text-quiz-text mb-1">{badge.title}</h2>
          <p className="text-quiz-accent text-lg">{badge.message}</p>
          <p className="text-quiz-muted text-sm mt-1">{DIFFICULTY_LABELS[selectedDifficulty]}</p>
        </div>

        {/* Score card */}
        <div className="bg-quiz-surface rounded-2xl p-6 mb-6 shadow-lg">
          <div className="text-center mb-5">
            <div className="text-5xl font-bold text-quiz-text">{score}</div>
            <div className="text-quiz-muted text-sm">de {maxBase} pontos base</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Stat label="Acurácia" value={`${accuracy}%`} color="text-quiz-correct" />
            <Stat label="Acertos" value={`${correct}/${total}`} color="text-quiz-correct" />
            <Stat label="Erros" value={String(wrong)} color="text-quiz-wrong" />
            <Stat label="Timeouts" value={String(timedOut)} color="text-quiz-muted" />
            <Stat label="Bônus velocidade" value={`+${speedBonuses * 5} pts`} color="text-quiz-accent" />
            <Stat label="Melhor sequência" value={`${maxStreak}x`} color="text-quiz-accent" />
          </div>
        </div>

        <button
          onClick={() => dispatch({ type: 'RESTART' })}
          className="w-full py-4 px-6 rounded-xl bg-quiz-primary hover:bg-quiz-primary/80 text-white font-bold text-lg transition-colors focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none"
          aria-label="Jogar novamente"
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-quiz-bg rounded-lg p-3 text-center">
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-quiz-muted text-xs mt-0.5">{label}</div>
    </div>
  );
}
