import { useEffect, useRef, useState } from "react";
import {
  ClockIcon, PauseIcon, PlayIcon, RepeatOnceIcon, ShuffleIcon, SkipBackIcon, SkipForwardIcon,
  SpeakerHighIcon, SpeakerSlashIcon, WaveformIcon,
} from "@phosphor-icons/react";
import "./App.css";

const playlist = [
  { title: "Dusk", seconds: 30 },
  { title: "Home", seconds: 36 },
  { title: "Lights", seconds: 24 },
  { title: "Opal", seconds: 36 },
  { title: "Orbit", seconds: 32 },
  { title: "Static", seconds: 24 },
].map(track => ({
  ...track,
  cover: import.meta.env.BASE_URL + "covers/" + track.title.toLowerCase() + ".png",
  url: import.meta.env.BASE_URL + "audio/" + track.title.toLowerCase() + ".mp3",
}));

function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export function App() {
  const [tracks, setTracks] = useState<typeof playlist>([]);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [position, setPosition] = useState(0);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);



  useEffect(() => {
    const timer = window.setTimeout(() => setTracks(playlist), Math.floor(Math.random() * (3000 - 1000)) + 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const track = tracks[current];
  if (!track) return (
    <main role="status">
      <header>Загрузка треков…</header>
      {playlist.map(item => <div className="skeleton" key={item.title} />)}
    </main>
  );

  function play(index: number) {
    const player = audio.current!;
    setError(false);
    if (!player.src || index !== current || player.error) {
      player.src = tracks[index].url;
      setCurrent(index);
      setPosition(0);
    }
    player.play().catch(reason => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  function toggle() {
    if (playing) audio.current!.pause();
    else play(current);
  }

  function next() {
    const step = shuffle ? 1 + Math.floor(Math.random() * (tracks.length - 1)) : 1;
    play((current + step) % tracks.length);
  }

  function changeVolume(value: number) {
    audio.current!.volume = value;
    setVolume(value);
  }

  const Action = playing ? PauseIcon : PlayIcon;
  const label = playing ? "Пауза" : "Воспроизвести";
  const total = tracks.reduce((sum, item) => sum + item.seconds, 0);

  return (
    <>
      <audio ref={audio} loop={repeat} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}
        onEnded={next} onError={() => setError(true)} />
      <main>
        <header>
          <img className="cover" src={tracks[0].cover} alt="" />
          <div>
            Плейлист
            <h1>Моя музыка</h1>
            <span>{tracks.length} треков · {Math.floor(total / 60)} мин {total % 60} сек</span>
          </div>
        </header>
        <section aria-label="Треки">
          <div className="tools">
            <button className="round" onClick={toggle} aria-label={label}><Action weight="fill" size={28} /></button>
            <button onClick={() => setShuffle(!shuffle)} aria-pressed={shuffle} aria-label="Перемешать"><ShuffleIcon size={27} /></button>
            <button onClick={() => setRepeat(!repeat)} aria-pressed={repeat} aria-label="Повтор трека"><RepeatOnceIcon size={27} /></button>
          </div>
          <div className="row heading"><span>#</span>Название<ClockIcon size={18} aria-label="Длительность" /></div>
          {tracks.map((item, i) => (
            <button className="row" key={item.url} aria-current={current === i}
              onClick={() => current === i ? toggle() : play(i)}>
              <span>{current === i && playing ? <WaveformIcon size={19} /> : i + 1}</span>
              <img className="cover" src={item.cover} alt="" />
              <strong>{item.title}</strong>
              <span>{time(item.seconds)}</span>
            </button>
          ))}
        </section>
      </main>
      <footer>
        <div className="details">
          <img className="cover" src={track.cover} alt="" />
          <div><strong>{track.title}</strong><small>{error ? "Ошибка воспроизведения" : "Моя музыка"}</small></div>
        </div>
        <div className="player">
          <div className="controls">
            <button aria-label="Предыдущий" onClick={() => play((current + tracks.length - 1) % tracks.length)}><SkipBackIcon weight="fill" /></button>
            <button className="round" onClick={toggle} aria-label={label}><Action weight="fill" /></button>
            <button aria-label="Следующий" onClick={next}><SkipForwardIcon weight="fill" /></button>
          </div>
          <div className="progress">
            {time(position)}
            <input type="range" aria-label="Позиция" max={track.seconds} step="0.1" value={position}
              onChange={event => { audio.current!.currentTime = event.target.valueAsNumber; }} />
            {time(track.seconds)}
          </div>
        </div>
        <div className="volume">
          <button aria-label={volume ? "Выключить звук" : "Включить звук"} onClick={() => changeVolume(volume ? 0 : 1)}>
            {volume ? <SpeakerHighIcon /> : <SpeakerSlashIcon />}
          </button>
          <input type="range" aria-label="Громкость" max="1" step="0.01" value={volume}
            onChange={event => changeVolume(event.target.valueAsNumber)} />
        </div>
      </footer>
    </>
  );
}

