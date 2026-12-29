import * as React from "react";
import {
  ChevronDown,
  Check,
  MoreHorizontal,
  Save,
  LoaderCircle,
  SlidersHorizontal,
  X,
  GripVertical,
} from "lucide-react";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { Label } from "./label.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./sheet.js";
import { useIsMobile } from "./use-mobile.js";
import { cn } from "./utils.js";

export type CompactFieldProps = {
  label: React.ReactNode;
  htmlFor: string;
  active?: boolean;
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};
/** A quiet field wrapper. Consumers supply a labelled Input/Textarea and its value. */
export function CompactField({
  label,
  htmlFor,
  active,
  hint,
  children,
  className,
}: CompactFieldProps) {
  return (
    <div
      data-slot="compact-field"
      data-active={active || undefined}
      className={className}
    >
      <div data-slot="compact-field-heading">
        <Label htmlFor={htmlFor}>{label}</Label>
        {hint && <span data-slot="compact-field-hint">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
export type EditorAction = {
  id: string;
  label: string;
  icon: React.ReactNode;
  onAction: () => void;
  disabled?: boolean;
  pressed?: boolean;
  destructive?: boolean;
  /** Move uncommon formatting actions into the overflow on narrow layouts. */
  compact?: boolean;
};

/** Icon-first actions expose their name on hover, focus, or a 500ms touch hold.
 * A hold is informational and must never execute the action on release. */
function ActionIcon({
  action,
  onReveal,
  onAction,
  disabled,
}: {
  action: EditorAction;
  onReveal: (label: string) => void;
  onAction: () => void;
  disabled?: boolean;
}) {
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const held = React.useRef(false);
  const origin = React.useRef({ x: 0, y: 0 });
  function clear() {
    clearTimeout(timer.current);
    timer.current = undefined;
  }
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      data-slot="editor-action"
      data-destructive={action.destructive || undefined}
      aria-label={action.label}
      aria-pressed={action.pressed}
      title={action.label}
      disabled={disabled || action.disabled}
      onMouseDown={(e) => e.preventDefault()}
      onFocus={() => onReveal(action.label)}
      onBlur={() => {
        if (!held.current) onReveal("");
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onReveal(action.label);
      }}
      onPointerLeave={(e) => {
        clear();
        if (e.pointerType === "mouse") onReveal("");
      }}
      onPointerDown={(e) => {
        clear();
        held.current = false;
        origin.current = { x: e.clientX, y: e.clientY };
        if (e.pointerType === "touch" || e.pointerType === "pen") {
          timer.current = setTimeout(() => {
            held.current = true;
            onReveal(action.label);
          }, 500);
        }
      }}
      onPointerMove={(e) => {
        if (
          Math.hypot(
            e.clientX - origin.current.x,
            e.clientY - origin.current.y,
          ) > 12
        )
          clear();
      }}
      onPointerCancel={() => {
        clear();
        held.current = true;
      }}
      onPointerUp={() => clear()}
      onContextMenu={(e) => {
        e.preventDefault();
        clear();
        held.current = true;
        onReveal(action.label);
      }}
      onClick={(e) => {
        if (held.current && e.detail !== 0) {
          held.current = false;
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        held.current = false;
        onAction();
      }}
    >
      {action.icon}
    </Button>
  );
}
export function BlockActionMenu({
  actions,
  formatting = [],
  label = "More block actions",
  disabled,
}: {
  actions: readonly EditorAction[];
  formatting?: readonly EditorAction[];
  label?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [hint, setHint] = React.useState("");
  if (!actions.length && !formatting.length) return null;
  function group(title: string, entries: readonly EditorAction[]) {
    return (
      entries.length > 0 && (
        <div data-slot="editor-palette-group" role="group" aria-label={title}>
          <div data-slot="editor-palette-icons">
            {entries.map((action) => (
              <ActionIcon
                key={action.id}
                action={action}
                onReveal={setHint}
                onAction={() => {
                  setOpen(false);
                  action.onAction();
                }}
              />
            ))}
          </div>
        </div>
      )
    );
  }
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setHint("");
      }}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          data-slot="editor-action"
          aria-label={label}
          title={label}
          disabled={disabled}
        >
          <MoreHorizontal aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        data-slot="editor-action-palette"
        aria-label={label}
      >
        {group("Text formatting", formatting)}
        {group("Block actions", actions)}
        <div data-slot="editor-palette-hint" role="status">
          {hint || "Hover or hold for action name"}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Controlled save affordance. Parent owns save, revision and error handling. */
export function EditorSaveButton({
  status,
  onSave,
  disabled,
  label = "Save",
}: {
  status: "dirty" | "saving" | "saved";
  onSave: () => void;
  disabled?: boolean;
  label?: string;
}) {
  const saving = status === "saving",
    saved = status === "saved";
  const text = saving ? "Saving…" : saved ? "Saved" : label;
  const Icon = saving ? LoaderCircle : saved ? Check : Save;
  return (
    <Button
      type="button"
      variant={saved ? "ghost" : "default"}
      size="sm"
      data-slot="editor-save"
      data-status={status}
      aria-label={text}
      title={text}
      aria-busy={saving || undefined}
      disabled={disabled || saving || saved}
      onClick={onSave}
    >
      <Icon aria-hidden="true" />
      <span>{text}</span>
    </Button>
  );
}

export function SelectionToolbar({
  context,
  hint,
  actions,
  blockActions = [],
  onStyle,
  styleOpen,
  styleDisabled,
  disabled,
  className,
}: {
  context: React.ReactNode;
  hint?: React.ReactNode;
  actions: readonly EditorAction[];
  blockActions?: readonly EditorAction[];
  onStyle?: () => void;
  styleOpen?: boolean;
  styleDisabled?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const mobile = useIsMobile();
  const [actionHint, setActionHint] = React.useState("");
  const compact = mobile ? actions.filter((a) => a.compact) : [];
  const primary = mobile ? actions.filter((a) => !a.compact) : actions;
  // The caller owns selection state. Mouse-down on direct actions must not collapse
  // input/textarea selection; keyboard activation remains native.
  function navigate(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "button:not(:disabled)",
      ),
    );
    const current = buttons.indexOf(event.target as HTMLButtonElement);
    if (current < 0 || !buttons.length) return;
    event.preventDefault();
    const offset = event.key === "ArrowLeft" ? -1 : 1;
    buttons[
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : (current + offset + buttons.length) % buttons.length
    ].focus();
  }
  return (
    <div data-slot="selection-toolbar" className={className}>
      <div data-slot="selection-context">
        <span>
          <span data-slot="editor-context-dot" aria-hidden="true" />
          {context}
        </span>
        {(actionHint || hint) && <span>{actionHint || hint}</span>}
      </div>
      <div
        data-slot="selection-actions"
        role="toolbar"
        aria-label="Text editing tools"
        onKeyDown={navigate}
      >
        {primary.map((action) => (
          <ActionIcon
            key={action.id}
            action={action}
            disabled={disabled}
            onReveal={setActionHint}
            onAction={action.onAction}
          />
        ))}
        {onStyle && (
          <>
            <span data-slot="editor-divider" aria-hidden="true" />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-slot="editor-style-action"
              aria-label="Block style"
              aria-expanded={styleOpen}
              title="Block style"
              disabled={disabled || styleDisabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={onStyle}
            >
              <SlidersHorizontal aria-hidden="true" />
              <span data-slot="editor-style-label">Style</span>
            </Button>
          </>
        )}
        <span data-slot="editor-action-spacer" />
        <BlockActionMenu
          actions={blockActions}
          formatting={compact.map((a) => ({
            ...a,
            disabled: disabled || a.disabled,
          }))}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

export type ResponsiveInspectorProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  className?: string;
};
/** Desktop in-flow inspector, mobile modal sheet. All editable values stay with the parent. */
export function ResponsiveInspector({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  returnFocusRef,
  className,
}: ResponsiveInspectorProps) {
  const mobile = useIsMobile();
  const heading = React.useId();
  const previouslyOpen = React.useRef(open);
  // Restore a desktop dock's focus after React removes it, before the next paint.
  // Mobile remains governed by Sheet's focus scope (including its close transition).
  const useCommitEffect =
    typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
  useCommitEffect(() => {
    if (!mobile && previouslyOpen.current && !open) {
      returnFocusRef?.current?.focus({ preventScroll: true });
    }
    previouslyOpen.current = open;
  }, [mobile, open, returnFocusRef]);
  function close() {
    onOpenChange(false);
  }
  if (mobile)
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          data-slot="responsive-inspector-sheet"
          className={cn("gap-0", className)}
          onCloseAutoFocus={(event) => {
            if (returnFocusRef?.current) {
              event.preventDefault();
              returnFocusRef.current.focus({ preventScroll: true });
            }
          }}
        >
          <span data-slot="inspector-handle" aria-hidden="true" />
          <SheetHeader data-slot="inspector-heading">
            <div>
              <SheetDescription>{description}</SheetDescription>
              <SheetTitle>{title}</SheetTitle>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close inspector"
              onClick={() => onOpenChange(false)}
            >
              <X aria-hidden="true" />
            </Button>
          </SheetHeader>
          <div data-slot="inspector-body">{children}</div>
          {footer && <div data-slot="inspector-footer">{footer}</div>}
        </SheetContent>
      </Sheet>
    );
  if (!open) return null;
  return (
    <aside
      data-slot="responsive-inspector"
      className={className}
      aria-labelledby={heading}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !e.defaultPrevented) {
          e.stopPropagation();
          close();
        }
      }}
    >
      <div data-slot="inspector-heading">
        <div>
          <span data-slot="inspector-description">{description}</span>
          <h3 id={heading}>{title}</h3>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Close inspector"
          onClick={close}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
      <div data-slot="inspector-body">{children}</div>
      {footer && <div data-slot="inspector-footer">{footer}</div>}
    </aside>
  );
}

export type FontPickerProps = {
  /** The consumer supplies the licensed/available font catalog; Destiny does not fetch fonts. */
  families: readonly string[];
  value?: string;
  onChange: (family: string | undefined) => void;
  inheritedFamily?: string;
  /** False when selecting a required document default. */
  allowInherit?: boolean;
  label?: string;
  disabled?: boolean;
  className?: string;
};
/** Controlled selection with a searchable catalog and incremental rendering. No network. */
export function FontPicker({
  families,
  value,
  onChange,
  inheritedFamily,
  allowInherit = true,
  label = "Font family",
  disabled,
  className,
}: FontPickerProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [limit, setLimit] = React.useState(40);
  const id = React.useId();
  const trigger = React.useRef<HTMLButtonElement>(null);
  const search = React.useRef<HTMLInputElement>(null);
  const matches = React.useMemo(
    () =>
      Array.from(new Set(families)).filter((f) =>
        f.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
      ),
    [families, query],
  );
  function toggle() {
    setOpen(!open);
    setQuery("");
    setLimit(40);
  }
  React.useEffect(() => {
    if (open) search.current?.focus();
  }, [open]);
  React.useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);
  function choose(family?: string) {
    onChange(family);
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div
      data-slot="font-picker"
      className={className}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <Label htmlFor={id}>{label}</Label>
      <Button
        ref={trigger}
        id={id}
        type="button"
        variant="outline"
        size="sm"
        data-slot="font-picker-trigger"
        aria-label={label + ": " + (value ?? (allowInherit ? "Inherit" : "Choose a font"))}
        aria-expanded={open}
        aria-controls={open ? id + "-options" : undefined}
        disabled={disabled}
        onClick={toggle}
      >
        <span>{value ?? (allowInherit ? "Inherit" : "Choose a font")}</span>
        {!value && allowInherit && inheritedFamily && (
          <span data-slot="font-picker-inherited">{inheritedFamily}</span>
        )}
        <ChevronDown aria-hidden="true" />
      </Button>
      {open && (
        <div id={id + "-options"} data-slot="font-picker-options">
          <Input
            ref={search}
            type="search"
            aria-label="Search fonts"
            placeholder="Search fonts"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(40);
            }}
          />
          <div
            data-slot="font-picker-list"
            role="group"
            aria-label="Font choices"
          >
            {allowInherit && <Button
              type="button"
              variant="ghost"
              aria-pressed={!value}
              onClick={() => choose()}
            >
              Inherit{!value && <Check aria-hidden="true" />}
            </Button>}
            {matches.slice(0, limit).map((family) => (
              <Button
                type="button"
                variant="ghost"
                key={family}
                aria-pressed={value === family}
                onClick={() => choose(family)}
              >
                {family}
                {value === family && <Check aria-hidden="true" />}
              </Button>
            ))}
            {matches.length === 0 && (
              <span role="status">No matching fonts</span>
            )}
            {matches.length > limit && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => setLimit((n) => n + 40)}
              >
                Show more ({matches.length - limit} remaining)
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** Keep the pointer drag target separate from editable text. Click opens
 * the consumer's menu, which must also offer keyboard move actions. */
export function BlockHandle({label, ...props}: Omit<React.ComponentProps<typeof Button>, "children" | "variant" | "size"> & {label:string}) {
  return <Button type="button" variant="ghost" size="icon-sm" aria-label={label} title={label} {...props}>
    <GripVertical aria-hidden="true"/>
  </Button>
}
