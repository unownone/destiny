"use client";

import * as React from "react";
import { cn } from "./utils.js";
import { usePrefersReducedMotion } from "./motion.js";

function Reveal({
  className,
  delay = 0,
  children,
  ...props
}: React.ComponentProps<"div"> & { delay?: number }) {
  const reduced = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      data-slot="reveal"
      data-visible={visible || reduced ? "true" : "false"}
      className={cn("destiny-reveal", className)}
      style={
        delay && !reduced
          ? { transitionDelay: visible ? delay + "ms" : "0ms" }
          : undefined
      }
      {...props}
    >
      {children}
    </div>
  );
}

export { Reveal };
