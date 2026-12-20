import { WaveformIcon } from "@phosphor-icons/react";

export function Cover({ src }: { src: string | null }) {
  return src
    ? <img className="cover" src={src} alt="" />
    : <WaveformIcon className="cover" aria-hidden />;
}
