interface StreakIndicatorProps {
  streak: number;
}

export function StreakIndicator({ streak }: StreakIndicatorProps) {
  if (streak < 3) return null;

  let label: string;
  if (streak >= 10) label = `💥 x${streak}`;
  else if (streak >= 5) label = `⚡ x${streak}`;
  else label = `🔥 x${streak}`;

  return (
    <div
      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-quiz-primary/20 border border-quiz-primary text-quiz-accent text-sm font-semibold animate-pulse-badge"
      aria-label={`Sequência de ${streak} acertos`}
    >
      {label}
    </div>
  );
}
