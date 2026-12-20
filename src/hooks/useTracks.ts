import { useEffect, useState } from "react";
import type { Track } from "../types/track";

declare const __PLAYLIST__: Track[];

const playlist = __PLAYLIST__.map(track => ({
  title: track.title,
  url: import.meta.env.BASE_URL + track.url,
  cover: track.cover ? import.meta.env.BASE_URL + track.cover : null,
}));

export function useTracks() {
  const [isLoading, setLoading] = useState(playlist.length > 0);
  const [durations, setDurations] = useState<Record<string, number>>({});

  function saveDuration(url: string, seconds: number) {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    setDurations(previous => previous[url] === seconds
      ? previous
      : { ...previous, [url]: seconds });
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1000 + Math.random() * 2000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const probes = playlist.map(({ url }) => {
      const probe = new Audio();
      probe.preload = "metadata";
      probe.onloadedmetadata = () => saveDuration(url, probe.duration);
      probe.src = url;
      return probe;
    });

    return () => {
      probes.forEach(probe => {
        probe.onloadedmetadata = null;
        probe.removeAttribute("src");
        probe.load();
      });
    };
  }, []);

  const tracks = playlist.map(track => ({
    ...track,
    duration: durations[track.url],
  }));

  return { tracks, isLoading, saveDuration };
}
