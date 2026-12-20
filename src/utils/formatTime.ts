export function formatTime(seconds: number | undefined) {
  if (seconds === undefined) return "--:--";
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}
