"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion.js";
import { Info } from "lucide-react";
import { AnimatedCounter } from "./animated-counter.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Badge } from "./badge.js";
import { Card } from "./card.js";

export type MetricReadoutProps = { label: string } & (
  | { state: "pending" | "unavailable"; status: string }
  | {
      state?: "ready";
      value: number | string;
      max?: number | string;
      /** Visible context for a historical or otherwise qualified value. */
      status?: string;
      breakdown?: {
        label: string;
        items: readonly {
          label: string;
          value: number | string;
          explanation: string;
        }[];
        description?: string;
        defaultOpen?: boolean;
      };
    }
);

/** Presentation only. Callers provide formatted values and independent scales. */
export function MetricReadout(props: MetricReadoutProps) {
  const ready = props.state === undefined || props.state === "ready";
  const details = ready ? props.breakdown : undefined;
  return (
    <Card
      className="destiny-metric"
      role="group"
      aria-label={props.label}
      aria-busy={props.state === "pending"}
    >
      <strong>{props.label}</strong>
      {props.state === "pending" && (
        <div className="destiny-metric-loading" aria-hidden="true" />
      )}
      {ready && (
        <div>
          <span className="destiny-metric-value">
            {typeof props.value === "number" &&
            Number.isSafeInteger(props.value) ? (
              <>
                <span aria-hidden="true">
                  <AnimatedCounter key={props.value} value={props.value} />
                </span>
                <span className="sr-only">{props.value}</span>
              </>
            ) : (
              props.value
            )}
          </span>
          {props.max != null && <> / {props.max}</>}
        </div>
      )}
      {props.status && (
        <div className="text-muted-foreground">{props.status}</div>
      )}
      {details && (details.items.length > 0 || details.description) && (
        <Accordion
          type="single"
          collapsible
          defaultValue={details.defaultOpen ? "detail" : undefined}
        >
          <AccordionItem value="detail">
            <AccordionTrigger aria-label={props.label + " " + details.label}>
              {details.label}
            </AccordionTrigger>
            <AccordionContent className="pb-0">
              <div className="destiny-metric-details">
                {details.items.map(({ label, value, explanation }) => (
                  <Popover key={label}>
                    <PopoverTrigger
                      type="button"
                      className="destiny-metric-hint"
                    >
                      <Badge variant="secondary">
                        {label} {value} <Info aria-hidden="true" />
                      </Badge>
                    </PopoverTrigger>
                    <PopoverContent aria-label={label} collisionPadding={12}>
                      <strong>
                        {label} · {value}
                      </strong>
                      <div className="text-sm">{explanation}</div>
                    </PopoverContent>
                  </Popover>
                ))}
                {details.description && (
                  <div className="text-muted-foreground">
                    {details.description}
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </Card>
  );
}
