import { useCountdown } from '@/hooks/useCountdown';

interface CountdownTimerProps {
  targetTime: Date | number;
  onComplete?: () => void;
}

export function CountdownTimer({ targetTime, onComplete }: CountdownTimerProps) {
  const { formatted, timeRemaining } = useCountdown(targetTime, onComplete);

  const getColorClass = () => {
    const secondsRemaining = timeRemaining / 1000;
    if (secondsRemaining < 300) return 'text-arcade-red animate-pulse';
    if (secondsRemaining < 3600) return 'text-coral';
    return 'text-ash';
  };

  return (
    <div className={`font-retro ${getColorClass()} transition-colors duration-300`}>
      {formatted}
    </div>
  );
}
