import { cn } from "./utils.js";

export type UsageDialProps = {
  label: string;
  value: number;
  max: number;
  className?: string;
};

/** The filled portion represents the supplied value, e.g. credits remaining. */
export function UsageDial({ label, value, max, className }: UsageDialProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 1;
  const current = Number.isFinite(value)
    ? Math.min(limit, Math.max(0, value))
    : 0;
  return (
    <svg
      className={cn("destiny-usage-dial", className)}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      width="32"
      height="32"
      viewBox="0 0 36 36"
    >
      <g fill="none" strokeWidth="3" transform="rotate(-90 18 18)">
        <circle cx="18" cy="18" r="15" stroke="var(--border)" />
        <circle
          cx="18"
          cy="18"
          r="15"
          stroke="var(--primary)"
          pathLength="100"
          strokeDasharray={(100 * current) / limit + " 100"}
        />
      </g>
    </svg>
  );
}
