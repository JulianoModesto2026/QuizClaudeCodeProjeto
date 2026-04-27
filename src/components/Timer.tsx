interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

export function Timer({ timeLeft, totalTime }: TimerProps) {
  const r = 36;
  const cx = 50;
  const cy = 50;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - timeLeft / totalTime);

  const strokeColor =
    timeLeft > 12 ? '#10b981' : timeLeft >= 8 ? '#f59e0b' : '#ef4444';

  return (
    <div
      className="relative flex items-center justify-center"
      aria-label={`${timeLeft} segundos restantes`}
      role="timer"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-16 h-16 sm:w-20 sm:h-20 -rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#1a1a2e"
          strokeWidth="8"
        />
        {/* Progress */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
        />
      </svg>
      {/* Number overlaid */}
      <span
        className="absolute text-xl sm:text-2xl font-bold tabular-nums"
        style={{ color: strokeColor }}
      >
        {timeLeft}
      </span>
    </div>
  );
}
