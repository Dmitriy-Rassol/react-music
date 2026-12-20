import "./App.css";
import { usePlayer } from "./hooks/usePlayer";
import { useTracks } from "./hooks/useTracks";
import { Skeleton } from "./components/Skeleton";
import { PlaylistHeader } from "./components/PlaylistHeader/PlaylistHeader";
import { PlaylistControls } from "./components/PlaylistControls/PlaylistControls";
import { TrackList } from "./components/TrackList/TrackList";
import { Player } from "./components/Player/Player";

export function App() {
  const { tracks, isLoading, saveDuration } = useTracks();
  const player = usePlayer(tracks);

  if (isLoading) return <Skeleton tracks={tracks} />;
  if (!tracks.length) return <main><header>В плейлисте пока нет треков</header></main>;

  return (
    <>
      <main>
        <PlaylistHeader tracks={tracks} />
        <section aria-label="Треки">
          <PlaylistControls player={player} />
          <TrackList
            tracks={tracks}
            currentTrack={player.currentTrack}
            isPlaying={player.playing}
            onSelect={player.selectTrack}
          />
        </section>
      </main>
      <Player player={player} onDuration={saveDuration} />
    </>
  );
}
