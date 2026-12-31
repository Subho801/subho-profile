"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HomeMusic() {
  const ref = useRef<HTMLAudioElement>(null);
  const fade = useRef(0);
  const target = useRef(0.24);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  function start(audio: HTMLAudioElement) {
    audio.volume = 0.001;
    audio.play().catch((error) => {
      if (error.name === "NotAllowedError") setBlocked(true);
      else if (error.name !== "AbortError") setFailed(true);
    });
  }

  useEffect(() => {
    const audio = ref.current!;
    start(audio);
    return () => {
      cancelAnimationFrame(fade.current);
      audio.pause();
    };
  }, []);

  function onPlaying() {
    setPlaying(true);
    setBlocked(false);
    cancelAnimationFrame(fade.current);
    const audio = ref.current!;
    const begin = performance.now();
    const initial = audio.volume;
    function tick() {
      const t = Math.min(1, (performance.now() - begin) / 1800);
      audio.volume = initial + (target.current - initial) * t;
      if (t < 1) fade.current = requestAnimationFrame(tick);
    }
    tick();
  }

  if (failed) return null;
  const Icon = playing ? Pause : Play;
  return (
    <aside aria-label="Homepage music" className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full border border-white/15 bg-black/85 p-2 pr-4 text-white shadow-xl backdrop-blur-md">
      <audio ref={ref} src="/without-you.mp3" loop preload="metadata"
        onPlaying={onPlaying} onError={() => setFailed(true)}
        onPause={() => { cancelAnimationFrame(fade.current); setPlaying(false); }} />
      <button type="button" className="flex cursor-pointer items-center gap-3 rounded-full text-left"
        aria-label={playing ? "Pause Without You" : "Play Without You by Strawberry Guy"}
        onClick={() => {
          const audio = ref.current!;
          if (audio.paused) start(audio);
          else audio.pause();
        }}>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-300 text-black">
          <Icon size={16} fill="currentColor" />
        </span>
        <span className="text-xs font-semibold">
          {blocked ? "Click to enter" : "Without You"}
          <span className="block text-[11px] font-normal text-zinc-300">Strawberry Guy</span>
        </span>
      </button>
      <input aria-label="Music volume" type="range" min="0" max="100" defaultValue="24"
        className="h-10 w-16 cursor-pointer accent-lime-300 sm:w-20"
        onChange={(event) => {
          cancelAnimationFrame(fade.current);
          target.current = Number(event.target.value) / 100;
          ref.current!.volume = target.current;
        }} />
    </aside>
  );
}
