import { WaveformIcon } from "@phosphor-icons/react";
import type { Track } from "../../types/track";
import { formatTime } from "../../utils/formatTime";
import { Cover } from "../Cover";
import "./TrackItem.css";

interface TrackItemProps {
  track: Track;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  onSelect: () => void;
}

export function TrackItem({ track, index, isActive, isPlaying, onSelect }: TrackItemProps) {
  return (
    <button className="row" aria-current={isActive} onClick={onSelect}>
      <span>{isActive && isPlaying ? <WaveformIcon size={19} /> : index + 1}</span>
      <Cover src={track.cover} />
      <strong>{track.title}</strong>
      <span>{formatTime(track.duration)}</span>
    </button>
  );
}
