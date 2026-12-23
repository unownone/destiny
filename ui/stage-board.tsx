import * as React from "react";
import { cn } from "./utils.js";
import { StatusPill, type StatusPillTone } from "./status-pill.js";

export type StageColumn = {
  id: string;
  label: string;
};

export type StageCard = {
  id: string;
  title: string;
  meta?: string;
  stage: string;
  status: string;
  tone?: StatusPillTone;
  blocked?: boolean;
  reason?: string;
  moving?: boolean;
};

function StageBoard({
  stages,
  cards,
  activeStage,
  trail = true,
  label,
  className,
}: {
  stages: readonly StageColumn[];
  cards: readonly StageCard[];
  activeStage?: string;
  trail?: boolean;
  label: string;
  className?: string;
}) {
  const activeIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.id === activeStage),
  );
  return (
    <section
      data-slot="stage-board"
      className={cn("destiny-stage", className)}
      aria-label={label}
    >
      <div className="destiny-stage-grid">
        {stages.map((stage) => {
          const column = cards.filter((card) => card.stage === stage.id);
          return (
            <div
              key={stage.id}
              className="destiny-stage-col"
              data-active={stage.id === activeStage ? "true" : "false"}
            >
              <div className="destiny-stage-head">
                <span>{stage.label}</span>
                <span>{column.length}</span>
              </div>
              {column.map((card) => (
                <article
                  key={card.id + "-" + card.stage}
                  className="destiny-stage-card"
                  data-moving={card.moving ? "true" : "false"}
                  data-blocked={card.blocked ? "true" : "false"}
                >
                  <strong>{card.title}</strong>
                  {card.meta ? (
                    <span className="destiny-stage-meta">{card.meta}</span>
                  ) : null}
                  <StatusPill
                    tone={
                      card.tone ||
                      (card.blocked ? "blocked" : card.moving ? "accent" : "neutral")
                    }
                    pulse={Boolean(card.moving)}
                  >
                    {card.status}
                  </StatusPill>
                  {card.blocked && card.reason ? (
                    <span className="destiny-stage-reason">
                      Reason: {card.reason}
                    </span>
                  ) : null}
                </article>
              ))}
            </div>
          );
        })}
      </div>
      {trail ? (
        <ol className="destiny-stage-trail" aria-label={label + " trail"}>
          {stages.map((stage, index) => (
            <li
              key={stage.id}
              data-on={index <= activeIndex ? "true" : "false"}
            >
              {stage.label}
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}

export { StageBoard };
