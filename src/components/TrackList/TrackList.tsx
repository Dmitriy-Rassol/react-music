import { ClockIcon } from "@phosphor-icons/react";
import type { Track } from "../../types/track";
import { TrackItem } from "../TrackItem/TrackItem";
import "./TrackList.css";

interface TrackListProps {
  tracks: Track[];
  currentTrack: Track;
  isPlaying: boolean;
  onSelect: (index: number) => void;
}

export function TrackList({ tracks, currentTrack, isPlaying, onSelect }: TrackListProps) {
  return (
    <>
      <div className="row heading">
        <span>#</span>
        Название
        <ClockIcon size={18} aria-label="Длительность" />
      </div>
      {tracks.map((track, index) => (
        <TrackItem
          key={track.url}
          track={track}
          index={index}
          isActive={track.url === currentTrack.url}
          isPlaying={isPlaying}
          onSelect={() => onSelect(index)}
        />
      ))}
    </>
  );
}
