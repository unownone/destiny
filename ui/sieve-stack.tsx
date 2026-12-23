"use client";

import * as React from "react";
import { cn } from "./utils.js";
import { StatusPill } from "./status-pill.js";
import {
  PlaybackControls,
  usePrefersReducedMotion,
  useTicker,
} from "./motion.js";

export type SieveItem = {
  id: string;
  title: string;
  meta?: string;
  verdict: "fit" | "drop";
  reason: string;
  score?: number;
};

export type SieveGate = {
  id: string;
  label: string;
};

function verdictOf(verdict: SieveItem["verdict"]) {
  switch (verdict) {
    case "fit":
      return "fit";
    case "drop":
      return "drop";
    default: {
      const exhaustive: never = verdict;
      return exhaustive;
    }
  }
}

function SieveStack({
  items,
  gates,
  profile,
  incomingLabel = "Incoming",
  droppedLabel = "Dropped, with reason",
  shortlistLabel = "Shortlist",
  processed,
  defaultProcessed = 0,
  onProcessedChange,
  playing,
  defaultPlaying = true,
  onPlayingChange,
  controls = true,
  interval = 1500,
  label,
  className,
}: {
  items: readonly SieveItem[];
  gates: readonly SieveGate[];
  profile?: React.ReactNode;
  incomingLabel?: string;
  droppedLabel?: string;
  shortlistLabel?: string;
  processed?: number;
  defaultProcessed?: number;
  onProcessedChange?: (count: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  controls?: boolean;
  interval?: number;
  label: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [internalCount, setInternalCount] = React.useState(defaultProcessed);
  const [uncontrolled, setUncontrolled] = React.useState(defaultPlaying);
  const live = (playing ?? uncontrolled) && !reduced;
  const count = reduced
    ? items.length
    : Math.min(items.length, processed ?? internalCount);
  const setCount = (next: number) => {
    const value = Math.max(0, Math.min(items.length, next));
    if (processed === undefined) setInternalCount(value);
    onProcessedChange?.(value);
  };
  const setPlaying = (next: boolean) => {
    if (playing === undefined) setUncontrolled(next);
    onPlayingChange?.(next);
  };

  React.useEffect(() => {
    if (reduced) {
      setPlaying(false);
      setCount(items.length);
    }
  }, [reduced, items.length]);

  useTicker(live, interval, () =>
    setCount(count >= items.length ? 0 : count + 1),
  );

  const seen = items.slice(0, count);
  const fits = seen.filter((item) => verdictOf(item.verdict) === "fit");
  const drops = seen.filter((item) => verdictOf(item.verdict) === "drop");
  const firstGate = gates[0];
  const secondGate = gates[1];

  return (
    <section
      data-slot="sieve-stack"
      className={cn("destiny-sieve", className)}
      aria-label={label}
    >
      {controls ? (
        <PlaybackControls
          playing={live}
          onPlayingChange={setPlaying}
          onStep={() => setCount(count >= items.length ? items.length : count + 1)}
          label={label + " playback"}
        />
      ) : null}
      <div className="destiny-sieve-grid">
        <div className="destiny-sieve-col">
          <p className="destiny-sieve-heading">{incomingLabel}</p>
          {items.map((item, index) => (
            <article
              key={item.id}
              className="destiny-sieve-card"
              data-state={index < count ? "seen" : "waiting"}
            >
              <strong>{item.title}</strong>
              {item.meta ? <span>{item.meta}</span> : null}
            </article>
          ))}
        </div>
        {firstGate ? (
          <div className="destiny-sieve-gate" aria-hidden="true">
            <i />
            <em>{firstGate.label}</em>
          </div>
        ) : null}
        <div className="destiny-sieve-col">
          <p className="destiny-sieve-heading">Knowledge</p>
          {profile}
          <p className="destiny-sieve-heading">{droppedLabel}</p>
          {drops.map((item) => (
            <article
              key={item.id}
              className="destiny-sieve-card"
              data-state="drop"
            >
              <strong>{item.title}</strong>
              {item.meta ? <span>{item.meta}</span> : null}
              <StatusPill tone="dropped">{item.reason}</StatusPill>
            </article>
          ))}
        </div>
        {secondGate ? (
          <div className="destiny-sieve-gate" aria-hidden="true">
            <i />
            <em>{secondGate.label}</em>
          </div>
        ) : null}
        <div className="destiny-sieve-col">
          <p className="destiny-sieve-heading">{shortlistLabel}</p>
          {fits.map((item) => (
            <article
              key={item.id}
              className="destiny-sieve-card"
              data-state="fit"
            >
              <strong>{item.title}</strong>
              {item.meta ? <span>{item.meta}</span> : null}
              <StatusPill tone="accent">
                {item.score !== undefined
                  ? "score " + item.score + " · " + item.reason
                  : item.reason}
              </StatusPill>
            </article>
          ))}
        </div>
      </div>
      <p className="destiny-sieve-status" role="status">
        Checked {count} of {items.length} · shortlisted {fits.length} · dropped{" "}
        {drops.length}
        {reduced ? ". Reduced motion is on, so every listing is shown." : "."}
      </p>
    </section>
  );
}

export { SieveStack };
