"use client";

import * as React from "react";
import { Button } from "./button.js";
import { cn } from "./utils.js";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return reduced;
}

export function useTicker(
  running: boolean,
  ms: number,
  tick: () => void,
) {
  const saved = React.useRef(tick);
  saved.current = tick;
  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => saved.current(), ms);
    return () => window.clearInterval(id);
  }, [running, ms]);
}

export function formatLease(remainingMs: number) {
  const total = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return (
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0")
  );
}

export function PlaybackControls({
  playing,
  onPlayingChange,
  onStep,
  label,
  className,
}: {
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  onStep?: () => void;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn("destiny-playback", className)}
      role="group"
      aria-label={label}
    >
      <Button
        type="button"
        size="sm"
        variant={playing ? "default" : "outline"}
        aria-pressed={playing}
        onClick={() => onPlayingChange(!playing)}
      >
        {playing ? "Pause" : "Play"}
      </Button>
      {onStep ? (
        <Button type="button" size="sm" variant="outline" onClick={onStep}>
          Step
        </Button>
      ) : null}
    </div>
  );
}
