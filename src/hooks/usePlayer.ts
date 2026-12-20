import { useRef, useState } from "react";
import type { Track } from "../types/track";

export function usePlayer(tracks: Track[]) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [position, setPosition] = useState(0);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  function play(index: number) {
    const player = audio.current;
    if (!player || !tracks[index]) return;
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
    if (playing) audio.current?.pause();
    else play(current);
  }

  function next() {
    const step = shuffle ? 1 + Math.floor(Math.random() * (tracks.length - 1)) : 1;
    play((current + step) % tracks.length);
  }

  function changeVolume(value: number) {
    if (!audio.current) return;
    audio.current.volume = value;
    setVolume(value);
  }

  function seek(seconds: number) {
    if (audio.current) audio.current.currentTime = seconds;
  }

  return {
    currentTrack: tracks[current],
    playing, shuffle, repeat, position, volume, error,
    toggle, next, changeVolume, seek,
    previous: () => play((current + tracks.length - 1) % tracks.length),
    selectTrack: (index: number) => index === current ? toggle() : play(index),
    toggleShuffle: () => setShuffle(value => !value),
    toggleRepeat: () => setRepeat(value => !value),
    audioProps: {
      ref: audio,
      loop: repeat,
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onTimeUpdate: () => setPosition(audio.current?.currentTime ?? 0),
      onEnded: next,
      onError: () => setError(true),
    },
  };
}

export type PlayerState = ReturnType<typeof usePlayer>;
