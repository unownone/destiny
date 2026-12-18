import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  Copy,
  Check,
  ArrowUpRight,
  Asterisk,
  ArrowRight,
} from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Badge,
  Alert,
  AlertTitle,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  RecordList,
} from "./ui";
import "./dist/style.css";
import "./gallery.css";

const pages = ["Foundations", "Components", "Resume AI", "JobOS"];
const intro = [
  "The visual language behind our products.",
  "Reusable parts, built on shadcn/ui.",
  "Edit a profile and review the live draft.",
  "Track applications and their next steps.",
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
  ["Blue", "primary"],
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
              <button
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
              </button>
            );
          })}
        </div>
        <p role="status">
          {message || "Select a swatch to copy its hex value."}
        </p>
      </Section>
      <Section n="02" title="Typography">
        {[
          ["Display", "Make it clear."],
          ["Body", "Use plain language and leave space for the work."],
          ["Metadata", "UPDATED 12 MAY · 09:41 UTC"],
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
function Inspector() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          View details <ArrowUpRight />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Detail sheet</SheetTitle>
        <SheetDescription>
          Keep the current task in view while inspecting one record. Press
          Escape to return.
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );
}
function Components() {
  const [status, set] = useState("Ready");
  return (
    <>
      <Section n="01" title="Actions">
        <div className="row">
          <Button onClick={() => set("Changes saved")}>Save changes</Button>
          <Inspector />
          <Button variant="ghost" onClick={() => set("Ready")}>
            Reset
          </Button>
          <Button disabled>Unavailable</Button>
        </div>
        <p role="status">{status}</p>
        <p>
          Use one primary action per task. Outline opens secondary actions.
          Ghost keeps low-priority actions quiet.
        </p>
      </Section>
      <Section n="02" title="Fields">
        <label>
          Email
          <Input type="email" placeholder="name@example.com" />
        </label>
        <label>
          Note
          <Textarea aria-invalid aria-describedby="hint" defaultValue=" " />
        </label>
        <p id="hint">Invalid example — enter a note before saving.</p>
      </Section>
      <Section n="03" title="Navigation & feedback">
        <Tabs defaultValue="summary">
          <TabsList aria-label="Record">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="summary">
            <Badge>Draft</Badge>
          </TabsContent>
          <TabsContent value="history">
            <Alert>
              <AlertTitle>Version 1 saved</AlertTitle>
            </Alert>
          </TabsContent>
        </Tabs>
        <p>
          Use tabs for peer views, badges for persistent state and alerts for
          important changes. Use arrow keys to switch tabs.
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
    <Section n="01" title="Profile">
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
          <label>
            Full name
            <Input
              required
              value={name}
              onChange={(e) => {
                N(e.target.value);
                S("");
              }}
            />
          </label>
          <label>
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
          </label>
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
          <label>
            Search applications
            <Input
              type="search"
              value={query}
              onChange={(e) => Q(e.target.value)}
            />
          </label>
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
          <Asterisk size={44} strokeWidth={3} />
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
        <button
          className="theme"
          aria-label={dark ? "Light mode" : "Dark mode"}
          onClick={() => {
            document.body.classList.toggle("dark");
            theme(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </header>
      <main>
        <div className="hero">
          <div>
            <small>Design system &nbsp; / &nbsp; v1.0</small>
            <h1>
              {pages[page]}
              <span>.</span>
            </h1>
            <p>{intro[page]}</p>
          </div>
          <Orbit />
        </div>
        {[
          <Foundations dark={dark} />,
          <Components />,
          <Resume />,
          <Board />,
        ].map((x, i) => (
          <div key={i} hidden={i !== page}>
            {x}
          </div>
        ))}
      </main>
      <footer>
        <small>Destiny / 1.0</small>
        <a href="https://github.com/unownone/destiny">
          Source <ArrowUpRight size={16} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
