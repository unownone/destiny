"use client";

import * as React from "react";
import { cn } from "./utils.js";
import { Progress } from "./progress.js";
import { usePrefersReducedMotion, useTicker } from "./motion.js";

export type LoopStep = {
  id: string;
  label: string;
  detail?: string;
};

function LoopStrip({
  steps,
  value,
  defaultValue = 0,
  onValueChange,
  autoPlay = false,
  interval = 1800,
  label,
  className,
}: {
  steps: readonly LoopStep[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  autoPlay?: boolean;
  interval?: number;
  label: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const active = Math.min(
    Math.max(0, value ?? uncontrolled),
    Math.max(0, steps.length - 1),
  );
  const setActive = (index: number) => {
    const next = (index + steps.length) % steps.length;
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };

  useTicker(autoPlay && !reduced && steps.length > 1, interval, () =>
    setActive(active + 1),
  );

  const progress =
    steps.length <= 1 ? 100 : (active / (steps.length - 1)) * 100;

  return (
    <div
      data-slot="loop-strip"
      className={cn("destiny-loop", className)}
    >
      <Progress
        value={progress}
        aria-label={label + " progress"}
        className="destiny-loop-progress"
      />
      <ol className="destiny-loop-list" aria-label={label}>
        {steps.map((step, index) => {
          const state =
            index < active ? "done" : index === active ? "active" : "todo";
          return (
            <li key={step.id} className="destiny-loop-item" data-state={state}>
              <button
                type="button"
                className="destiny-loop-step"
                aria-current={index === active ? "step" : undefined}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    event.preventDefault();
                    setActive(active + 1);
                  }
                  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                    event.preventDefault();
                    setActive(active - 1);
                  }
                  if (event.key === "Home") {
                    event.preventDefault();
                    setActive(0);
                  }
                  if (event.key === "End") {
                    event.preventDefault();
                    setActive(steps.length - 1);
                  }
                }}
              >
                <span className="destiny-loop-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="destiny-loop-copy">
                  <strong>{step.label}</strong>
                  {step.detail ? (
                    <span className="destiny-loop-detail">{step.detail}</span>
                  ) : null}
                </span>
              </button>
              {index < steps.length - 1 ? (
                <span
                  className="destiny-loop-connector"
                  data-filled={index < active ? "true" : "false"}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { LoopStrip };
