"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";

type Props = {
  src: string;
  label: string;
};

export default function DemoVideo({ src, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  // Respecte la préférence « réduire les animations » du système.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  const fullscreen = () => {
    const v = ref.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!v) return;
    if (v.requestFullscreen) void v.requestFullscreen();
    else v.webkitEnterFullscreen?.(); // Safari iOS
  };

  const btn =
    "inline-flex h-8 w-8 items-center justify-center rounded-md bg-ink/70 text-white backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="group relative overflow-hidden rounded-xl border border-line bg-ink">
      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-video w-full object-cover"
      />

      <span className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
        <span
          className={`h-1.5 w-1.5 rounded-full ${playing ? "bg-emerald-400" : "bg-slate-400"}`}
        />
        Aperçu en direct
      </span>

      <div className="absolute bottom-2 right-2 flex gap-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
        <button
          type="button"
          onClick={toggle}
          className={btn}
          aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button
          type="button"
          onClick={fullscreen}
          className={btn}
          aria-label="Afficher la vidéo en plein écran"
        >
          <Maximize2 size={14} />
        </button>
      </div>
    </div>
  );
}
