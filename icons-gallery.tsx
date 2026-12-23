import { useMemo, useState } from "react";
import {
  BrandIcon,
  Button,
  Input,
  ProductIcon,
  Toaster,
  brandIconNames,
  productIconNames,
  toast,
  type BrandIconName,
  type ProductIconName,
} from "./ui";

const sizes = [16, 20, 24, 32, 48] as const;
const categories = [
  "All",
  "Products",
  "Social & Publishing",
  "AI & Models",
  "Infra & Stack",
] as const;
type Category = (typeof categories)[number];
type IconCategory = Exclude<Category, "All">;
type Tone = "currentColor" | "primary" | "muted-foreground";

type GalleryIcon = {
  key: string;
  component: string;
  category: IconCategory;
  kind: "product" | "brand";
  name: ProductIconName | BrandIconName;
};

const productComponents: Record<ProductIconName, string> = {
  "ikr-one": "IkrOneIcon",
  jobos: "JobOSIcon",
  "resume-ai": "ResumeAIIcon",
  prosume: "ProsumeIcon",
  "hire-a-cat": "HireACatIcon",
};

const brandComponents: Record<BrandIconName, string> = {
  github: "GitHubIcon",
  linkedin: "LinkedInIcon",
  x: "XIcon",
  instagram: "InstagramIcon",
  medium: "MediumIcon",
  hashnode: "HashnodeIcon",
  devto: "DevToIcon",
  substack: "SubstackIcon",
  cursor: "CursorIcon",
  google: "GoogleIcon",
  gemini: "GeminiIcon",
  openai: "OpenAIIcon",
  codex: "CodexIcon",
  anthropic: "AnthropicIcon",
  claude: "ClaudeIcon",
  cloudflare: "CloudflareIcon",
  oracle: "OracleIcon",
  levelrail: "LevelrailIcon",
  docker: "DockerIcon",
  postgres: "PostgresIcon",
  neon: "NeonIcon",
  linear: "LinearIcon",
  vercel: "VercelIcon",
  nextjs: "NextJsIcon",
  astro: "AstroIcon",
  typescript: "TypeScriptIcon",
  react: "ReactIcon",
};

const social = new Set<BrandIconName>([
  "github",
  "linkedin",
  "x",
  "instagram",
  "medium",
  "hashnode",
  "devto",
  "substack",
]);
const models = new Set<BrandIconName>([
  "cursor",
  "google",
  "gemini",
  "openai",
  "codex",
  "anthropic",
  "claude",
]);

function brandCategory(name: BrandIconName): IconCategory {
  if (social.has(name)) return "Social & Publishing";
  if (models.has(name)) return "AI & Models";
  return "Infra & Stack";
}

const icons: GalleryIcon[] = [
  ...productIconNames.map((name) => ({
    key: name,
    component: productComponents[name],
    category: "Products" as const,
    kind: "product" as const,
    name,
  })),
  ...brandIconNames.map((name) => ({
    key: name,
    component: brandComponents[name],
    category: brandCategory(name),
    kind: "brand" as const,
    name,
  })),
];

function Glyph({
  icon,
  size,
  className,
}: {
  icon: GalleryIcon;
  size: number;
  className?: string;
}) {
  if (icon.kind === "product") {
    return (
      <ProductIcon
        name={icon.name as ProductIconName}
        size={size}
        className={className}
      />
    );
  }
  return (
    <BrandIcon
      name={icon.name as BrandIconName}
      size={size}
      className={className}
    />
  );
}

function snippet(icon: GalleryIcon, size: number) {
  return `<${icon.component} size={${size}} />`;
}

function helperSnippet(icon: GalleryIcon, size: number) {
  return icon.kind === "product"
    ? `<ProductIcon name="${icon.name}" size={${size}} />`
    : `<BrandIcon name="${icon.name}" size={${size}} />`;
}

async function copySnippet(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copied " + text);
  } catch {
    toast("Copy manually — " + text);
  }
}

export function IconsGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [size, setSize] = useState<(typeof sizes)[number]>(24);
  const shown = useMemo(() => {
    const needle = query.toLowerCase().replace(/[ -]/g, "");
    return icons.filter((icon) => {
      if (category !== "All" && icon.category !== category) return false;
      if (!needle) return true;
      return [icon.key, icon.component, icon.category]
        .join(" ")
        .toLowerCase()
        .replace(/[ -]/g, "")
        .includes(needle);
    });
  }, [category, query]);
  const preview = icons.find((icon) => icon.key === "cursor") ?? icons[0];

  return (
    <div className="icons-page">
      <Toaster />
      <section>
        <h2>
          <small>01 /</small>
          Browse
        </h2>
        <div className="icons-toolbar">
          <Input
            aria-label="Search icons"
            placeholder="Search icons…"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <output>
            {shown.length} of {icons.length} icons
          </output>
        </div>
        <div className="row icons-filters">
          {categories.map((item) => (
            <Button
              key={item}
              size="sm"
              aria-pressed={category === item}
              variant={category === item ? "default" : "ghost"}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="row icons-sizes" role="group" aria-label="Icon size">
          {sizes.map((value) => (
            <Button
              key={value}
              size="sm"
              aria-pressed={size === value}
              variant={size === value ? "default" : "outline"}
              onClick={() => setSize(value)}
            >
              {value}px
            </Button>
          ))}
        </div>
        {shown.length === 0 ? (
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </Button>
        ) : (
          <div className="icons-grid">
            {shown.map((icon) => {
              const code = snippet(icon, size);
              return (
                <Button
                  key={icon.key}
                  variant="outline"
                  className="icon-tile"
                  aria-label={"Copy " + code}
                  onClick={() => copySnippet(code)}
                >
                  <Glyph icon={icon} size={size} />
                  <strong>{icon.component}</strong>
                  <code>{'name="' + icon.key + '"'}</code>
                  <small>{icon.category}</small>
                </Button>
              );
            })}
          </div>
        )}
      </section>
      <section>
        <h2>
          <small>02 /</small>
          Size & color
        </h2>
        <p>
          Preview the selected size across default currentColor, primary, and
          muted-foreground. Helper lookups stay available as{" "}
          <code>{helperSnippet(preview, size)}</code>.
        </p>
        <div className="icon-scale">
          {(["currentColor", "primary", "muted-foreground"] as const).map(
            (tone: Tone) => (
              <div className="icon-scale-row" key={tone} data-tone={tone}>
                <span>{tone}</span>
                {sizes.map((value) => (
                  <Glyph key={value} icon={preview} size={value} />
                ))}
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
