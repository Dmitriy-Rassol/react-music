import { SpeakerHighIcon, SpeakerSlashIcon } from "@phosphor-icons/react";
import "./VolumeControl.css";

interface VolumeControlProps {
  volume: number;
  onChange: (volume: number) => void;
}

export function VolumeControl({ volume, onChange }: VolumeControlProps) {
  return (
    <div className="volume">
      <button
        aria-label={volume ? "Выключить звук" : "Включить звук"}
        onClick={() => onChange(volume ? 0 : 1)}
      >
        {volume ? <SpeakerHighIcon /> : <SpeakerSlashIcon />}
      </button>
      <input
        type="range"
        aria-label="Громкость"
        max="1"
        step="0.01"
        value={volume}
        onChange={event => onChange(event.target.valueAsNumber)}
      />
    </div>
  );
}
