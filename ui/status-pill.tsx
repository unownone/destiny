import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils.js";

const statusPillVariants = cva("destiny-status-pill", {
  variants: {
    tone: {
      accent: "destiny-status-pill-accent",
      claim: "destiny-status-pill-claim",
      blocked: "destiny-status-pill-blocked",
      dropped: "destiny-status-pill-dropped",
      neutral: "destiny-status-pill-neutral",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

export type StatusPillTone = NonNullable<
  VariantProps<typeof statusPillVariants>["tone"]
>;

function toneClass(tone: StatusPillTone) {
  switch (tone) {
    case "accent":
      return "destiny-status-pill-accent";
    case "claim":
      return "destiny-status-pill-claim";
    case "blocked":
      return "destiny-status-pill-blocked";
    case "dropped":
      return "destiny-status-pill-dropped";
    case "neutral":
      return "destiny-status-pill-neutral";
    default: {
      const exhaustive: never = tone;
      return exhaustive;
    }
  }
}

function StatusPill({
  className,
  tone,
  pulse = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusPillVariants> & {
    pulse?: boolean;
  }) {
  const resolved: StatusPillTone = tone ?? "neutral";
  return (
    <span
      data-slot="status-pill"
      data-tone={resolved}
      data-pulse={pulse ? "true" : undefined}
      className={cn(
        statusPillVariants({ tone: resolved }),
        toneClass(resolved),
        className,
      )}
      {...props}
    >
      {pulse ? (
        <span className="destiny-status-pill-dot" aria-hidden="true" />
      ) : null}
      {children}
    </span>
  );
}

export { StatusPill, statusPillVariants };
