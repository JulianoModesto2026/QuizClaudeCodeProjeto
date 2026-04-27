import { useState, useEffect, useCallback, useRef } from 'react';

interface UseTimerOptions {
  initialTime: number;
  isActive: boolean;
  onExpire: () => void;
}

interface UseTimerReturn {
  timeLeft: number;
  resetTimer: () => void;
}

export function useTimer({ initialTime, isActive, onExpire }: UseTimerOptions): UseTimerReturn {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const onExpireRef = useRef(onExpire);
  const hasExpiredRef = useRef(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!isActive) return;

    hasExpiredRef.current = false;

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          if (!hasExpiredRef.current) {
            hasExpiredRef.current = true;
            // Defer dispatch to avoid calling state updater during render cycle
            setTimeout(() => onExpireRef.current(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isActive]);

  const resetTimer = useCallback(() => {
    hasExpiredRef.current = false;
    setTimeLeft(initialTime);
  }, [initialTime]);

  return { timeLeft, resetTimer };
}
