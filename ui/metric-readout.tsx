"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion.js";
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
        items: readonly { label: string; value: number | string }[];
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
      {ready && (
        <div>
          <span className="destiny-metric-value">{props.value}</span>
          {props.max != null && <> / {props.max}</>}
        </div>
      )}
      {props.status && <div className="text-muted-foreground">{props.status}</div>}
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
                {details.items.map(({ label, value }) => (
                  <Badge variant="secondary" key={label}>
                    {label} {value}
                  </Badge>
                ))}
                {details.description && (
                  <div className="text-muted-foreground">{details.description}</div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </Card>
  );
}
