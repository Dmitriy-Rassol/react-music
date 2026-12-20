import { useEffect, useState, type CSSProperties } from "react";
import "./App.css";

export function App() {
  const [tracks, setTracks] = useState<Track[] | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

  useEffect(() => {
    // setTimeout(() => {
    //   setTracks([
    //     { id: 1, title: "dusk", url: "../public/audio/dusk.mp3" },
    //     { id: 2, title: "home", url: "../public/audio/home.mp3" },
    //     { id: 3, title: "lights", url: "../public/audio/lights.mp3" },
    //     { id: 4, title: "opal", url: "../public/audio/opal.mp3" },
    //     { id: 5, title: "orbit", url: "../public/audio/orbit.mp3" },
    //     { id: 6, title: "static", url: "../public/audio/static.mp3" },
    //   ]);
    // }, 3000);
    fetch(`${import.meta.env.VITE_API_URL}/playlists/tracks`, {
      headers: {
        "api-key": import.meta.env.VITE_API_KEY,
      },
    })
      .then((res) => res.json())
      .then((json) => {
        setTracks(json.data);
      });
  }, []);

  interface Track {
    id: number;
    title?: string;
    url?: string;
  }
  return (
    <>
      <h1>My music player</h1>
      {tracks === null && <span>Загрузка...</span>}
      {tracks?.length === 0 && <span>Нет треков</span>}
      <div>
        {tracks?.map((track: Track) => {
          const style: CSSProperties = {};
          if (track.id === selectedTrackId) {
            style.border = "1px solid orange";
          }
          return (
            <div style={style} key={track.id}>
              <div
                onClick={():void => {
                  setSelectedTrackId(track.id);
                }}
              >
                {track.attributes.title}
              </div>
              <audio controls src={track.attributes.attachments[0].url}></audio>
            </div>
          );
        })}
      </div>
    </>
  );
}
