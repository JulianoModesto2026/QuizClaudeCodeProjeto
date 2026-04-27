import { useContext } from 'react';
import { QuizContext } from '../hooks/useQuiz';
import type { Difficulty } from '../types/quiz';

interface LevelOption {
  difficulty: Difficulty | 'complete';
  label: string;
  count: number;
  description: string;
  icon: string;
  color: string;
}

const LEVELS: LevelOption[] = [
  {
    difficulty: 'beginner',
    label: 'Iniciante',
    count: 10,
    description: 'Negócio, plataformas, licenciamento e visão geral',
    icon: '🌱',
    color: 'border-quiz-correct hover:bg-quiz-correct/10',
  },
  {
    difficulty: 'intermediate',
    label: 'Intermediário',
    count: 12,
    description: 'CLI, IDE, permissões, CLAUDE.md e hooks básicos',
    icon: '⚡',
    color: 'border-quiz-accent hover:bg-quiz-accent/10',
  },
  {
    difficulty: 'advanced',
    label: 'Avançado',
    count: 13,
    description: 'Agent SDK, MCP, worktrees, headless e orquestração',
    icon: '🚀',
    color: 'border-quiz-primary hover:bg-quiz-primary/10',
  },
  {
    difficulty: 'complete',
    label: 'Modo Completo',
    count: 35,
    description: 'Todos os níveis em ordem progressiva',
    icon: '🏆',
    color: 'border-yellow-500 hover:bg-yellow-500/10',
  },
];

export function LevelSelector() {
  const { dispatch } = useContext(QuizContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">
      <div className="max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-quiz-text text-center mb-2">
          Escolha o nível
        </h2>
        <p className="text-quiz-muted text-center mb-8">
          Selecione um nível para começar o quiz
        </p>

        <div className="grid gap-4">
          {LEVELS.map((level) => (
            <button
              key={level.difficulty}
              onClick={() =>
                dispatch({ type: 'SELECT_DIFFICULTY', difficulty: level.difficulty })
              }
              className={`w-full text-left p-5 rounded-xl bg-quiz-surface border-2 transition-all focus-visible:ring-2 focus-visible:ring-quiz-accent focus-visible:outline-none ${level.color}`}
              aria-label={`Jogar no nível ${level.label} com ${level.count} perguntas`}
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl flex-shrink-0">{level.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-quiz-text text-lg">{level.label}</span>
                    <span className="text-quiz-muted text-sm font-mono flex-shrink-0">
                      {level.count} perguntas
                    </span>
                  </div>
                  <p className="text-quiz-muted/80 text-sm mt-0.5 truncate">
                    {level.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
