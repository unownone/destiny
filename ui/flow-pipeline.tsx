"use client";

import * as React from "react";
import { cn } from "./utils.js";
import {
  PlaybackControls,
  usePrefersReducedMotion,
  useTicker,
} from "./motion.js";

export type FlowPipelineNode = {
  id: string;
  label: string;
  detail?: string;
  icon?: React.ReactNode;
};

type Point = { x: number; y: number };
type Wire = { id: string; d: string; live: boolean };

function boxOf(node: HTMLElement, root: DOMRect) {
  const rect = node.getBoundingClientRect();
  return {
    left: rect.left - root.left,
    right: rect.right - root.left,
    top: rect.top - root.top,
    bottom: rect.bottom - root.top,
    cx: rect.left - root.left + rect.width / 2,
    cy: rect.top - root.top + rect.height / 2,
  };
}

function connector(
  from: ReturnType<typeof boxOf>,
  to: ReturnType<typeof boxOf>,
): { d: string; start: Point; end: Point } {
  const stacked = from.bottom <= to.top + 4;
  if (stacked) {
    const start = { x: from.cx, y: from.bottom };
    const end = { x: to.cx, y: to.top };
    const mid = (start.y + end.y) / 2;
    return {
      start,
      end,
      d:
        "M " +
        start.x +
        " " +
        start.y +
        " C " +
        start.x +
        " " +
        mid +
        ", " +
        end.x +
        " " +
        mid +
        ", " +
        end.x +
        " " +
        end.y,
    };
  }
  const start = { x: from.right, y: from.cy };
  const end = { x: to.left, y: to.cy };
  const mid = (start.x + end.x) / 2;
  return {
    start,
    end,
    d:
      "M " +
      start.x +
      " " +
      start.y +
      " C " +
      mid +
      " " +
      start.y +
      ", " +
      mid +
      " " +
      end.y +
      ", " +
      end.x +
      " " +
      end.y,
  };
}

function FlowPipeline({
  sources,
  hub,
  lanes,
  caption,
  label,
  playing,
  defaultPlaying = true,
  onPlayingChange,
  controls = true,
  interval = 1400,
  className,
}: {
  sources: readonly FlowPipelineNode[];
  hub: FlowPipelineNode;
  lanes: readonly FlowPipelineNode[];
  caption?: string;
  label: string;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  controls?: boolean;
  interval?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const stageRef = React.useRef<HTMLDivElement>(null);
  const nodes = React.useRef(new Map<string, HTMLElement>());
  const [uncontrolled, setUncontrolled] = React.useState(defaultPlaying);
  const [tick, setTick] = React.useState(0);
  const [wires, setWires] = React.useState<Wire[]>([]);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const live = (playing ?? uncontrolled) && !reduced;
  const setPlaying = (next: boolean) => {
    if (playing === undefined) setUncontrolled(next);
    onPlayingChange?.(next);
  };

  React.useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useTicker(live, interval, () => setTick((value) => value + 1));

  const activeSource = sources.length ? tick % sources.length : 0;
  const activeLane = lanes.length ? tick % lanes.length : 0;

  const setNode = (id: string) => (node: HTMLElement | null) => {
    if (node) nodes.current.set(id, node);
    else nodes.current.delete(id);
  };

  const measure = React.useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const root = stage.getBoundingClientRect();
    setSize({ width: root.width, height: root.height });
    const hubNode = nodes.current.get(hub.id);
    if (!hubNode) return;
    const hubBox = boxOf(hubNode, root);
    const next: Wire[] = [];
    sources.forEach((source, index) => {
      const node = nodes.current.get(source.id);
      if (!node) return;
      const path = connector(boxOf(node, root), hubBox);
      next.push({
        id: source.id + "-" + hub.id,
        d: path.d,
        live: live && index === activeSource,
      });
    });
    lanes.forEach((lane, index) => {
      const node = nodes.current.get(lane.id);
      if (!node) return;
      const path = connector(hubBox, boxOf(node, root));
      next.push({
        id: hub.id + "-" + lane.id,
        d: path.d,
        live: live && index === activeLane,
      });
    });
    setWires(next);
  }, [sources, hub.id, lanes, live, activeSource, activeLane]);

  React.useLayoutEffect(() => {
    measure();
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <figure
      data-slot="flow-pipeline"
      data-playing={live ? "true" : "false"}
      className={cn("destiny-flow", className)}
    >
      {controls ? (
        <PlaybackControls
          playing={live}
          onPlayingChange={setPlaying}
          onStep={() => setTick((value) => value + 1)}
          label={label + " playback"}
        />
      ) : null}
      <div ref={stageRef} className="destiny-flow-stage">
        <svg
          className="destiny-flow-wires"
          width={size.width}
          height={size.height}
          viewBox={"0 0 " + Math.max(size.width, 1) + " " + Math.max(size.height, 1)}
          aria-hidden="true"
        >
          {wires.map((wire, index) => (
            <g key={wire.id}>
              <path className="destiny-flow-wire" d={wire.d} />
              <path
                className={
                  "destiny-flow-wire-live" + (wire.live || !live ? " is-on" : "")
                }
                d={wire.d}
                style={{ animationDelay: index * 0.12 + "s" }}
              />
              {live ? (
                <circle className="destiny-flow-packet" r="4">
                  <animateMotion
                    dur="2.4s"
                    begin={index * 0.28 + "s"}
                    repeatCount="indefinite"
                    path={wire.d}
                  />
                </circle>
              ) : null}
            </g>
          ))}
        </svg>
        <ul className="destiny-flow-col" aria-label="Sources">
          {sources.map((source, index) => (
            <li key={source.id}>
              <div
                ref={setNode(source.id)}
                className="destiny-flow-node"
                data-active={index === activeSource ? "true" : "false"}
              >
                {source.icon ? (
                  <span className="destiny-flow-icon">{source.icon}</span>
                ) : (
                  <span className="destiny-flow-dot" aria-hidden="true" />
                )}
                <span>
                  <strong>{source.label}</strong>
                  {source.detail ? (
                    <span className="destiny-flow-detail">{source.detail}</span>
                  ) : null}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div
          ref={setNode(hub.id)}
          className="destiny-flow-hub"
          data-active="true"
        >
          {hub.icon ? (
            <span className="destiny-flow-icon">{hub.icon}</span>
          ) : null}
          <strong>{hub.label}</strong>
          {hub.detail ? (
            <span className="destiny-flow-detail">{hub.detail}</span>
          ) : null}
        </div>
        <ul className="destiny-flow-col" aria-label="Lanes">
          {lanes.map((lane, index) => (
            <li key={lane.id}>
              <div
                ref={setNode(lane.id)}
                className="destiny-flow-node"
                data-active={index === activeLane ? "true" : "false"}
              >
                {lane.icon ? (
                  <span className="destiny-flow-icon">{lane.icon}</span>
                ) : (
                  <span className="destiny-flow-dot" aria-hidden="true" />
                )}
                <span>
                  <strong>{lane.label}</strong>
                  {lane.detail ? (
                    <span className="destiny-flow-detail">{lane.detail}</span>
                  ) : null}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="destiny-flow-caption">
        {caption || label}
        {reduced
          ? " Reduced motion is on, so this shows a still frame."
          : live
            ? " Active source: " +
              (sources[activeSource]?.label || "none") +
              ". Active lane: " +
              (lanes[activeLane]?.label || "none") +
              "."
            : ""}
      </figcaption>
    </figure>
  );
}

export { FlowPipeline };
