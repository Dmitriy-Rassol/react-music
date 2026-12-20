import { formatTime } from "../../utils/formatTime";
import "./ProgressBar.css";

interface ProgressBarProps {
  position: number;
  duration?: number;
  onSeek: (seconds: number) => void;
}

export function ProgressBar({ position, duration, onSeek }: ProgressBarProps) {
  return (
    <div className="progress">
      {formatTime(position)}
      <input
        type="range"
        aria-label="Позиция"
        disabled={!duration}
        max={duration ?? 0}
        step="0.1"
        value={position}
        onChange={event => onSeek(event.target.valueAsNumber)}
      />
      {formatTime(duration)}
    </div>
  );
}
