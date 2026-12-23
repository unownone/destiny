"use client";

import * as React from "react";
import { cn } from "./utils.js";
import { usePrefersReducedMotion } from "./motion.js";

function AnimatedCounter({
  value,
  duration = 900,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  className,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(reduced ? value : 0);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    if (reduced) {
      setShown(value);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    const rect = node.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) setStarted(true);
    return () => observer.disconnect();
  }, [reduced, value]);

  React.useEffect(() => {
    if (reduced) {
      setShown(value);
      return;
    }
    if (!started) return;
    const from = 0;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / Math.max(1, duration));
      const eased = 1 - (1 - t) ** 3;
      setShown(from + (value - from) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, reduced, value, duration]);

  const text =
    prefix +
    shown.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    suffix;

  return (
    <span
      ref={ref}
      data-slot="animated-counter"
      className={cn("destiny-animated-counter", className)}
      aria-label={label ? label + ": " + value : undefined}
    >
      {text}
    </span>
  );
}

export { AnimatedCounter };
