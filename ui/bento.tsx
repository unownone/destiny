import * as React from "react";
import { cn } from "./utils.js";

function Bento({
  className,
  columns = 4,
  ...props
}: React.ComponentProps<"div"> & { columns?: 2 | 3 | 4 }) {
  return (
    <div
      data-slot="bento"
      data-columns={columns}
      className={cn("destiny-bento", className)}
      {...props}
    />
  );
}

function BentoItem({
  className,
  span = 1,
  ...props
}: React.ComponentProps<"article"> & { span?: 1 | 2 }) {
  return (
    <article
      data-slot="bento-item"
      data-span={span}
      className={cn(
        "destiny-bento-item destiny-motion-hover destiny-motion-press",
        className,
      )}
      {...props}
    />
  );
}

function BentoTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="bento-title"
      className={cn("destiny-bento-title", className)}
      {...props}
    />
  );
}

function BentoDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="bento-description"
      className={cn("destiny-bento-description", className)}
      {...props}
    />
  );
}

export { Bento, BentoItem, BentoTitle, BentoDescription };
