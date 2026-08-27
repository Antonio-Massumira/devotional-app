"use client";

import { useRef, useState } from "react";

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // bloqueio do navegador, sem interação
      }
    }
  }

  return (
    <div className="mt-4 flex items-center gap-3 rounded-lg border border-church-primary/10 bg-white/80 p-3">
      <button
        type="button"
        onClick={toggleAudio}
        className="rounded-md bg-church-primary px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
      >
        {playing ? "⏸ Pausar música" : "▶ Tocar música"}
      </button>

      <span className="text-sm text-church-text">Música ambiente para leitura</span>

      <audio
        ref={audioRef}
        src="/audio/ambiente.mp3"
        loop
        preload="none"
      />
    </div>
  );
}