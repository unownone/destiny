"use client";

import * as React from "react";
import { cn } from "./utils.js";
import { StatusPill } from "./status-pill.js";
import { formatLease } from "./motion.js";

function LeaseTimer({
  remainingMs,
  totalMs,
  label = "Claimed",
  className,
}: {
  remainingMs: number;
  totalMs?: number;
  label?: string;
  className?: string;
}) {
  const text = label + " · " + formatLease(remainingMs);
  const progress =
    totalMs && totalMs > 0
      ? Math.max(0, Math.min(1, remainingMs / totalMs))
      : undefined;
  return (
    <StatusPill
      tone="claim"
      pulse={remainingMs > 0}
      className={cn("destiny-lease-timer", className)}
      aria-label={text}
    >
      {progress !== undefined ? (
        <span
          className="destiny-lease-ring"
          style={{ ["--lease-progress" as string]: String(progress) }}
          aria-hidden="true"
        />
      ) : null}
      {text}
    </StatusPill>
  );
}

export type QueueWorker = {
  id: string;
  name: string;
  status: string;
  active?: boolean;
};

export type QueueLeaseItem = {
  id: string;
  title: string;
  meta?: string;
  claimedBy?: string | null;
  remainingMs?: number;
  totalMs?: number;
  done?: boolean;
  doneLabel?: string;
};

function QueueLease({
  workers,
  items,
  log,
  label,
  className,
}: {
  workers: readonly QueueWorker[];
  items: readonly QueueLeaseItem[];
  log: readonly string[];
  label: string;
  className?: string;
}) {
  return (
    <section
      data-slot="queue-lease"
      className={cn("destiny-queue", className)}
      aria-label={label}
    >
      <div className="destiny-queue-workers">
        <p className="destiny-sieve-heading">Workers</p>
        {workers.map((worker) => (
          <article
            key={worker.id}
            className="destiny-queue-worker"
            data-active={worker.active ? "true" : "false"}
          >
            <strong>{worker.name}</strong>
            <span>{worker.status}</span>
          </article>
        ))}
      </div>
      <div className="destiny-queue-items">
        <p className="destiny-sieve-heading">Queue</p>
        <ul>
          {items.map((item) => (
            <li
              key={item.id}
              className="destiny-queue-row"
              data-state={
                item.done ? "done" : item.claimedBy ? "claimed" : "open"
              }
            >
              <div>
                <strong>{item.title}</strong>
                {item.meta ? (
                  <span className="destiny-queue-meta">{item.meta}</span>
                ) : null}
              </div>
              <div className="destiny-queue-lease">
                {item.done ? (
                  <StatusPill tone="accent">
                    {item.doneLabel || "applied · proof"}
                  </StatusPill>
                ) : item.claimedBy ? (
                  <>
                    <LeaseTimer
                      remainingMs={item.remainingMs ?? 0}
                      totalMs={item.totalMs}
                    />
                    <StatusPill tone="neutral">{item.claimedBy}</StatusPill>
                  </>
                ) : (
                  <StatusPill tone="neutral">unclaimed</StatusPill>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="destiny-queue-log">
        <p className="destiny-sieve-heading">Claim log</p>
        <ol aria-live="polite">
          {log.map((entry, index) => (
            <li key={index}>{entry}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { LeaseTimer, QueueLease };
