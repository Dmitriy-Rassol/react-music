import { SkipBackIcon, SkipForwardIcon } from "@phosphor-icons/react";
import type { PlayerState } from "../../hooks/usePlayer";
import { Cover } from "../Cover";
import { PlayButton } from "../PlayButton";
import { ProgressBar } from "../ProgressBar/ProgressBar";
import { VolumeControl } from "../VolumeControl/VolumeControl";
import "./Player.css";

interface PlayerProps {
  player: PlayerState;
  onDuration: (url: string, seconds: number) => void;
}

export function Player({ player, onDuration }: PlayerProps) {
  const track = player.currentTrack;

  return (
    <footer>
      <audio
        {...player.audioProps}
        preload="metadata"
        onDurationChange={event => onDuration(track.url, event.currentTarget.duration)}
      />
      <div className="details">
        <Cover src={track.cover} />
        <div>
          <strong>{track.title}</strong>
          <small>{player.error ? "Ошибка воспроизведения" : "Моя музыка"}</small>
        </div>
      </div>
      <div className="player">
        <div className="controls">
          <button aria-label="Предыдущий" onClick={player.previous}>
            <SkipBackIcon weight="fill" />
          </button>
          <PlayButton playing={player.playing} onClick={player.toggle} />
          <button aria-label="Следующий" onClick={player.next}>
            <SkipForwardIcon weight="fill" />
          </button>
        </div>
        <ProgressBar position={player.position} duration={track.duration} onSeek={player.seek} />
      </div>
      <VolumeControl volume={player.volume} onChange={player.changeVolume} />
    </footer>
  );
}
