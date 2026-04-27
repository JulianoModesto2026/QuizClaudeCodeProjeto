import type { BadgeResult } from '../types/quiz';

export function calculatePoints(isCorrect: boolean, timeLeft: number): number {
  if (!isCorrect) return 0;
  return timeLeft > 12 ? 15 : 10;
}

export function getBadge(score: number, totalQuestions: number): BadgeResult {
  const maxBase = totalQuestions * 10;
  const pct = maxBase > 0 ? (score / maxBase) * 100 : 0;

  if (pct >= 90) {
    return {
      emoji: '🏆',
      title: 'Mestre Claude Code',
      message: 'Conhecimento de elite!',
      tier: 'master',
    };
  }
  if (pct >= 71) {
    return {
      emoji: '🚀',
      title: 'Especialista',
      message: 'Você domina o Claude Code!',
      tier: 'specialist',
    };
  }
  if (pct >= 41) {
    return {
      emoji: '⚡',
      title: 'Praticante',
      message: 'Bom domínio das funcionalidades!',
      tier: 'practitioner',
    };
  }
  return {
    emoji: '🔰',
    title: 'Explorador',
    message: 'Você está começando a jornada!',
    tier: 'explorer',
  };
}
