import * as React from "react";
import { cn } from "./utils.js";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentPropsWithoutRef<"textarea">
>(function Textarea({ className, rows = 3, style, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      style={{ "--field-rows": rows, ...style } as React.CSSProperties}
      data-slot="textarea"
      className={cn(
        "block field-sizing-content w-full rounded-md border border-input bg-transparent px-3 py-2 text-base transition-[color,box-shadow] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
});

export { Textarea };
