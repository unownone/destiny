"use client";

import * as React from "react";
import { LoopStrip, type LoopStep } from "./loop-strip.js";
import { cn } from "./utils.js";

/** Content is supplied by the consumer; the scene never edits a real document. */
export type DocumentSceneStep = LoopStep & {
  scene: React.ReactNode;
  description: React.ReactNode;
};

export function DocumentScene({label, steps, value, defaultValue = 0, onValueChange, caption, className}: {
  label: string;
  steps: readonly DocumentSceneStep[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  caption?: React.ReactNode;
  className?: string;
}) {
  const [local, setLocal] = React.useState(defaultValue);
  const index = Math.max(0, Math.min(value ?? local, steps.length - 1));
  const current = steps[index];
  if (!current) return null;
  function select(next: number) {
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }
  return <div data-slot="document-scene" className={cn("destiny-document-scene", className)}>
    <LoopStrip label={label} steps={steps} value={index} onValueChange={select} />
    <figure className="destiny-document-frame">
      <div className="destiny-document-content">{current.scene}</div>
      <figcaption><strong>{current.label}</strong><span>{current.description}</span>{caption && <small>{caption}</small>}</figcaption>
    </figure>
  </div>;
}

export type BranchSceneNode = { id: string; label: React.ReactNode; detail?: React.ReactNode };
/** Static relationship diagram with a readable source-to-children list. */
export function BranchScene({label, source, branches, caption, className}: {
  label: string;
  source: BranchSceneNode;
  branches: readonly BranchSceneNode[];
  caption?: React.ReactNode;
  className?: string;
}) {
  return <figure data-slot="branch-scene" className={cn("destiny-branch", className)}>
    <div className="destiny-branch-source"><strong>{source.label}</strong>{source.detail && <span>{source.detail}</span>}</div>
    <div className="destiny-branch-children"><span className="destiny-branch-relation">{label}</span><ul>{branches.map(branch => <li key={branch.id}><strong>{branch.label}</strong>{branch.detail && <span>{branch.detail}</span>}</li>)}</ul></div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
