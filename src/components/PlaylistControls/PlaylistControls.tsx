import { ShuffleIcon, RepeatOnceIcon } from "@phosphor-icons/react";
import type { PlayerState } from "../../hooks/usePlayer";
import { PlayButton } from "../PlayButton";
import "./PlaylistControls.css";

export function PlaylistControls({ player }: { player: PlayerState }) {
  return (
    <div className="tools">
      <PlayButton playing={player.playing} onClick={player.toggle} size={28} />
      <button onClick={player.toggleShuffle} aria-pressed={player.shuffle} aria-label="Перемешать">
        <ShuffleIcon size={27} />
      </button>
      <button onClick={player.toggleRepeat} aria-pressed={player.repeat} aria-label="Повтор трека">
        <RepeatOnceIcon size={27} />
      </button>
    </div>
  );
}
