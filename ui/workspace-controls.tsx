"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Check, FileUp, Minus, Plus, X } from "lucide-react";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion.js";
import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./sheet.js";
import { useDestinyPortal } from "./portal.js";

/** An independently collapsible section. Compose within Accordion type="multiple". */
export function SettingsSection({
  value,
  title,
  summary,
  icon,
  children,
  disabled,
}: {
  value: string;
  title: React.ReactNode;
  summary?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <AccordionItem
      value={value}
      disabled={disabled}
      className="destiny-settings-section"
    >
      <AccordionTrigger className="destiny-settings-trigger">
        <span className="destiny-settings-label">
          {icon && (
            <span className="destiny-settings-icon" aria-hidden>
              {icon}
            </span>
          )}
          <span>
            <strong>{title}</strong>
            {summary && <small>{summary}</small>}
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="destiny-settings-body">
        {children}
      </AccordionContent>
    </AccordionItem>
  );
}

/** Layout only. Use htmlFor for an input or a supplied, independently labelled control. */
export function PropertyRow({
  label,
  htmlFor,
  children,
}: {
  label: React.ReactNode;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div data-slot="property-row">
      <span>{htmlFor ? <label htmlFor={htmlFor}>{label}</label> : label}</span>
      <div>{children}</div>
    </div>
  );
}
export function NumericStepper({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  disabled,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
  disabled?: boolean;
}) {
  const valid =
    Number.isFinite(value) && Number.isFinite(step) && step > 0 && min <= max;
  const adjust = (delta: number) =>
    onChange(
      Math.max(min, Math.min(max, Number((value + delta).toPrecision(12)))),
    );
  return (
    <div data-slot="numeric-stepper" role="group" aria-label={label}>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={"Decrease " + label}
        disabled={disabled || !valid || value <= min}
        onClick={() => adjust(-step)}
      >
        <Minus aria-hidden />
      </Button>
      <output aria-label={label} aria-live="polite">
        {value}
        {unit ? " " + unit : ""}
      </output>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={"Increase " + label}
        disabled={disabled || !valid || value >= max}
        onClick={() => adjust(step)}
      >
        <Plus aria-hidden />
      </Button>
    </div>
  );
}

/** One in-use family, with an optional action or badge. Fonts are supplied by the host. */
export function FontInventoryRow({
  family,
  detail,
  specimen,
  action,
}: {
  family: string;
  detail?: React.ReactNode;
  specimen?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div data-slot="font-inventory-row">
      <span data-slot="font-specimen" aria-hidden>
        {specimen ?? "Aa"}
      </span>
      <div>
        <strong>{family}</strong>
        {detail && <small>{detail}</small>}
      </div>
      {action}
    </div>
  );
}

export type ChoiceCard = {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
};
/** Accessible single-selection choices with native radio keyboard semantics. */
export function ChoiceCards({
  label,
  choices,
  value,
  onValueChange,
}: {
  label: string;
  choices: readonly ChoiceCard[];
  value: string;
  onValueChange: (value: string) => void;
}) {
  const id = React.useId();
  return (
    <div role="radiogroup" aria-label={label} className="destiny-choice-cards">
      {choices.map((choice, index) => (
        <label
          key={choice.value}
          htmlFor={id + index}
          data-slot="choice-card"
          data-selected={value === choice.value}
          data-disabled={choice.disabled || undefined}
        >
          <input
            type="radio"
            name={id}
            id={id + index}
            value={choice.value}
            checked={value === choice.value}
            onChange={() => onValueChange(choice.value)}
            disabled={choice.disabled}
            className="destiny-choice-radio"
            aria-label={choice.label}
          />
          {choice.icon && <span aria-hidden>{choice.icon}</span>}
          <strong>{choice.label}</strong>
          {choice.description && <small>{choice.description}</small>}
          {value === choice.value && (
            <Check className="destiny-choice-check" aria-hidden />
          )}
        </label>
      ))}
    </div>
  );
}

/** A single dialog tree across breakpoints: no remount, no lost form state. */
export function ResponsiveActionDialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const portal = useDestinyPortal();
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {trigger && (
        <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      )}
      <DialogPrimitive.Portal container={portal}>
        <DialogPrimitive.Overlay data-slot="responsive-action-overlay" />
        <DialogPrimitive.Content
          data-slot="responsive-action-dialog"
          {...(!description ? { "aria-describedby": undefined } : {})}
        >
          <header data-slot="responsive-action-header">
            <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
            {description && (
              <DialogPrimitive.Description>
                {description}
              </DialogPrimitive.Description>
            )}
            <DialogPrimitive.Close asChild>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label="Close"
              >
                <X aria-hidden />
              </Button>
            </DialogPrimitive.Close>
          </header>
          <div data-slot="responsive-action-body">{children}</div>
          {footer && (
            <footer data-slot="responsive-action-footer">{footer}</footer>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/** Header layout; consumer owns title menu, save state and action priorities. */
export function DocumentToolbar({
  leading,
  title,
  status,
  children,
}: {
  leading?: React.ReactNode;
  title: React.ReactNode;
  status?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header data-slot="document-toolbar">
      {leading}
      <div data-slot="document-toolbar-title">
        {title}
        {status && <div data-slot="document-toolbar-status">{status}</div>}
      </div>
      <div data-slot="document-toolbar-actions">{children}</div>
    </header>
  );
}

/** Temporary overlay, deliberately independent of the persistent sidebar state. */
export function SidebarPeek({
  open,
  onOpenChange,
  trigger,
  title,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: React.ReactElement;
  title: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="left"
        className="destiny-sidebar-peek"
        overlayClassName="destiny-sidebar-peek-overlay"
        aria-describedby={undefined}
      >
        <SheetTitle className="destiny-sidebar-peek-title">{title}</SheetTitle>
        <nav
          aria-label="Temporary navigation"
          className="destiny-sidebar-peek-body"
        >
          {children}
        </nav>
        {footer && <div className="destiny-sidebar-peek-footer">{footer}</div>}
      </SheetContent>
    </Sheet>
  );
}

export type RevisionTimelineEntry = {
  id: string;
  title: string;
  time: string;
  description?: string;
  status?: string;
  tone?: "current" | "positive" | "neutral";
  actions?: React.ReactNode;
};
export type RevisionTimelineGroup = {
  label: string;
  entries: readonly RevisionTimelineEntry[];
};
/** Presentation only. Link/restore actions and chronology come from the consumer. */
export function RevisionTimeline({
  groups,
  selected,
  onSelect,
}: {
  groups: readonly RevisionTimelineGroup[];
  selected?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div data-slot="revision-timeline">
      {groups.map((group, i) => (
        <section key={i} data-slot="revision-group">
          <h3>{group.label}</h3>
          <ol>
            {group.entries.map((entry) => (
              <li
                key={entry.id}
                data-tone={entry.tone ?? "neutral"}
                data-selected={entry.id === selected}
              >
                <span data-slot="revision-marker" aria-hidden />
                <div data-slot="revision-row">
                  <button
                    type="button"
                    data-slot="revision-select"
                    aria-current={entry.id === selected ? "true" : undefined}
                    onClick={() => onSelect(entry.id)}
                  >
                    <span>
                      <strong>{entry.title}</strong>
                      {entry.status && (
                        <Badge variant="secondary">{entry.status}</Badge>
                      )}
                    </span>
                    <small>{entry.time}</small>
                    {entry.description && (
                      <span data-slot="revision-description">
                        {entry.description}
                      </span>
                    )}
                  </button>
                  {entry.actions && (
                    <div data-slot="revision-actions">{entry.actions}</div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

type FileDropContext = {
  choose: (files: File[]) => void;
  accept?: string;
  multiple: boolean;
  disabled: boolean;
};
const DropContext = React.createContext<FileDropContext | undefined>(undefined);
/** Drop region owns only local file selection. Consumers validate, review and upload explicitly. */
export function FileDropRegion({
  children,
  onFiles,
  accept,
  multiple = false,
  disabled = false,
  overlay = "Drop files to import",
  className,
  onReject,
}: {
  children: React.ReactNode;
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  overlay?: React.ReactNode;
  className?: string;
  onReject?: (message: string) => void;
}) {
  const depth = React.useRef(0);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState("");
  const choose = (files: File[]) => {
    if (disabled || !files.length) return;
    if (!multiple && files.length !== 1) {
      const message = "Choose one file at a time.";
      setError(message);
      onReject?.(message);
      return;
    }
    setError("");
    onFiles(files);
  };
  const isFiles = (e: React.DragEvent) =>
    Array.from(e.dataTransfer.types).includes("Files");
  const clear = () => {
    depth.current = 0;
    setDragging(false);
  };
  return (
    <DropContext.Provider value={{ choose, accept, multiple, disabled }}>
      <div
        data-slot="file-drop-region"
        data-dragging={dragging}
        className={className}
        onDragEnter={(e) => {
          if (!isFiles(e)) return;
          e.preventDefault();
          e.stopPropagation();
          if (!disabled) {
            depth.current++;
            setDragging(true);
          }
        }}
        onDragOver={(e) => {
          if (!isFiles(e)) return;
          e.preventDefault();
          e.stopPropagation();
          e.dataTransfer.dropEffect = disabled ? "none" : "copy";
        }}
        onDragLeave={(e) => {
          if (!isFiles(e)) return;
          e.preventDefault();
          e.stopPropagation();
          depth.current = Math.max(0, depth.current - 1);
          if (!depth.current) clear();
        }}
        onDrop={(e) => {
          if (!isFiles(e)) return;
          e.preventDefault();
          e.stopPropagation();
          clear();
          choose(Array.from(e.dataTransfer.files));
        }}
      >
        {children}
        {error && <p role="alert">{error}</p>}
        {dragging && !disabled && (
          <div data-slot="file-drop-overlay" aria-hidden>
            <FileUp size={36} />
            <strong>{overlay}</strong>
          </div>
        )}
      </div>
    </DropContext.Provider>
  );
}
export function FileDropZone({
  title,
  description,
  browseLabel = "Browse files",
  variant = "compact",
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  browseLabel?: string;
  variant?: "compact" | "large";
}) {
  const context = React.useContext(DropContext);
  const input = React.useRef<HTMLInputElement>(null);
  if (!context)
    throw new Error("FileDropZone must be used within FileDropRegion.");
  return (
    <div data-slot="file-drop-zone" data-variant={variant}>
      <span data-slot="file-drop-icon" aria-hidden>
        <FileUp />
      </span>
      <div>
        <strong>{title}</strong>
        {description && <small>{description}</small>}
      </div>
      <input
        ref={input}
        type="file"
        hidden
        accept={context.accept}
        multiple={context.multiple}
        disabled={context.disabled}
        onChange={(e) => {
          context.choose(Array.from(e.target.files ?? []));
          e.target.value = "";
        }}
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={context.disabled}
        onClick={() => input.current?.click()}
      >
        {browseLabel}
      </Button>
    </div>
  );
}
