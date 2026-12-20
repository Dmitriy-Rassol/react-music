import type { Track } from "../../types/track";
import { Cover } from "../Cover";
import "./PlaylistHeader.css";

export function PlaylistHeader({ tracks }: { tracks: Track[] }) {
  const total = tracks.every(track => track.duration !== undefined)
    ? Math.floor(tracks.reduce((sum, track) => sum + (track.duration ?? 0), 0))
    : null;

  return (
    <header>
      <Cover src={tracks[0].cover} />
      <div>
        Плейлист
        <h1>Моя музыка</h1>
        <span>
          Треков: {tracks.length}
          {total !== null && <> · {Math.floor(total / 60)} мин {total % 60} сек</>}
        </span>
      </div>
    </header>
  );
}
