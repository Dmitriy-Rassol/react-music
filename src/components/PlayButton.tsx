import { PauseIcon, PlayIcon } from "@phosphor-icons/react";

interface PlayButtonProps {
  playing: boolean;
  onClick: () => void;
  size?: number;
}

export function PlayButton({ playing, onClick, size }: PlayButtonProps) {
  const Action = playing ? PauseIcon : PlayIcon;
  const label = playing ? "Пауза" : "Воспроизвести";
  return (
    <button className="round" onClick={onClick} aria-label={label}>
      <Action weight="fill" size={size} />
    </button>
  );
}
