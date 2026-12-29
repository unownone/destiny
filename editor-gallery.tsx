import React, { useId, useRef, useState } from "react";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Link,
  Palette,
  Type,
  Copy,
  BookOpen,
  ArrowUp,
  ArrowDown,
  Trash2,
  ChevronDown,
  ChevronRight,
  GripVertical,
  SlidersHorizontal,
  Eye,
  Plus,
  Check,
} from "lucide-react";
import * as D from "./ui";
type Field =
  "name" | "email" | "site" | "company" | "role" | "dates" | "b1" | "b2" | "b3";
const data: Record<Field, string> = {
  name: "Alex Morgan",
  email: "alex@example.com",
  site: "alexmorgan.dev",
  company: "Northstar Labs",
  role: "Senior Software Engineer",
  dates: "2022 – Present",
  b1: "Built reliable payment services and reduced processing latency by 40%.",
  b2: "Led a cross-functional migration to event-driven architecture.",
  b3: "Mentored engineers and improved deployment reliability.",
};
const labels: Record<Field, string> = {
  name: "Candidate name",
  email: "Email",
  site: "Website",
  company: "Company",
  role: "Role title",
  dates: "Dates",
  b1: "Achievement 1",
  b2: "Achievement 2",
  b3: "Achievement 3",
};
type Selection = { field: Field; start: number; end: number };
type Mark = { start: number; end: number; kind: string; value?: string };
const catalog = [
  "Inter",
  "Instrument Sans",
  "Noto Sans",
  "Roboto",
  "Source Serif 4",
  "Space Grotesk",
  "Work Sans",
];
const icon = (
  I: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>,
) => <I size={16} aria-hidden />;
export function EditorControlsDemo() {
  const id = useId(),
    [values, setValues] = useState(data),
    [current, setCurrent] = useState<Field>("name"),
    [selected, setSelected] = useState<Selection>(),
    [marks, setMarks] = useState<Partial<Record<Field, Mark[]>>>({}),
    [panel, setPanel] = useState(false),
    [advanced, setAdvanced] = useState(false),
    [contact, setContact] = useState(true),
    [experience, setExperience] = useState(true),
    [focus, setFocus] = useState(false),
    [preview, setPreview] = useState(false),
    [dirty, setDirty] = useState(false),
    [note, setNote] = useState(""),
    [parameter, setParameter] = useState<string>(),
    [argument, setArgument] = useState(""),
    [styles, setStyles] = useState<
      Partial<Record<Field, Record<string, string>>>
    >({});
  const anchor = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const style = styles[current] ?? {};
  function override(key: string, value?: string) {
    setStyles((s) => {
      const next = { ...s[current] };
      if (value) next[key] = value;
      else delete next[key];
      return { ...s, [current]: next };
    });
    setDirty(true);
  }
  function selection(
    field: Field,
    e: React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const el = e.currentTarget,
      start = el.selectionStart ?? 0,
      end = el.selectionEnd ?? start;
    anchor.current = el;
    setCurrent(field);
    setSelected(start !== end ? { field, start, end } : undefined);
  }
  function field(k: Field, multi = false) {
    const Control = multi ? D.Textarea : D.Input;
    return (
      <D.CompactField
        key={k}
        label={labels[k]}
        htmlFor={id + k}
        active={current === k && focus}
        hint={current === k && focus ? "Editing" : undefined}
      >
        <Control
          id={id + k}
          {...(multi ? { rows: 2 } : {})}
          value={values[k]}
          onFocus={(e) => {
            setFocus(true);
            selection(k, e);
          }}
          onSelect={(e) => selection(k, e)}
          onKeyUp={(e) => selection(k, e)}
          onMouseUp={(e) => selection(k, e)}
          onChange={(e) => {
            setValues((v) => ({ ...v, [k]: e.target.value }));
            setMarks((m) => ({ ...m, [k]: [] }));
            setDirty(true);
          }}
        />
      </D.CompactField>
    );
  }
  function apply(kind: string, value?: string) {
    if (!selected) return;
    if (["Link", "Color", "Size"].includes(kind) && value === undefined) {
      setParameter(kind);
      setArgument(
        kind === "Link" ? "https://" : kind === "Color" ? "#184de7" : "10",
      );
      return;
    }
    const { field, start, end } = selected;
    setMarks((m) => {
      let list = m[field] ?? [];
      let exists = list.some(
        (x) =>
          x.kind === kind &&
          x.start === start &&
          x.end === end &&
          x.value === value,
      );
      return {
        ...m,
        [field]: exists
          ? list.filter(
              (x) =>
                !(
                  x.kind === kind &&
                  x.start === start &&
                  x.end === end &&
                  x.value === value
                ),
            )
          : [
              ...list.filter(
                (x) => !(x.kind === kind && x.start === start && x.end === end),
              ),
              { start, end, kind, value },
            ],
      };
    });
    setDirty(true);
    setParameter(undefined);
    requestAnimationFrame(() => {
      anchor.current?.focus();
      anchor.current?.setSelectionRange(start, end);
    });
  }
  function renderText(k: Field) {
    const text = values[k],
      list = marks[k] ?? [];
    const stops = [
      ...new Set([0, text.length, ...list.flatMap((m) => [m.start, m.end])]),
    ].sort((a, b) => a - b);
    const block = styles[k] ?? {};
    return (
      <span
        style={{
          fontFamily: block.font,
          color: block.color,
          fontSize: block.size ? block.size + "pt" : undefined,
          textAlign:
            (block.align as React.CSSProperties["textAlign"]) || undefined,
          lineHeight: block.lineHeight,
          letterSpacing: block.letterSpacing
            ? block.letterSpacing + "pt"
            : undefined,
          tabSize: block.tabWidth ? block.tabWidth + "pt" : undefined,
          marginTop: block.spaceBefore ? block.spaceBefore + "pt" : undefined,
          fontWeight: block.weight,
          fontStyle: block.italic === "true" ? "italic" : undefined,
          textDecoration:
            [
              block.underline === "true" ? "underline" : "",
              block.strike === "true" ? "line-through" : "",
            ]
              .filter(Boolean)
              .join(" ") || undefined,
        }}
      >
        {stops.slice(0, -1).map((start, i) => {
          const end = stops[i + 1],
            active = list.filter((m) => m.start <= start && m.end >= end);
          const get = (kind: string) => active.find((m) => m.kind === kind);
          const style = {
            fontWeight: get("Bold") ? "bold" : undefined,
            fontStyle: get("Italic") ? "italic" : undefined,
            textDecoration:
              [
                get("Underline") ? "underline" : "",
                get("Strikethrough") ? "line-through" : "",
              ]
                .filter(Boolean)
                .join(" ") || undefined,
            color: get("Color")?.value,
            fontSize: get("Size")?.value
              ? get("Size")!.value + "pt"
              : undefined,
          };
          const content = text.slice(start, end),
            link = get("Link");
          return link && link.value && /^https?:\/\//i.test(link.value) ? (
            <a
              key={start}
              href={link.value}
              rel="noreferrer"
              target="_blank"
              style={style}
            >
              {content}
            </a>
          ) : (
            <span key={start} style={style}>
              {content}
            </span>
          );
        })}
      </span>
    );
  }
  const actions: D.EditorAction[] = [
    ["Bold", Bold],
    ["Italic", Italic],
    ["Underline", Underline],
    ["Strikethrough", Strikethrough],
    ["Link", Link],
    ["Color", Palette],
    ["Size", Type],
  ].map(([name, I]) => {
    const kind = name as string;
    return {
      id: kind,
      label: kind,
      icon: icon(I as any),
      disabled: !selected,
      compact: ["Strikethrough", "Size"].includes(kind),
      pressed:
        !!selected &&
        (marks[selected.field] ?? []).some(
          (x) =>
            x.kind === kind &&
            x.start === selected.start &&
            x.end === selected.end,
        ),
      onAction: () => apply(kind),
    };
  });
  const blockActions: D.EditorAction[] = [
    ["Copy block ID", Copy],
    ["Save to knowledge base", BookOpen],
    ["Move up", ArrowUp],
    ["Move down", ArrowDown],
    ["Remove block", Trash2],
  ].map(([name, I]) => ({
    id: name as string,
    label: name as string,
    icon: icon(I as any),
    destructive: name === "Remove block",
    onAction: () => setNote(name + " · gallery example"),
  }));
  const control = (key: string, label: string, placeholder: string) => (
    <D.CompactField label={label} htmlFor={id + key}>
      <D.Input
        id={id + key}
        value={style[key] ?? ""}
        placeholder={placeholder}
        onChange={(e) => override(key, e.target.value)}
      />
    </D.CompactField>
  );
  return (
    <div className="editor-demo" data-inspector-open={panel || undefined}>
      <div className="editor-demo-top">
        <div>
          <strong>Platform engineer</strong>
          <span>{dirty ? "Unsaved changes" : "Sample draft"}</span>
        </div>
        <div>
          <D.Button
            size="sm"
            variant="ghost"
            onClick={() => setPreview((p) => !p)}
          >
            {icon(Eye)} {preview ? "Edit" : "Preview"}
          </D.Button>
          <D.EditorSaveButton
            status={dirty || note !== "Demo saved" ? "dirty" : "saved"}
            onSave={() => {
              setDirty(false);
              setNote("Demo saved");
            }}
          />
        </div>
      </div>
      <div className="editor-demo-layout">
        <div
          className="editor-demo-content"
          data-mobile-hidden={preview || undefined}
        >
          <div className="editor-demo-toolbar">
            <D.SelectionToolbar
              context={selected ? "Selected text" : labels[current]}
              hint={
                selected
                  ? selected.end - selected.start + " characters"
                  : "Select text to format"
              }
              actions={actions}
              blockActions={blockActions}
              onStyle={() => setPanel((p) => !p)}
              styleOpen={panel}
              styleDisabled={!focus}
            />
            {parameter && (
              <div className="editor-demo-parameter">
                <D.CompactField
                  label={parameter + " selected text"}
                  htmlFor={id + "parameter"}
                >
                  <D.Input
                    id={id + "parameter"}
                    value={argument}
                    onChange={(e) => setArgument(e.target.value)}
                  />
                </D.CompactField>
                <D.Button
                  size="sm"
                  onClick={() => apply(parameter, argument)}
                  disabled={
                    parameter === "Link"
                      ? !/^https?:\/\/[^\s]+$/i.test(argument)
                      : parameter === "Color"
                        ? !/^#[\da-f]{6}$/i.test(argument)
                        : !(Number(argument) >= 6 && Number(argument) <= 60)
                  }
                >
                  Apply
                </D.Button>
                <D.Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setParameter(undefined)}
                >
                  Cancel
                </D.Button>
              </div>
            )}
          </div>
          <div className="editor-demo-fields">
            <div className="editor-demo-section">
              <D.Button
                variant="ghost"
                className="editor-demo-section-toggle"
                aria-expanded={contact}
                onClick={() => setContact(!contact)}
              >
                {icon(GripVertical)}
                <span>Contact details</span>
                <small>3 fields</small>
                {icon(contact ? ChevronDown : ChevronRight)}
              </D.Button>
              {contact && (
                <div className="editor-demo-fields-inner">
                  {field("name")}
                  <div className="editor-demo-grid">
                    {field("email")}
                    {field("site")}
                  </div>
                </div>
              )}
            </div>
            <div className="editor-demo-section">
              <D.Button
                variant="ghost"
                className="editor-demo-section-toggle"
                aria-expanded={experience}
                onClick={() => setExperience(!experience)}
              >
                {icon(GripVertical)}
                <span>Work experience</span>
                <small>1 role</small>
                {icon(experience ? ChevronDown : ChevronRight)}
              </D.Button>
              {experience && (
                <div className="editor-demo-fields-inner">
                  <div className="editor-demo-role">
                    {icon(ChevronDown)} <b>Northstar Labs</b>
                    <span>Experience</span>
                  </div>
                  {field("company")}
                  <div className="editor-demo-grid">
                    {field("role")}
                    {field("dates")}
                  </div>
                  <div className="editor-demo-achievements">
                    <div className="editor-demo-list-heading">
                      <span>Achievements</span>
                      <D.Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setNote("List style · gallery example")}
                      >
                        {icon(SlidersHorizontal)} List style
                      </D.Button>
                    </div>
                    {(["b1", "b2", "b3"] as Field[]).map((k) => (
                      <div key={k} className="editor-demo-bullet">
                        <span>•</span>
                        {field(k, true)}
                      </div>
                    ))}
                    <D.Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setNote("Add bullet · gallery example")}
                    >
                      {icon(Plus)} Add bullet
                    </D.Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="editor-demo-status" role="status">
            {note || "Selection formatting and block style are separate."}
          </div>
        </div>
        <div
          className="editor-demo-preview"
          data-mobile-visible={preview || undefined}
        >
          <div className="editor-demo-preview-head">
            <span>{icon(Check)} Live preview</span>
            <small>A4 · 1 page</small>
          </div>
          <div className="editor-demo-paper-container">
            <article className="editor-demo-paper">
              <h3>{renderText("name")}</h3>
              <p>
                {renderText("email")} · {renderText("site")}
              </p>
              <h4>Summary</h4>
              <p>
                Platform engineer building reliable systems and thoughtful
                developer experiences.
              </p>
              <h4>Work experience</h4>
              <b>{renderText("company")}</b>
              <div className="editor-demo-paper-role">
                <b>{renderText("role")}</b>
                <em>{renderText("dates")}</em>
              </div>
              <ul>
                {(["b1", "b2", "b3"] as Field[]).map((k) => (
                  <li key={k}>{renderText(k)}</li>
                ))}
              </ul>
              <h4>Skills</h4>
              <p>Go · TypeScript · PostgreSQL · Kafka · Kubernetes</p>
              <h4>Education</h4>
              <b>B.Sc. Computer Science</b>
              <p>Example University</p>
            </article>
          </div>
        </div>
        <D.ResponsiveInspector
          open={panel}
          onOpenChange={setPanel}
          title={labels[current]}
          description="Block typography"
          returnFocusRef={anchor}
          footer={
            <>
              <D.Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setStyles((s) => ({ ...s, [current]: {} }));
                  setDirty(true);
                }}
              >
                Reset overrides
              </D.Button>
              <D.Button
                size="sm"
                onClick={() => {
                  setPanel(false);
                }}
              >
                Done
              </D.Button>
            </>
          }
        >
          <div className="editor-demo-inherit">
            Inherits from Body · Inter, 10 pt
          </div>
          <D.FontPicker
            families={catalog}
            value={style.font}
            inheritedFamily="Inter"
            onChange={(font) => override("font", font)}
          />
          <div className="editor-demo-grid">
            {control("size", "Size (pt)", "10 · inherited")}
            {control("weight", "Weight", "400 · inherited")}
          </div>
          <D.Label>Alignment</D.Label>
          <div className="editor-demo-toggle-set">
            {(
              [
                [AlignLeft, "left"],
                [AlignCenter, "center"],
                [AlignRight, "right"],
                [AlignJustify, "justify"],
              ] as const
            ).map(([I, n]) => (
              <D.Toggle
                key={n}
                pressed={(style.align ?? "left") === n}
                onPressedChange={() => override("align", n)}
                aria-label={"Align " + n}
              >
                {icon(I)}
              </D.Toggle>
            ))}
          </div>
          <D.CompactField label="Text color" htmlFor={id + "color"}>
            <D.Input
              id={id + "color"}
              type="color"
              value={style.color ?? "#222222"}
              onChange={(e) => override("color", e.target.value)}
            />
          </D.CompactField>
          <D.Label>Decorations</D.Label>
          <div className="editor-demo-toggle-set">
            {(
              [
                [Italic, "italic"],
                [Underline, "underline"],
                [Strikethrough, "strike"],
              ] as const
            ).map(([I, n]) => (
              <D.Toggle
                key={n}
                aria-label={"Block " + n}
                pressed={style[n] === "true"}
                onPressedChange={(p) => override(n, p ? "true" : undefined)}
              >
                {icon(I)}
              </D.Toggle>
            ))}
          </div>
          <D.Collapsible open={advanced} onOpenChange={setAdvanced}>
            <D.CollapsibleTrigger asChild>
              <D.Button
                variant="ghost"
                size="sm"
                className="editor-demo-advanced"
              >
                {icon(advanced ? ChevronDown : ChevronRight)} Advanced
                typography
              </D.Button>
            </D.CollapsibleTrigger>
            <D.CollapsibleContent>
              <div className="editor-demo-grid">
                {control("lineHeight", "Line height", "Inherited")}
                {control("letterSpacing", "Letter spacing", "Inherited")}
                {control("spaceBefore", "Space before", "Default")}
                {control("tabWidth", "Tab stop width", "Inherited")}
              </div>
            </D.CollapsibleContent>
          </D.Collapsible>
        </D.ResponsiveInspector>
      </div>
    </div>
  );
}
export function EditorPrimitiveDemo({
  kind,
}: {
  kind: "field" | "toolbar" | "menu" | "font" | "inspector" | "save";
}) {
  const id = useId(),
    [font, setFont] = useState<string>(),
    [open, setOpen] = useState(false),
    [picked, setPicked] = useState(false),
    [note, setNote] = useState("");
  const ref = useRef<HTMLButtonElement>(null);
  if (kind === "save")
    return (
      <D.EditorSaveButton
        status={picked ? "saved" : "dirty"}
        onSave={() => setPicked(true)}
      />
    );
  if (kind === "field")
    return (
      <D.CompactField htmlFor={id} label="Short text">
        <D.Input id={id} defaultValue="Quiet text field" />
      </D.CompactField>
    );
  if (kind === "font")
    return (
      <D.FontPicker
        label="Example font"
        families={catalog}
        value={font}
        inheritedFamily="Inter"
        onChange={setFont}
      />
    );
  if (kind === "menu")
    return (
      <>
        <D.BlockActionMenu
          label="Example block actions"
          actions={[
            {
              id: "copy",
              label: "Copy example ID",
              icon: icon(Copy),
              onAction: () => setNote("Example copied"),
            },
          ]}
        />
        <output>{note}</output>
      </>
    );
  if (kind === "toolbar")
    return (
      <D.SelectionToolbar
        context="Selected text"
        hint="12 characters"
        actions={[
          {
            id: "bold",
            label: "Example bold",
            icon: icon(Bold),
            pressed: picked,
            onAction: () => setPicked(!picked),
          },
        ]}
      />
    );
  return (
    <>
      <D.Button ref={ref} variant="outline" onClick={() => setOpen(true)}>
        Open style inspector
      </D.Button>
      <D.ResponsiveInspector
        open={open}
        onOpenChange={setOpen}
        title="Example block"
        description="Block typography"
        returnFocusRef={ref}
      >
        <D.FontPicker
          label="Inspector font"
          families={catalog}
          value={font}
          onChange={setFont}
        />
      </D.ResponsiveInspector>
    </>
  );
}

export function WritingStudy(){
 const [mode,setMode]=useState("Blank")
 const [actions,setActions]=useState(false)
 const [reverse,flip]=useState(false)
 const lines=["Built a reporting dashboard for six teams.","Reduced report preparation by two hours a week."]
 return <div>
 <div className="writing-switch">{["Blank","Write","Review"].map(m=><D.Button key={m} variant={mode===m?"default":"ghost"} aria-pressed={mode===m} onClick={()=>{setMode(m);setActions(false)}}>{m}</D.Button>)}</div>
 <div className="writing-study">
 <div className="writing-paper">
 {mode==="Blank"?<><h3>Your full name</h3><p>Email · Phone · Location</p><hr/><D.Button variant="outline" onClick={()=>setMode("Write")}><Plus/>Add sample experience</D.Button></>:<>
 <h3>Alex Morgan</h3><p>alex@example.com</p><hr/>
 <strong>Experience</strong><p>Studio North · Analyst</p>
 <D.BlockHandle label="Experience actions" aria-expanded={actions} onClick={()=>setActions(!actions)}/>
 {actions&&<D.Button variant="outline" onClick={()=>{flip(!reverse);setActions(false)}}>Swap bullets</D.Button>}
 {(reverse?[...lines].reverse():lines).map(line=><p key={line}>{mode==="Review"&&line===lines[1]?<mark>• {line}</mark>:"• "+line}</p>)}</>}
 </div>
 {mode==="Review"&&<aside><strong>Review</strong><p>Time savings</p><blockquote>{lines[1]}</blockquote></aside>}
 </div></div>
}
