import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import * as D from "./ui";
import { EditorPrimitiveDemo } from "./editor-gallery";
import { Search, Plus, ArrowUpRight, Paperclip, Star } from "lucide-react";

function UsageExample() {
  const [scenario, setScenario] = useState("member");
  const guest = scenario === "guest";
  const [now, setNow] = useState(Date.now);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [open]);
  const day = 86_400_000;
  const [sampleDay] = useState(() => Math.floor(now / day));
  const currentDay = Math.floor(now / day);
  const remaining =
    currentDay !== sampleDay || scenario === "signed-in"
      ? 5
      : scenario === "empty"
        ? 0
        : 4;
  const seconds = Math.ceil(((currentDay + 1) * day - now) / 1000);
  return (
    <>
      <D.NativeSelect
        aria-label="Allowance example"
        value={scenario}
        onChange={(event) => setScenario(event.target.value)}
      >
        <D.NativeSelectOption value="member">Member</D.NativeSelectOption>
        <D.NativeSelectOption value="guest">
          Guest trial used
        </D.NativeSelectOption>
        <D.NativeSelectOption value="empty">
          Daily limit reached
        </D.NativeSelectOption>
        <D.NativeSelectOption value="signed-in">
          After sign-in
        </D.NativeSelectOption>
      </D.NativeSelect>
      <D.Dialog
        open={open}
        onOpenChange={(next) => {
          setNow(Date.now());
          setOpen(next);
        }}
      >
        <D.DialogTrigger asChild>
          <D.Button variant="ghost" className="usage-trigger">
            {guest ? (
              "Review allowance"
            ) : (
              <>
                <D.UsageDial label="Credits left" value={remaining} max={5} />
                Profile · {remaining}/5 credits left
              </>
            )}
          </D.Button>
        </D.DialogTrigger>
        <D.DialogContent className="usage-example">
          {guest ? (
            <>
              <D.DialogTitle>Free trial used</D.DialogTitle>
              <D.DialogDescription>
                Sign in for five free reviews each day. Keep your draft and this
                result.
              </D.DialogDescription>
              <D.Button onClick={() => setScenario("signed-in")}>
                Sign in and keep draft
              </D.Button>
            </>
          ) : (
            <>
              <D.DialogTitle>{remaining}/5 credits left</D.DialogTitle>
              <D.DialogDescription>
                {remaining === 0
                  ? "Wait until the next refresh for a new hosted review. Cached results and local checks are still free."
                  : "Shared across web and MCP. One hosted review includes both scores."}
              </D.DialogDescription>
              <strong role="timer">
                Refreshes in {Math.floor(seconds / 3600)}h{" "}
                {Math.floor(seconds / 60) % 60}m {seconds % 60}s
              </strong>
              <div>All five credits refresh daily at 00:00 UTC.</div>
              <div>
                Last review ·{" "}
                {scenario === "signed-in"
                  ? "Guest trial used"
                  : "1 credit used"}
              </div>
            </>
          )}
        </D.DialogContent>
      </D.Dialog>
    </>
  );
}

function MetricExamples() {
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(false), 1600);
    return () => clearTimeout(timer);
  }, [pending]);
  return (
    <div className="metric-examples">
      <D.Button
        variant="outline"
        disabled={pending}
        onClick={() => setPending(true)}
      >
        Replay calculation
      </D.Button>
      {pending ? (
        <D.MetricReadout
          label="Resume quality"
          state="pending"
          status="Calculating…"
        />
      ) : (
        <D.MetricReadout
          label="Resume quality"
          value={82}
          max={100}
          breakdown={{
            label: "Breakdown",
            items: [
              {
                label: "Clarity",
                explanation:
                  "How clearly the bullet identifies your work and who used it.",
                value: 90,
              },
              {
                label: "Impact",
                explanation:
                  "How well the bullet shows what changed. Team count shows reach, but not the outcome.",
                value: 74,
              },
            ],
            description: "Clear ownership. Missing a measured outcome.",
            defaultOpen: true,
          }}
        />
      )}
      {pending ? (
        <D.MetricReadout
          label="Job match"
          state="pending"
          status="Calculating…"
        />
      ) : (
        <D.MetricReadout
          label="Job match"
          value={68}
          max={100}
          breakdown={{
            label: "Breakdown",
            items: [
              {
                label: "Delivery",
                explanation:
                  "How closely the deployment work matches the job’s release automation requirements.",
                value: 88,
              },
              {
                label: "Operations",
                explanation:
                  "How much evidence supports the on-call requirement. Missing evidence does not mean missing experience.",
                value: 48,
              },
            ],
            description: "Six teams show reach. On-call scope is unclear.",
          }}
        />
      )}
      <D.MetricReadout label="Previous result" value={0} status="Outdated" />
      <D.MetricReadout
        label="Next result"
        state="pending"
        status="Calculating…"
      />
      <D.MetricReadout label="Baseline" state="unavailable" status="No data" />
    </div>
  );
}

function CodeBlockDemo() {
  useEffect(() => {
    D.initCodeBlocks();
  }, []);
  return (
    <D.CodeBlock label="Shell" code="npx skills@latest add unownone/skills" />
  );
}

const cities = ["Berlin", "London", "Melbourne", "Tokyo"];
const roles = [
  { name: "Design", value: 18 },
  { name: "Research", value: 7 },
  { name: "Product", value: 12 },
];
function SampleForm() {
  const form = useForm({ defaultValues: { name: "" } });
  return (
    <D.Form {...form}>
      <form onSubmit={form.handleSubmit(() => D.toast.success("Name saved"))}>
        <D.FormField
          control={form.control}
          name="name"
          rules={{ required: "Enter a name" }}
          render={({ field }) => (
            <D.FormItem>
              <D.FormLabel>Display name</D.FormLabel>
              <D.FormControl>
                <D.Input {...field} />
              </D.FormControl>
              <D.FormMessage />
            </D.FormItem>
          )}
        />
        <D.Button size="sm">Submit</D.Button>
      </form>
    </D.Form>
  );
}
function Meeting() {
  const [date, set] = useState<Date>();
  return <D.DatePicker label="Interview date" value={date} onChange={set} />;
}
function Multiple() {
  const [list, set] = useState(["Berlin"]);
  return (
    <>
      <D.MultiSelect
        label="Locations"
        options={cities}
        value={list}
        onChange={set}
      />
      <output>{list.join(", ") || "Any location"}</output>
    </>
  );
}
function Upload() {
  const [files, set] = useState<File[]>([]);
  return (
    <>
      <D.FileDropzone label="Choose or drop files" multiple onFiles={set} />
      <output>{files.map((f) => f.name).join(", ")}</output>
    </>
  );
}
function Pages() {
  const [current, set] = useState(1);
  return (
    <D.Pagination>
      <D.PaginationContent>
        {[1, 2, 3].map((n) => (
          <D.PaginationItem key={n}>
            <D.PaginationLink
              href="#Components"
              aria-label={"Page " + n}
              isActive={current === n}
              onClick={(e) => {
                e.preventDefault();
                set(n);
              }}
            >
              {n}
            </D.PaginationLink>
          </D.PaginationItem>
        ))}
      </D.PaginationContent>
    </D.Pagination>
  );
}
function Directory() {
  const [id, set] = useState("Berlin");
  return (
    <D.RecordList
      label="Offices"
      selected={id}
      onSelect={set}
      records={cities
        .slice(0, 2)
        .map((id) => ({ id, title: id, meta: "Office", status: "" }))}
    />
  );
}
function Dates() {
  const [value, set] = useState<Date>();
  return <D.Calendar mode="single" selected={value} onSelect={set} />;
}
const notify = (label: string) => () => D.toast(label);
function cover(label: string, from: string, to: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 432"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="432" fill="url(#g)"/><text x="36" y="392" fill="#fff" font-size="42" font-family="sans-serif">${label}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
const showcaseItems: D.EditorialItem[] = [
  {
    id: "jobos",
    href: "#JobOS",
    image: cover("jobOS", "#102f2a", "#006653"),
    imageAlt: "jobOS board preview",
    category: "Job search",
    title: "jobOS",
    description:
      "Keep applications, follow-ups and next steps in one shared record.",
    meta: "jobs.ikr.one",
    icon: <D.JobOSIcon size={18} />,
  },
  {
    id: "resume-ai",
    href: "#Resume%20AI",
    image: cover("Resume AI", "#184de7", "#8faeff"),
    imageAlt: "Resume AI editor preview",
    category: "Resume builder",
    title: "Resume AI",
    description:
      "Write, tailor and publish a résumé from one workspace.",
    meta: "resumes.ikr.one",
    icon: <D.ResumeAIIcon size={18} />,
  },
  {
    id: "prosume",
    href: "#Foundations",
    image: cover("Prosume", "#802b72", "#ffa980"),
    imageAlt: "Prosume review preview",
    category: "Résumé review",
    title: "Prosume",
    description:
      "See résumé feedback on the page, next to the sentence that prompted it.",
    meta: "resume.ikr.one",
    icon: <D.ProsumeIcon size={18} />,
  },
  {
    id: "hire-a-cat",
    href: "#Portfolio",
    image: cover("Hire a Cat", "#0E0E10", "#FF6B00"),
    imageAlt: "Hire a Cat marketplace preview",
    category: "Marketplace",
    title: "Hire a Cat",
    description:
      "Find a cat for the jobs that need knocking a glass off the table.",
    meta: "hire-a-cat.com",
    icon: <D.HireACatIcon size={18} />,
  },
];
function MotionDemo() {
  return (
    <div className="destiny-motion-demo">
      <div className="destiny-motion-swatch destiny-motion-hover destiny-motion-press">
        Hover / press
      </div>
      <div className="destiny-editorial-media" style={{ minHeight: 88 }}>
        <img
          className="destiny-editorial-cover destiny-motion-thumb"
          src={cover("Zoom", "#321d37", "#802b72")}
          alt=""
        />
        <span className="destiny-editorial-go destiny-motion-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </div>
  );
}
function IconGallery() {
  return (
    <div className="destiny-icon-grid">
      {D.productIconNames.map((name) => (
        <div className="destiny-icon-chip" key={name}>
          <D.ProductIcon name={name} size={28} />
          {name}
        </div>
      ))}
      {D.brandIconNames.map((name) => (
        <div className="destiny-icon-chip" key={name}>
          <D.BrandIcon name={name} size={28} />
          {name}
        </div>
      ))}
    </div>
  );
}
function GroveScene({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <div
      className={"destiny destiny-jobos-scene" + (dark ? " dark" : "")}
      data-scheme="grove"
    >
      <div className="row">
        <D.Button
          type="button"
          size="sm"
          variant="outline"
          aria-pressed={!dark}
          onClick={() => setDark(false)}
        >
          Grove light
        </D.Button>
        <D.Button
          type="button"
          size="sm"
          variant="outline"
          aria-pressed={dark}
          onClick={() => setDark(true)}
        >
          Grove dark
        </D.Button>
      </div>
      {children}
    </div>
  );
}
function StatusPillDemo() {
  return (
    <div className="row">
      <D.StatusPill tone="accent" pulse>
        shortlisted
      </D.StatusPill>
      <D.StatusPill tone="claim" pulse>
        Claimed · 04:12
      </D.StatusPill>
      <D.StatusPill tone="blocked">apply_blocked</D.StatusPill>
      <D.StatusPill tone="dropped">duplicate · skip-list</D.StatusPill>
      <D.StatusPill>unclaimed</D.StatusPill>
    </div>
  );
}
function RevealDemo() {
  return (
    <div className="destiny-reveal-demo">
      <D.Reveal>
        <D.Card>
          <D.CardHeader>
            <D.CardTitle>Scattered sheets</D.CardTitle>
            <D.CardDescription>
              Follow-ups slip when the hunt lives in too many places.
            </D.CardDescription>
          </D.CardHeader>
        </D.Card>
      </D.Reveal>
      <D.Reveal delay={120}>
        <D.Card>
          <D.CardHeader>
            <D.CardTitle>One board</D.CardTitle>
            <D.CardDescription>
              Reveal settles content into place, and stays still when reduced
              motion is on.
            </D.CardDescription>
          </D.CardHeader>
        </D.Card>
      </D.Reveal>
    </div>
  );
}
function CounterDemo() {
  return (
    <div className="destiny-counter-demo">
      <div>
        <D.AnimatedCounter value={5} label="MCP clients" />
        <p>MCP clients named in the Hub connection guide</p>
      </div>
      <div>
        <D.AnimatedCounter value={3} label="job lanes" />
        <p>Discovery, Apply, Outreach</p>
      </div>
    </div>
  );
}
function BentoDemo() {
  return (
    <D.Bento>
      <D.BentoItem span={2}>
        <D.BentoTitle>Bring any agent</D.BentoTitle>
        <D.BentoDescription>
          Connect any MCP client at /mcp. Each client takes a Hub role and reads
          Hub skills instead of guessing.
        </D.BentoDescription>
      </D.BentoItem>
      <D.BentoItem>
        <D.AnimatedCounter value={5} label="MCP clients" />
        <D.BentoDescription>
          MCP clients named in the Hub connection guide
        </D.BentoDescription>
      </D.BentoItem>
      <D.BentoItem>
        <D.AnimatedCounter value={3} label="job lanes" />
        <D.BentoDescription>
          job lanes: Discovery, Apply, Outreach
        </D.BentoDescription>
      </D.BentoItem>
      <D.BentoItem>
        <D.BentoTitle>Your knowledge base</D.BentoTitle>
        <D.BentoDescription>
          Profile plus Hub memory, read by every worker.
        </D.BentoDescription>
      </D.BentoItem>
      <D.BentoItem>
        <D.BentoTitle>Smart queue</D.BentoTitle>
        <D.BentoDescription>
          Time-boxed claims, one owner per item.
        </D.BentoDescription>
      </D.BentoItem>
      <D.BentoItem span={2}>
        <D.BentoTitle>Stage flow</D.BentoTitle>
        <D.BentoDescription>
          Every job on one status line, blocked roles kept visible with the
          reason.
        </D.BentoDescription>
      </D.BentoItem>
    </D.Bento>
  );
}
function LoopDemo() {
  return (
    <D.LoopStrip
      label="jobOS loop"
      autoPlay
      steps={[
        { id: "find", label: "Find", detail: "score · packet" },
        { id: "apply", label: "Apply", detail: "submit · proof" },
        { id: "follow", label: "Follow up", detail: "email · LinkedIn" },
        { id: "hub", label: "Hub", detail: "one record" },
      ]}
    />
  );
}
function DocumentSceneDemo() {
  return <D.DocumentScene label="Document example" caption="Illustrative example" steps={[
    {id:"draft", label:"Draft", detail:"Start with a document", description:"A first version is ready to edit.", scene:<div style={{padding:24, background:"var(--background)", border:"1px solid var(--border)"}}><strong>Sample document</strong><p>Experience and selected projects</p></div>},
    {id:"tailor", label:"Tailor", detail:"Make a variation", description:"A variation highlights relevant work.", scene:<div style={{padding:24, background:"var(--background)", border:"1px solid var(--border)"}}><strong>Tailored document</strong><p>Selected projects and experience</p></div>},
  ]} />;
}
function BranchSceneDemo() {
  return <D.BranchScene label="Independent variations" source={{id:"original",label:"Original document",detail:"Remains unchanged"}} branches={[{id:"one",label:"Platform role",detail:"A private variation"},{id:"two",label:"Product role",detail:"Another private variation"}]} caption="Illustrative example" />;
}
const pipelineSources: D.FlowPipelineNode[] = [
  {
    id: "chatgpt",
    label: "ChatGPT",
    icon: <D.BrandIcon name="openai" size={16} />,
  },
  {
    id: "claude",
    label: "Claude",
    icon: <D.BrandIcon name="claude" size={16} />,
  },
  {
    id: "cursor",
    label: "Cursor",
    icon: <D.BrandIcon name="cursor" size={16} />,
  },
  {
    id: "codex",
    label: "Codex",
    icon: <D.BrandIcon name="codex" size={16} />,
  },
  { id: "grok", label: "Grok Bot" },
];
const pipelineLanes: D.FlowPipelineNode[] = [
  { id: "discovery", label: "Discovery", detail: "find · score · packet" },
  { id: "apply", label: "Apply", detail: "packet · submit · proof" },
  { id: "outreach", label: "Outreach", detail: "email + PDF · LinkedIn" },
];
function PipelineDemo() {
  return (
    <GroveScene>
      <D.FlowPipeline
        label="MCP harness pipeline"
        caption="/mcp · OAuth. Any MCP client connects to the jobOS Hub, which routes work to Discovery, Apply and Outreach."
        sources={pipelineSources}
        hub={{
          id: "hub",
          label: "jobOS Hub",
          detail: "one record · queue · memory",
          icon: <D.JobOSIcon size={22} />,
        }}
        lanes={pipelineLanes}
      />
    </GroveScene>
  );
}
const sieveItems: D.SieveItem[] = [
  {
    id: "northwind",
    title: "Northwind",
    meta: "Backend Engineer · Bengaluru",
    verdict: "fit",
    reason: "packet ready",
    score: 5,
  },
  {
    id: "harborsys",
    title: "HarborSys",
    meta: "Backend Engineer (Go) · Remote, India",
    verdict: "fit",
    reason: "packet ready",
    score: 4,
  },
  {
    id: "dup",
    title: "Northwind",
    meta: "Backend Engineer · Bengaluru",
    verdict: "drop",
    reason: "duplicate · skip-list",
  },
  {
    id: "atlas",
    title: "AtlasLab",
    meta: "Senior Software Engineer · US onsite",
    verdict: "drop",
    reason: "outside locations",
  },
  {
    id: "infra",
    title: "ExampleInfra",
    meta: "Platform Engineer · Remote",
    verdict: "fit",
    reason: "packet ready",
    score: 4,
  },
  {
    id: "cedar",
    title: "CedarWorks",
    meta: "Staff Backend · Hyderabad",
    verdict: "drop",
    reason: "Staff stretch",
  },
  {
    id: "mail",
    title: "MailCo",
    meta: "Apply by email · Remote",
    verdict: "drop",
    reason: "no live ATS URL",
  },
  {
    id: "demo",
    title: "DemoCo",
    meta: "Backend Engineer, Distributed Systems · Pune",
    verdict: "fit",
    reason: "packet ready",
    score: 5,
  },
];
function SieveDemo() {
  return (
    <GroveScene>
      <D.SieveStack
        label="Knowledge base sieve"
        items={sieveItems}
        gates={[
          { id: "profile", label: "Profile + memory" },
          { id: "skip", label: "Skip-list + live URL" },
        ]}
        incomingLabel="Incoming"
        droppedLabel="Dropped, with reason"
        shortlistLabel="Shortlist · apply packets"
        profile={
          <div className="destiny-sieve-profile">
            <div>
              <span>Titles</span>
              <b>Backend, Platform</b>
            </div>
            <div>
              <span>Locations</span>
              <b>India, Remote</b>
            </div>
            <div>
              <span>Deal-breakers</span>
              <b>US onsite</b>
            </div>
            <div>
              <span>Level</span>
              <b>Senior, not Staff</b>
            </div>
            <div>
              <span>Skip-list</span>
              <b>companies on board</b>
            </div>
          </div>
        }
      />
    </GroveScene>
  );
}
const queueSeed = [
  { id: "northwind", title: "Northwind", meta: "Backend Engineer" },
  { id: "harborsys", title: "HarborSys", meta: "Backend Engineer (Go)" },
  { id: "infra", title: "ExampleInfra", meta: "Platform Engineer" },
  { id: "demo", title: "DemoCo", meta: "Backend Engineer" },
];
const LEASE_MS = 5 * 60 * 1000;
function QueueDemo() {
  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPlaying(false);
      setStep(12);
    }
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % 26), 1000);
    return () => window.clearInterval(id);
  }, [playing]);
  const s = step;
  const items: D.QueueLeaseItem[] = queueSeed.map((item) => ({
    ...item,
    claimedBy: null,
    remainingMs: 0,
    totalMs: LEASE_MS,
    done: false,
  }));
  const log: string[] = [];
  let workerA = "idle";
  let workerB = "idle";
  if (s >= 1) log.push("Worker A asks the queue for the next item");
  if (s >= 2) {
    items[0].claimedBy = "Worker A";
    items[0].remainingMs = LEASE_MS - (s - 2) * 14000;
    workerA = "working Northwind";
    log.push("Claim granted to Worker A · lease 05:00");
  }
  if (s >= 3) log.push("Worker B asks for the next item");
  if (s >= 4) {
    items[1].claimedBy = "Worker B";
    items[1].remainingMs = LEASE_MS - (s - 4) * 16000;
    workerB = "working HarborSys";
    log.push("Northwind is taken, so Worker B gets HarborSys");
  }
  if (s >= 9) {
    items[1].done = true;
    items[1].claimedBy = null;
    workerB = "done · HarborSys applied";
    log.push("Worker B saved proof for HarborSys");
  }
  if (s >= 11) {
    items[2].claimedBy = "Worker B";
    items[2].remainingMs = LEASE_MS - (s - 11) * 12000;
    workerB = "working ExampleInfra";
    log.push("Worker B claims ExampleInfra");
  }
  if (s >= 15) {
    items[0].done = true;
    items[0].claimedBy = null;
    workerA = "done · Northwind applied";
    log.push("Worker A saved proof for Northwind");
  }
  if (s >= 17) {
    items[3].claimedBy = "Worker A";
    items[3].remainingMs = LEASE_MS - (s - 17) * 12000;
    workerA = "working DemoCo";
    log.push("Worker A claims DemoCo");
  }
  if (s >= 21) {
    items[2].done = true;
    items[2].claimedBy = null;
    workerB = "done · ExampleInfra applied";
  }
  if (s >= 23) {
    items[3].done = true;
    items[3].claimedBy = null;
    workerA = "done · DemoCo applied";
    log.push("Every item handled once. No duplicate claims.");
  }
  return (
    <GroveScene>
      <D.PlaybackControls
        playing={playing}
        onPlayingChange={setPlaying}
        onStep={() => setStep((value) => (value + 1) % 26)}
        label="Queue lease playback"
      />
      <D.QueueLease
        label="Smart queue"
        workers={[
          {
            id: "a",
            name: "Worker A",
            status: workerA,
            active: workerA.startsWith("working"),
          },
          {
            id: "b",
            name: "Worker B",
            status: workerB,
            active: workerB.startsWith("working"),
          },
        ]}
        items={items}
        log={log.slice(-6)}
      />
    </GroveScene>
  );
}
const stageColumns: D.StageColumn[] = [
  { id: "discovered", label: "Discovered" },
  { id: "shortlisted", label: "Shortlisted" },
  { id: "applied", label: "Applied" },
  { id: "outreach", label: "Outreach" },
  { id: "interview", label: "Interview" },
];
const stageStatus = [
  "discovered",
  "shortlisted · apply_ready",
  "applied · proof saved",
  "waiting · email sent with PDF",
  "interview",
];
function StageDemo() {
  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPlaying(false);
      setStep(4);
    }
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % 6), 1700);
    return () => window.clearInterval(id);
  }, [playing]);
  const pos = Math.min(step, 4);
  const cards: D.StageCard[] = [
    {
      id: "northwind",
      title: "Northwind",
      meta: "Backend Engineer",
      stage: stageColumns[pos].id,
      status: stageStatus[pos],
      tone: "accent",
      moving: true,
    },
    {
      id: "cedar",
      title: "CedarWorks",
      meta: "Platform Engineer",
      stage: "discovered",
      status: "discovered",
    },
    {
      id: "harbor",
      title: "HarborSys",
      meta: "Backend Engineer (Go)",
      stage: "shortlisted",
      status: "apply_ready",
    },
    {
      id: "demo",
      title: "DemoCo",
      meta: "Backend Engineer, Distributed Systems",
      stage: "shortlisted",
      status: "apply_blocked",
      tone: "blocked",
      blocked: true,
      reason: "work-auth question",
    },
    {
      id: "infra",
      title: "ExampleInfra",
      meta: "Member of Technical Staff",
      stage: "outreach",
      status: "waiting",
    },
  ];
  return (
    <GroveScene>
      <D.PlaybackControls
        playing={playing}
        onPlayingChange={setPlaying}
        onStep={() => setStep((value) => (value + 1) % 5)}
        label="Stage board playback"
      />
      <D.StageBoard
        label="Application stages"
        stages={stageColumns}
        cards={cards}
        activeStage={stageColumns[pos].id}
      />
    </GroveScene>
  );
}
type Demo = [string, string, ReactNode];
const groups: Record<string, Demo[]> = {
  "Contextual editing": [
    ["CompactField", "Quiet label and field wrapper", <EditorPrimitiveDemo kind="field"/>],
    ["SelectionToolbar", "Selection formatting and block style actions", <EditorPrimitiveDemo kind="toolbar"/>],
    ["BlockActionMenu", "Compact icon palette with hover and hold names", <EditorPrimitiveDemo kind="menu"/>],
    ["EditorSaveButton", "Save status and compact mobile icon", <EditorPrimitiveDemo kind="save"/>],
    ["FontPicker", "Search caller supplied font catalog and inherit a family", <EditorPrimitiveDemo kind="font"/>],
    ["ResponsiveInspector", "Desktop dock and mobile style sheet", <EditorPrimitiveDemo kind="inspector"/>],
  ],
  Actions: [
    [
      "Button",
      "Primary, secondary, outline, ghost, link and destructive actions.",
      <>
        <div className="row">
          {(
            [
              "default",
              "secondary",
              "outline",
              "ghost",
              "link",
              "destructive",
            ] as const
          ).map((variant) => (
            <D.Button key={variant} variant={variant} onClick={notify(variant)}>
              {variant}
            </D.Button>
          ))}
        </div>
        <div className="row">
          {(["xs", "sm", "default", "lg"] as const).map((size) => (
            <D.Button key={size} size={size} onClick={notify(size)}>
              {size}
            </D.Button>
          ))}
          <D.Button disabled>Disabled</D.Button>
          <D.Button asChild><a href="#Components">Button link</a></D.Button>
        </div>
        <div className="row">
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
            <D.Button
              variant="outline"
              key={size}
              aria-label={"Add " + size}
              size={size}
              onClick={notify(size)}
            >
              <Plus />
            </D.Button>
          ))}
        </div>
      </>,
    ],
    [
      "ButtonGroup",
      "Keep related actions together.",
      <D.ButtonGroup>
        <D.Button variant="outline" onClick={notify("Draft saved")}>
          Save
        </D.Button>
        <D.Button variant="outline" onClick={notify("Draft exported")}>
          Export
        </D.Button>
      </D.ButtonGroup>,
    ],
    [
      "Toggle",
      "Press again to clear the state.",
      <D.Toggle variant="outline">
        <Star />
        Favorite
      </D.Toggle>,
    ],
    [
      "ToggleGroup",
      "Single or multiple selection. Arrow keys move between options.",
      <D.ToggleGroup
        aria-label="Density"
        type="single"
        variant="outline"
        defaultValue="compact"
      >
        <D.ToggleGroupItem value="compact">Compact</D.ToggleGroupItem>
        <D.ToggleGroupItem value="roomy">Roomy</D.ToggleGroupItem>
      </D.ToggleGroup>,
    ],
    [
      "Kbd",
      "Show a keyboard shortcut.",
      <D.KbdGroup>
        <D.Kbd>⌘</D.Kbd>
        <D.Kbd>K</D.Kbd>
      </D.KbdGroup>,
    ],
  ],
  Fields: [
    [
      "Input",
      "Native text, email, number, URL, telephone, search and file types.",
      <>
        <D.Input
          aria-label="Email"
          type="email"
          placeholder="name@example.com"
        />
        <D.Input aria-label="Fixed code" readOnly value="Read only" />
        <D.Input disabled aria-label="Disabled field" placeholder="Disabled" />
      </>,
    ],
    [
      "Textarea",
      "Multiline text with content sizing.",
      <D.Textarea aria-label="Notes" placeholder="Write a note…" />,
    ],
    [
      "PasswordInput",
      "Reveal or hide sensitive text.",
      <D.PasswordInput aria-label="Password" autoComplete="new-password" />,
    ],
    [
      "InputGroup",
      "Pair a control with a prefix or action.",
      <D.InputGroup>
        <D.InputGroupInput aria-label="Find roles" placeholder="Find roles" />
        <D.InputGroupAddon>
          <Search />
        </D.InputGroupAddon>
      </D.InputGroup>,
    ],
    [
      "InputOTP",
      "Paste or type a numeric verification code.",
      <D.InputOTP
        maxLength={4}
        pattern="^[0-9]*$"
        aria-label="Verification code"
      >
        <D.InputOTPGroup>
          {[0, 1, 2, 3].map((index) => (
            <D.InputOTPSlot index={index} key={index} />
          ))}
        </D.InputOTPGroup>
      </D.InputOTP>,
    ],
    [
      "Label",
      "Activate a field from its visible label.",
      <>
        <D.Label htmlFor="city">City</D.Label>
        <D.Input id="city" placeholder="Tokyo" />
      </>,
    ],
    [
      "Field",
      "Connect validation messages to the control.",
      <D.Field data-invalid>
        <D.FieldLabel htmlFor="web">Portfolio URL</D.FieldLabel>
        <D.Input
          id="web"
          aria-invalid
          aria-describedby="web-error"
          defaultValue="example"
        />
        <D.FieldError id="web-error">
          Include https:// in the address.
        </D.FieldError>
      </D.Field>,
    ],
    [
      "Form",
      "Submit an empty field to test React Hook Form validation.",
      <SampleForm />,
    ],
    [
      "FileDropzone",
      "Select multiple local files. Nothing is uploaded.",
      <Upload />,
    ],
  ],
  Selection: [
    [
      "Checkbox",
      "Independent choices with checked, mixed and disabled states.",
      <div className="row">
        <D.Checkbox aria-label="Alerts" defaultChecked />
        <D.Checkbox
          aria-label="Mixed selection"
          checked="indeterminate"
          disabled
        />
        <D.Checkbox aria-label="Optional alerts" />
      </div>,
    ],
    [
      "RadioGroup",
      "Choose one value. Use arrow keys to change it.",
      <D.RadioGroup defaultValue="remote" aria-label="Workplace">
        {["remote", "hybrid"].map((value) => (
          <D.Label key={value}>
            <D.RadioGroupItem value={value} />
            {value}
          </D.Label>
        ))}
      </D.RadioGroup>,
    ],
    [
      "Switch",
      "Apply a setting immediately.",
      <D.Label>
        <D.Switch defaultChecked />
        Weekly digest
      </D.Label>,
    ],
    [
      "Slider",
      "Drag or use the keyboard to adjust a value.",
      <D.Slider defaultValue={[42]} aria-label="Intensity" />,
    ],
    [
      "NativeSelect",
      "Use the platform picker.",
      <D.NativeSelect aria-label="Office">
        {cities.map((x) => (
          <D.NativeSelectOption key={x}>{x}</D.NativeSelectOption>
        ))}
      </D.NativeSelect>,
    ],
    [
      "Select",
      "Choose one option from a styled list.",
      <D.Select defaultValue="Berlin">
        <D.SelectTrigger aria-label="Preferred city">
          <D.SelectValue />
        </D.SelectTrigger>
        <D.SelectContent>
          {cities.map((x) => (
            <D.SelectItem value={x} key={x}>
              {x}
            </D.SelectItem>
          ))}
        </D.SelectContent>
      </D.Select>,
    ],
    [
      "Combobox",
      "Type to filter, then press Enter.",
      <D.Combobox items={cities}>
        <D.ComboboxInput aria-label="Filter cities" placeholder="Type a city" />
        <D.ComboboxContent>
          <D.ComboboxEmpty>No cities found</D.ComboboxEmpty>
          <D.ComboboxList>
            {(x: string) => (
              <D.ComboboxItem value={x} key={x}>
                {x}
              </D.ComboboxItem>
            )}
          </D.ComboboxList>
        </D.ComboboxContent>
      </D.Combobox>,
    ],
    [
      "MultiSelect",
      "Check several options without closing the list.",
      <Multiple />,
    ],
    ["DatePicker", "Choose a date in a popover.", <Meeting />],
    ["Calendar", "Browse months and select a day.", <Dates />],
  ],
  Overlays: [
    [
      "Sheet",
      "Inspect details from any edge.",
      <D.Sheet>
        <D.SheetTrigger asChild>
          <D.Button variant="outline">
            View details <ArrowUpRight />
          </D.Button>
        </D.SheetTrigger>
        <D.SheetContent>
          <D.SheetTitle>Detail sheet</D.SheetTitle>
          <D.SheetDescription>Press Escape to return.</D.SheetDescription>
        </D.SheetContent>
      </D.Sheet>,
    ],
    [
      "Dialog",
      "Keep attention on one task.",
      <D.Dialog>
        <D.DialogTrigger asChild>
          <D.Button>Open dialog</D.Button>
        </D.DialogTrigger>
        <D.DialogContent>
          <D.DialogTitle>Preview</D.DialogTitle>
          <D.DialogDescription>
            Review the draft before sharing.
          </D.DialogDescription>
        </D.DialogContent>
      </D.Dialog>,
    ],
    [
      "AlertDialog",
      "Confirm a destructive action.",
      <D.AlertDialog>
        <D.AlertDialogTrigger asChild>
          <D.Button variant="outline">Discard draft</D.Button>
        </D.AlertDialogTrigger>
        <D.AlertDialogContent>
          <D.AlertDialogTitle>Discard this draft?</D.AlertDialogTitle>
          <D.AlertDialogDescription>
            Unsaved changes will be lost.
          </D.AlertDialogDescription>
          <D.AlertDialogFooter>
            <D.AlertDialogCancel>Cancel</D.AlertDialogCancel>
            <D.AlertDialogAction onClick={notify("Draft discarded")}>
              Discard
            </D.AlertDialogAction>
          </D.AlertDialogFooter>
        </D.AlertDialogContent>
      </D.AlertDialog>,
    ],
    [
      "Drawer",
      "Drag to dismiss on touch devices.",
      <D.Drawer>
        <D.DrawerTrigger asChild>
          <D.Button variant="outline">Open drawer</D.Button>
        </D.DrawerTrigger>
        <D.DrawerContent>
          <D.DrawerHeader>
            <D.DrawerTitle>Filters</D.DrawerTitle>
            <D.DrawerDescription>
              Choose how to narrow the list.
            </D.DrawerDescription>
          </D.DrawerHeader>
          <D.DrawerClose>Close</D.DrawerClose>
        </D.DrawerContent>
      </D.Drawer>,
    ],
    [
      "Popover",
      "Reveal contextual controls.",
      <D.Popover>
        <D.PopoverTrigger asChild>
          <D.Button variant="outline">Preferences</D.Button>
        </D.PopoverTrigger>
        <D.PopoverContent>
          <D.Label>
            <D.Switch />
            Compact mode
          </D.Label>
        </D.PopoverContent>
      </D.Popover>,
    ],
    [
      "Tooltip",
      "Hover or focus for a hint.",
      <D.TooltipProvider>
        <D.Tooltip>
          <D.TooltipTrigger asChild>
            <D.Button variant="outline">Shortcut</D.Button>
          </D.TooltipTrigger>
          <D.TooltipContent>Press ⌘ K</D.TooltipContent>
        </D.Tooltip>
      </D.TooltipProvider>,
    ],
    [
      "HoverCard",
      "Preview a link on hover.",
      <D.HoverCard>
        <D.HoverCardTrigger href="#Foundations">Destiny</D.HoverCardTrigger>
        <D.HoverCardContent>Explore color and type.</D.HoverCardContent>
      </D.HoverCard>,
    ],
    [
      "DropdownMenu",
      "Choose an action.",
      <D.DropdownMenu>
        <D.DropdownMenuTrigger asChild>
          <D.Button variant="outline">Actions menu</D.Button>
        </D.DropdownMenuTrigger>
        <D.DropdownMenuContent>
          <D.DropdownMenuItem onSelect={notify("Archived")}>
            Archive
          </D.DropdownMenuItem>
        </D.DropdownMenuContent>
      </D.DropdownMenu>,
    ],
    [
      "ContextMenu",
      "Right-click or long-press the target.",
      <D.ContextMenu>
        <D.ContextMenuTrigger className="target">
          Open context menu
        </D.ContextMenuTrigger>
        <D.ContextMenuContent>
          <D.ContextMenuItem onSelect={notify("Duplicated")}>
            Duplicate
          </D.ContextMenuItem>
        </D.ContextMenuContent>
      </D.ContextMenu>,
    ],
    [
      "Command",
      "Search actions and select with Enter.",
      <D.Dialog>
        <D.DialogTrigger asChild>
          <D.Button variant="outline">Search commands</D.Button>
        </D.DialogTrigger>
        <D.DialogContent>
          <D.DialogTitle>Commands</D.DialogTitle>
          <D.DialogDescription>Find a draft action.</D.DialogDescription>
          <D.Command label="Commands">
            <D.CommandInput placeholder="Search actions" />
            <D.CommandList>
              <D.CommandEmpty>No actions</D.CommandEmpty>
              {["New draft", "Open history"].map((x) => (
                <D.CommandItem key={x} onSelect={notify(x)}>
                  {x}
                </D.CommandItem>
              ))}
            </D.CommandList>
          </D.Command>
        </D.DialogContent>
      </D.Dialog>,
    ],
  ],
  Navigation: [
    [
      "Tabs",
      "Switch peer views with arrow keys.",
      <D.Tabs defaultValue="summary">
        <D.TabsList aria-label="Record">
          <D.TabsTrigger value="summary">Summary</D.TabsTrigger>
          <D.TabsTrigger value="history">History</D.TabsTrigger>
        </D.TabsList>
        <D.TabsContent value="summary">Draft</D.TabsContent>
        <D.TabsContent value="history">Version 1 saved</D.TabsContent>
      </D.Tabs>,
    ],
    [
      "Breadcrumb",
      "Link to parent pages.",
      <D.Breadcrumb>
        <D.BreadcrumbList>
          <D.BreadcrumbItem>
            <D.BreadcrumbLink href="#Foundations">Destiny</D.BreadcrumbLink>
          </D.BreadcrumbItem>
          <D.BreadcrumbSeparator />
          <D.BreadcrumbItem>
            <D.BreadcrumbPage>Library</D.BreadcrumbPage>
          </D.BreadcrumbItem>
        </D.BreadcrumbList>
      </D.Breadcrumb>,
    ],
    ["Pagination", "Select a numbered page.", <Pages />],
    [
      "NavigationMenu",
      "Link to product areas.",
      <D.NavigationMenu aria-label="Examples">
        <D.NavigationMenuList>
          <D.NavigationMenuItem>
            <D.NavigationMenuLink href="#JobOS">Board</D.NavigationMenuLink>
          </D.NavigationMenuItem>
          <D.NavigationMenuItem>
            <D.NavigationMenuLink href="#Resume%20AI">
              Editor
            </D.NavigationMenuLink>
          </D.NavigationMenuItem>
        </D.NavigationMenuList>
      </D.NavigationMenu>,
    ],
    [
      "Menubar",
      "Group application commands.",
      <D.Menubar>
        <D.MenubarMenu>
          <D.MenubarTrigger>File</D.MenubarTrigger>
          <D.MenubarContent>
            <D.MenubarItem onSelect={notify("Saved")}>Save</D.MenubarItem>
          </D.MenubarContent>
        </D.MenubarMenu>
      </D.Menubar>,
    ],
    [
      "Sidebar",
      "Static sidebar sample. Also supports offcanvas and icon modes.",
      <D.SidebarProvider>
        <D.Sidebar collapsible="none">
          <D.SidebarMenu>
            {["Inbox", "Saved"].map((x) => (
              <D.SidebarMenuItem key={x}>
                <D.SidebarMenuButton onClick={notify(x)}>
                  {x}
                </D.SidebarMenuButton>
              </D.SidebarMenuItem>
            ))}
          </D.SidebarMenu>
        </D.Sidebar>
      </D.SidebarProvider>,
    ],
    [
      "Accordion",
      "Expand one answer at a time.",
      <D.Accordion type="single" collapsible>
        <D.AccordionItem value="a">
          <D.AccordionTrigger>Where is my draft?</D.AccordionTrigger>
          <D.AccordionContent>In this browser session.</D.AccordionContent>
        </D.AccordionItem>
      </D.Accordion>,
    ],
    [
      "Collapsible",
      "Show optional details.",
      <D.Collapsible>
        <D.CollapsibleTrigger asChild>
          <D.Button variant="outline">Toggle details</D.Button>
        </D.CollapsibleTrigger>
        <D.CollapsibleContent>Created yesterday</D.CollapsibleContent>
      </D.Collapsible>,
    ],
  ],
  Feedback: [
    ["CodeBlock", "Selectable code with an accessible copy action.", <CodeBlockDemo />],
    [
      "Badge",
      "Compact labels for persistent state.",
      <div className="row">
        {(
          [
            "default",
            "outline",
            "secondary",
            "ghost",
            "link",
            "destructive",
          ] as const
        ).map((v) => (
          <D.Badge variant={v} key={v}>
            {v}
          </D.Badge>
        ))}
      </div>,
    ],
    [
      "Alert",
      "Use warning for actionable issues and destructive for errors.",
      <div className="grid gap-3">
        <D.Alert>
          <D.AlertTitle>Review complete</D.AlertTitle>
          <D.AlertDescription>Two suggestions available.</D.AlertDescription>
        </D.Alert>
        <D.Alert variant="warning">
          <D.AlertTitle>Link needs confirmation</D.AlertTitle>
          <D.AlertDescription>Verify the destination URL before importing.</D.AlertDescription>
        </D.Alert>
        <D.Alert variant="destructive">
          <D.AlertTitle>Could not read file</D.AlertTitle>
          <D.AlertDescription>Choose a PDF, TeX, ZIP, or evidence JSON file.</D.AlertDescription>
        </D.Alert>
      </div>,
    ],
    [
      "Toaster",
      "Transient confirmation via Sonner.",
      <D.Button onClick={() => D.toast.success("Changes saved")}>
        Show toast
      </D.Button>,
    ],
    ["Spinner", "Indeterminate activity.", <D.Spinner aria-label="Checking" />],
    [
      "Skeleton",
      "Preserve layout while loading.",
      <D.Skeleton style={{ height: 40 }} />,
    ],
    [
      "Progress",
      "Determinate completion.",
      <D.Progress aria-label="Completion" value={65} />,
    ],
    [
      "Empty",
      "Explain why there are no results.",
      <D.Empty>
        <D.EmptyTitle>No saved roles</D.EmptyTitle>
        <D.EmptyDescription>Star a role to save it.</D.EmptyDescription>
      </D.Empty>,
    ],
  ],
  Data: [
    [
      "MetricReadout",
      "Show independent values with optional breakdowns. Illustrative data.",
      <MetricExamples />,
    ],
    [
      "UsageDial",
      "Show an allowance. Open Profile for a sample credit reset countdown.",
      <div className="row">
        <UsageExample />
        {[0, 5].map(value => (
          <div className="row" key={value}>
            <D.UsageDial label="Credits left" value={value} max={5} />
            {value}/5 credits left
          </div>
        ))}
      </div>,
    ],
    [
      "Table",
      "Semantic rows and headers.",
      <D.Table aria-label="Teams">
        <D.TableHeader>
          <D.TableRow>
            <D.TableHead>Team</D.TableHead>
            <D.TableHead>Roles</D.TableHead>
          </D.TableRow>
        </D.TableHeader>
        <D.TableBody>
          {roles.map((r) => (
            <D.TableRow key={r.name}>
              <D.TableCell>{r.name}</D.TableCell>
              <D.TableCell>{r.value}</D.TableCell>
            </D.TableRow>
          ))}
        </D.TableBody>
      </D.Table>,
    ],
    [
      "DataTable",
      "Sort by clicking a column header.",
      <D.DataTable
        label="Team positions"
        rows={roles}
        rowKey={(r) => r.name}
        columns={[
          {
            label: "Team",
            render: (r) => r.name,
            compare: (a, b) => a.name.localeCompare(b.name),
          },
          {
            label: "Roles",
            render: (r) => r.value,
            compare: (a, b) => a.value - b.value,
          },
        ]}
      />,
    ],
    [
      "BarChart",
      "Compare magnitudes alongside their numbers.",
      <D.BarChart label="Open roles" values={roles} />,
    ],
    ["RecordList", "Select one row for detail.", <Directory />],
    [
      "Card",
      "Group related information.",
      <D.Card>
        <D.CardHeader>
          <D.CardTitle>Design engineer</D.CardTitle>
          <D.CardDescription>London · Hybrid</D.CardDescription>
        </D.CardHeader>
      </D.Card>,
    ],
    [
      "Item",
      "Compact content row.",
      <D.Item variant="outline">
        <D.ItemContent>
          <D.ItemTitle>Profile</D.ItemTitle>
          <D.ItemDescription>Updated today</D.ItemDescription>
        </D.ItemContent>
      </D.Item>,
    ],
    [
      "Avatar",
      "Image with fallback initials.",
      <D.Avatar>
        <D.AvatarFallback>MS</D.AvatarFallback>
      </D.Avatar>,
    ],
    [
      "Attachment",
      "File metadata and actions.",
      <D.Attachment>
        <D.AttachmentMedia>
          <Paperclip />
        </D.AttachmentMedia>
        <D.AttachmentContent>
          <D.AttachmentTitle>Resume.pdf</D.AttachmentTitle>
          <D.AttachmentDescription>124 KB</D.AttachmentDescription>
        </D.AttachmentContent>
      </D.Attachment>,
    ],
    [
      "Message",
      "Group a sender and response.",
      <D.Message>
        <D.MessageContent>
          <D.MessageHeader>Mira</D.MessageHeader>Can we meet tomorrow?
        </D.MessageContent>
      </D.Message>,
    ],
    [
      "Bubble",
      "Short conversational messages.",
      <D.Bubble>
        <D.BubbleContent>See you at ten.</D.BubbleContent>
      </D.Bubble>,
    ],
    [
      "Marker",
      "Separate a timeline by date.",
      <D.Marker variant="separator">
        <D.MarkerContent>Today</D.MarkerContent>
      </D.Marker>,
    ],
  ],
  Layout: [
    ["Separator", "Divide related groups.", <D.Separator />],
    [
      "AspectRatio",
      "Reserve a fixed media ratio.",
      <D.AspectRatio ratio={3}>
        <div className="target">3 × 1</div>
      </D.AspectRatio>,
    ],
    [
      "ScrollArea",
      "Scroll a bounded region.",
      <D.ScrollArea style={{ height: 88 }}>
        {cities.map((x) => (
          <div style={{ padding: 8 }} key={x}>
            {x}
          </div>
        ))}
      </D.ScrollArea>,
    ],
    [
      "Resizable",
      "Drag the handle to resize panes.",
      <D.ResizablePanelGroup orientation="horizontal" style={{ height: 100 }}>
        <D.ResizablePanel>
          <div className="target">Editor</div>
        </D.ResizablePanel>
        <D.ResizableHandle withHandle />
        <D.ResizablePanel>
          <div className="target">Preview</div>
        </D.ResizablePanel>
      </D.ResizablePanelGroup>,
    ],
    [
      "EditorialShowcase",
      "Editorial cards in a Destiny carousel with header, progress and floating arrows.",
      <D.EditorialShowcase
        eyebrow="Products"
        title="Explore products"
        subtitle="Previews of the products I build and ship."
        actionHref="#Portfolio"
        actionLabel="All products →"
        label="Product showcase"
        items={showcaseItems}
      />,
    ],
    [
      "Motion",
      "Shared hover, press, thumbnail zoom and arrow tokens.",
      <MotionDemo />,
    ],
    [
      "Icons",
      "Product and brand marks for chips, badges and stack pills.",
      <IconGallery />,
    ],
    [
      "Carousel",
      "Swipe or use the controls.",
      <div style={{ marginInline: 50 }}>
        <D.Carousel aria-label="Portfolio">
          <D.CarouselContent>
            {cities.map((x) => (
              <D.CarouselItem key={x}>
                <div className="target">{x}</div>
              </D.CarouselItem>
            ))}
          </D.CarouselContent>
          <D.CarouselPrevious />
          <D.CarouselNext />
        </D.Carousel>
      </div>,
    ],
    [
      "DirectionProvider",
      "Right-to-left control order.",
      <D.DirectionProvider dir="rtl">
        <D.RadioGroup
          defaultValue="a"
          aria-label="Direction demo"
          orientation="horizontal"
        >
          <D.RadioGroupItem value="a" aria-label="First" />
          <D.RadioGroupItem value="b" aria-label="Second" />
        </D.RadioGroup>
      </D.DirectionProvider>,
    ],
  ],
  "Product motion": [
    [
      "StatusPill",
      "Semantic status with a live pulse, always paired with words.",
      <StatusPillDemo />,
    ],
    [
      "Reveal",
      "Scroll-in entrance that stays still under reduced motion.",
      <RevealDemo />,
    ],
    [
      "AnimatedCounter",
      "Count up to a metric when the number enters view.",
      <CounterDemo />,
    ],
    [
      "Bento",
      "Responsive feature grid with counters and hover rise.",
      <BentoDemo />,
    ],
    [
      "LoopStrip",
      "Numbered product loop with an active step and filling connectors.",
      <LoopDemo />,
    ],
    ["DocumentScene", "Connect a numbered workflow to illustrative document states.", <DocumentSceneDemo />],
    ["BranchScene", "Show a source and its independent variations.", <BranchSceneDemo />],
    [
      "FlowPipeline",
      "MCP clients wired into a hub and worker lanes. Grove light and dark.",
      <PipelineDemo />,
    ],
    [
      "SieveStack",
      "Listings pass named gates. Drops keep a reason; fits light up.",
      <SieveDemo />,
    ],
    [
      "QueueLease",
      "Workers claim a time-boxed lease. The next worker takes the next open item.",
      <QueueDemo />,
    ],
    [
      "StageBoard",
      "A job moves across stages while a blocked card keeps its reason.",
      <StageDemo />,
    ],
  ],
};
export function Components() {
  const [query, Q] = useState(""),
    [group, G] = useState("All");
  const entries = Object.entries(groups).flatMap(([category, demos]) =>
    demos.map(([name, detail, node]) => ({ name, detail, node, category })),
  );
  const shown = entries.filter(
    (x) =>
      (group === "All" || group === x.category) &&
      [x.name, x.category, x.detail]
        .join(" ")
        .toLowerCase()
        .replace(/[ -]/g, "")
        .includes(query.toLowerCase().replace(/[ -]/g, "")),
  );
  return (
    <div className="catalog">
      <D.Toaster />
      <div className="tools">
        <D.Input
          aria-label="Search components"
          placeholder="Search components…"
          type="search"
          value={query}
          onChange={(e) => Q(e.target.value)}
        />
        <output>
          {shown.length} of {entries.length} components
        </output>
      </div>
      <div className="row filters">
        {["All", ...Object.keys(groups)].map((x) => (
          <D.Button
            key={x}
            size="sm"
            aria-pressed={group === x}
            variant={group === x ? "default" : "ghost"}
            onClick={() => G(x)}
          >
            {x}
          </D.Button>
        ))}
      </div>
      {shown.length === 0 && (
        <D.Button
          variant="outline"
          onClick={() => {
            Q("");
            G("All");
          }}
        >
          Clear filters
        </D.Button>
      )}
      <div className="specimens">
        {shown.map(({ name, detail, node, category }) => (
          <div className="specimen" key={name} data-demo={name}>
            <small>{category}</small>
            <h2>{name}</h2>
            <p>{detail}</p>
            <div className="demo">{node}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
