import type { Track } from "../types/track";
import "./Skeleton.css";

export function Skeleton({ tracks }: { tracks: Track[] }) {
  return (
    <main role="status">
      <header>Загрузка треков…</header>
      {tracks.map(track => <div className="skeleton" key={track.url} />)}
    </main>
  );
}
