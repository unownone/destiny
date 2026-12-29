import { SchemePicker, type Scheme } from "./ui";
import { Components } from "./catalog";
import { EditorControlsDemo, WritingStudy } from "./editor-gallery";
import { WorkspaceControlsDemo } from "./workspace-gallery";
import { IconsGallery } from "./icons-gallery";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  Copy,
  Check,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { Button, Label, Input, Textarea, Badge, RecordList } from "./ui";
import "./dist/style.css";
import "./gallery.css";

const pages = [
  "Foundations",
  "Components",
  "Icons",
  "Resume AI",
  "JobOS",
  "Portfolio",
];
const intro = [
  "The visual language behind our products.",
  "Reusable parts, built on shadcn/ui.",
  "Product and brand marks for every consuming app.",
  "Edit a profile and review the live draft.",
  "Track applications and their next steps.",
  "See how the same palette works on a personal site.",
];
function Orbit() {
  return (
    <svg
      className="orbit"
      aria-hidden="true"
      viewBox="0 0 360 210"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      {Array.from({ length: 42 }, (_, i) => (
        <ellipse
          key={i}
          cx={98 + 4 * i}
          cy={105}
          rx={83}
          ry={34}
          transform={`rotate(${-55 + i * 2.68} ${98 + 4 * i} 105)`}
        />
      ))}
    </svg>
  );
}
function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>
        <small>{n} /</small>
        {title}
      </h2>
      {children}
    </section>
  );
}
const colors = [
  ["Paper", "background"],
  ["Ink", "foreground"],
  ["Primary", "primary"],
  ["Muted", "muted-foreground"],
  ["Signal", "signal"],
];
function Foundations({ dark }: { dark: boolean }) {
  const [message, set] = useState("");
  const style = getComputedStyle(document.body);
  return (
    <>
      <Section n="01" title="Color">
        <div className="palette">
          {colors.map(([name, key]) => {
            const hex = style
              .getPropertyValue("--" + key)
              .trim()
              .toUpperCase();
            return (
              <Button variant="ghost"
                key={key}
                aria-label={"Copy " + name + " " + hex}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(hex);
                    set("Copied " + hex);
                  } catch {
                    set("Copy manually — " + hex);
                  }
                }}
              >
                <span className="sample" style={{ background: hex }} />
                <strong>
                  {name}
                  {message === "Copied " + hex ? <Check /> : <Copy />}
                </strong>
                <code>{hex}</code>
              </Button>
            );
          })}
        </div>
        <p role="status">
          {message || "Select a swatch to copy its hex value."}
        </p>
      </Section>
      <Section n="02" title="Typography">
        {[
          ["Display · 700", "Make it clear."],
          ["Heading · 650", "Design roles"],
          ["Action · 600", "Save draft"],
          ["Body · 450", "Use plain language and leave space for the work."],
          ["Metadata · 700", "UPDATED 12 MAY · 09:41 UTC"],
        ].map(([label, value]) => (
          <div className="type" key={label}>
            <small>{label}</small>
            <span>{value}</span>
          </div>
        ))}
      </Section>
      <Section n="03" title="Spacing & motion">
        <p>
          Use 8 px between related controls, 16 px within groups and 32 px
          between groups. Keep transitions under 200 ms and respect reduced
          motion.
        </p>
      </Section>
    </>
  );
}
function Resume() {
  const draft = JSON.parse(sessionStorage.getItem("destiny-draft") || "{}") as {
    name?: string;
    bio?: string;
  };
  const [name, N] = useState(draft.name ?? "Mira Shah"),
    [bio, B] = useState(
      draft.bio ?? "Product designer making financial tools easier to use.",
    ),
    [saved, S] = useState("");
  return (
    <>
    <Section n="01" title="Contextual editor"><EditorControlsDemo /></Section>
    <Section n="01a" title="Document workspace study"><WritingStudy /></Section>
    <Section n="01b" title="Workspace controls"><WorkspaceControlsDemo /></Section>
    <Section n="02" title="Profile">
      <div className="split">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sessionStorage.setItem(
              "destiny-draft",
              JSON.stringify({ name, bio }),
            );
            S("Draft saved for this session");
          }}
        >
          <Label>
            Full name
            <Input
              required
              value={name}
              onChange={(e) => {
                N(e.target.value);
                S("");
              }}
            />
          </Label>
          <Label>
            Summary
            <Textarea
              required
              rows={4}
              value={bio}
              onChange={(e) => {
                B(e.target.value);
                S("");
              }}
            />
          </Label>
          <Button disabled={!name.trim() || !bio.trim()}>
            Save draft <ArrowRight />
          </Button>
          <p role="status">{saved}</p>
        </form>
        <article>
          <small>Live preview</small>
          <h3>{name}</h3>
          <p>{bio}</p>
        </article>
      </div>
    </Section>
    </>
  );
}
const jobs = [
  ["Linear", "Product designer", "Interview"],
  ["Figma", "Design engineer", "Applied"],
  ["Stripe", "UX writer", "Saved"],
];
function Board() {
  const [id, select] = useState("Linear"),
    [query, Q] = useState(""),
    [done, D] = useState<string[]>([]);
  const list = jobs.filter((j) =>
    j.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  const active = list.find((j) => j[0] === id) || list[0];
  return (
    <Section n="01" title="Applications">
      <div className="split">
        <div>
          <Label>
            Search applications
            <Input
              type="search"
              value={query}
              onChange={(e) => Q(e.target.value)}
            />
          </Label>
          {active ? (
            <RecordList
              label="Applications"
              selected={active[0]}
              onSelect={select}
              records={list.map(([id, meta, status]) => ({
                id,
                title: id,
                meta,
                status: <Badge variant="outline">{status}</Badge>,
              }))}
            />
          ) : (
            <p role="status">No matches. Try another company or role.</p>
          )}
        </div>
        {active && (
          <article>
            <small style={{ color: "var(--signal)" }}>{active[2]}</small>
            <h3>{active[0]}</h3>
            <p>{active[1]}</p>
            <Button
              variant="outline"
              onClick={() =>
                D(
                  done.includes(active[0])
                    ? done.filter((x) => x !== active[0])
                    : [...done, active[0]],
                )
              }
            >
              {done.includes(active[0]) ? "Undo follow-up" : "Mark followed up"}
            </Button>
          </article>
        )}
      </div>
    </Section>
  );
}
function App() {
  const [scheme, setScheme] = useState<Scheme>("paper");
  const [dark, theme] = useState(document.body.classList.contains("dark"));
  const [page, P] = useState(
    Math.max(0, pages.indexOf(decodeURIComponent(location.hash.slice(1)))),
  );
  React.useEffect(() => {
    window.onhashchange = () => {
      P(Math.max(0, pages.indexOf(decodeURIComponent(location.hash.slice(1)))));
      window.scrollTo(0, 0);
    };
  }, []);
  return (
    <div className="wrap">
      <header>
        <a href="#Foundations" className="brand">
          <span className="destiny-mark" aria-hidden="true" />
          Destiny
        </a>
        <nav>
          {pages.map((x, i) => (
            <a
              key={x}
              aria-current={page === i ? "page" : undefined}
              href={"#" + x}
            >
              {x}
            </a>
          ))}
        </nav>
        <Button variant="ghost"
          className="theme"
          aria-label={dark ? "Light mode" : "Dark mode"}
          onClick={() => {
            document.body.classList.toggle("dark");
            theme(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </Button>
      </header>
      <main>
        <div className="hero">
          <div>
            <small>Design system &nbsp; / &nbsp; v1.4</small>
            <h1>
              {pages[page]}
              <span>.</span>
            </h1>
            <p>{intro[page]}</p>
          </div>
          <Orbit />
        </div>
        <div className="scheme-row">Color scheme
          <SchemePicker value={scheme} onChange={next => {
            document.body.dataset.scheme = next;
            setScheme(next);
          }} />
          <span aria-hidden="true" />
        </div>
        {[
          <Foundations dark={dark} />,
          page === 1 ? <Components /> : null,
          page === 2 ? <IconsGallery /> : null,
          <Resume />,
          <Board />,
          <section className="portfolio-demo">
            <small>Selected work / 01</small>
            <h2>Resume AI</h2>
            <p>Write, tailor and publish a résumé from one workspace.</p>
            <a href="https://ikr.one/#work">Explore Imon’s work ↗</a>
          </section>,
        ].map((x, i) => (
          <div key={i} hidden={i !== page}>
            {x}
          </div>
        ))}
      </main>
      <footer>
        <small>Destiny / 1.4</small>
        <a href="https://github.com/unownone/destiny">
          Source <ArrowUpRight size={16} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
