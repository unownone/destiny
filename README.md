# Destiny

A shared React library and local reference for Resume AI and JobOS. Start with [the design decisions](DESIGN.md), then try the examples. See [adoption](MIGRATION.md) and [verification](VERIFICATION.md).

## Component catalog

Browse the [89 examples and complete export list](COMPONENTS.md) or open **Components** in the gallery. Search by name, group or usage. Try “multi select”, “date” and “keyboard”. Open **Icons** to search product and brand marks, switch sizes, and copy JSX. The gallery covers representative states. See the linked modules for every typed prop. Regenerate the inventory with `node inventory.mjs` when changing the examples or public exports.

Text inputs and textareas use a single two-pixel stroke within the field bounds on focus. An invalid control keeps its error color. Forced-color mode uses the system highlight. Pair errors with visible text linked via aria-describedby.

For a partial migration, mount overlays in the themed subtree. Pass the wrapper DOM element to `DestinyPortalProvider` as its `value` once mounted. SheetContent also accepts an explicit container. When body carries the destiny class, the default portal destination already inherits the theme.

```tsx
import { useState } from "react"
import { DestinyPortalProvider, MultiSelect } from "@unownone/destiny"

export function Locations() {
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const [cities, setCities] = useState<string[]>([])
  return <div className="destiny" ref={setRoot}>
    {root && <DestinyPortalProvider value={root}>
      <MultiSelect label="Offices" options={["Berlin", "Tokyo"]}
        value={cities} onChange={setCities} />
    </DestinyPortalProvider>}
  </div>
}
```

Use FileDropzone for local file selection. Consumers own validation and upload. DataTable uses a stable row key and optional per-column comparators for client sorting. Use BarChart for simple magnitudes. Mount one Toaster inside the themed wrapper for toast notifications.

## Run locally

Use Node 24 and npm 11. From a clone, run `npm ci` and `npm run dev`. Open the URL Vite prints. Use Foundations to copy colors, Components to try keyboard controls, Resume AI to edit a session-only draft and JobOS to search and select sample records. Examples use fictional data without product APIs.

Edit components in `ui/` and semantic colors in `schemes.css`. Restart dev after changing utility classes or tokens to regenerate CSS. Gallery-only rules belong in `gallery.css`. Run `npm run build` for the ESM library, declarations and static gallery, then `npm test` and `npm run consumer`.

## Install from GitHub Packages

Commit this line in the consuming project's .npmrc (workspace root for pnpm).

```ini
@unownone:registry=https://npm.pkg.github.com
```

For local development, use a GitHub classic personal access token with read:packages from an account with package access. Enter the token at the password prompt. Keep credentials out of Git.

```sh
npm login --scope=@unownone --auth-type=legacy --registry=https://npm.pkg.github.com
npm install --save-exact @unownone/destiny
# For pnpm projects use pnpm add -E @unownone/destiny instead
```

For GitHub Actions, grant each consuming repo Read under the package's Settings → Manage Actions access. Include unownone/jevsume and unownone/jobos when enabling their builds. Use the following in the install job. Adapt the working directory and lockfile command to the host project.

```yaml
permissions:
  contents: read
  packages: read
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 24
      registry-url: https://npm.pkg.github.com
      scope: '@unownone'
  - run: npm ci
    env:
      NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

For external builders use a read-only token stored as a build secret with registry-scoped npm authentication. Never bundle it into client code or Docker layers.

```tsx
import '@unownone/destiny/style.css'
import { Button, Input } from '@unownone/destiny'

export function Search() {
  return <div className="destiny">
    <form role="search">
      <label>Company<Input name="company" type="search" /></label>
      <Button type="submit">Find roles</Button>
    </form>
  </div>
}
```

Add `dark` on the same element as `destiny` for dark mode. Use a modern browser supporting CSS @scope. Scope includes Tailwind preflight, so wrap only migrated content. If the wrapper is below body, pass its DOM element as `container` to SheetContent so the portal inherits the theme. Host selectors can still reach into the wrapper. Check computed styles during pilots. Only utilities used by the library ship with it.

## Component contracts

| Export | Use |
| --- | --- |
| Button | Default for commitment, outline or secondary for alternatives, ghost for quiet controls, destructive for irreversible actions, link for inline navigation with asChild. Use type="button" for non-submit actions. Name icon buttons. |
| Input, Textarea | Always label. Connect help or errors with aria-describedby. Set aria-invalid on validation failure. Disable only when unavailable. |
| Tabs, TabsList, TabsTrigger, TabsContent | Match trigger and panel values. Name the list. Default for grouped views, line for section navigation. Arrow keys move between views. |
| Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription | Use a named modal for details. Right is default. Keep the close affordance and restore focus on dismissal. |
| Alert, AlertTitle, AlertDescription | Reserve role alert for important messages. Use destructive for errors. Use role status for routine saves. |
| Badge, RecordList | Use outline badges for metadata and text for status. Supply stable ids, selected id, label and onSelect. Keep status content noninteractive inside the row button. |
| EditorialShowcase, EditorialCard | Editorial header, progress, prev/next and borderless media cards. CSS classes also style static markup. |
| ProductIcon, BrandIcon | Theme-aware SVG marks for products, social platforms and stack chips. Decorative by default. |

Hover indicates availability, visible outlines identify keyboard focus, pressed rows retain a fill, and disabled controls are dimmed. See gallery.tsx for working compositions.

## Releases

Keep shadcn source here. Review upstream diffs in Destiny, never regenerate components independently in consumers. Patch fixes, minor additive tokens and variants, major removals or incompatible default changes. Run the checks, then use `npm version patch` (or minor or major) on clean main and `git push --atomic origin main vX.Y.Z` with the generated tag. The publish workflow checks the version, builds, publishes to GitHub Packages and compares the downloaded archive. Use a new version for every release. Pin versions in consumers, commit lockfiles and revert both dependency and lockfile to roll back. Local tarballs via npm pack remain useful for pre-release testing.

## TypeScript

Components and gallery use strict TypeScript. The package includes declarations for the component entry point and CSS side-effect import. Use TypeScript's Bundler or NodeNext resolution with matching React types. To reuse prop types in your own wrappers, derive them from the component.

```tsx
import type { ComponentProps } from "react"
import { Button } from "@unownone/destiny"

type ActionProps = ComponentProps<typeof Button>
const action = { variant: "outline", size: "sm" } satisfies ActionProps
```

Run `npm run consumer` to compile the standalone TSX fixture against packed releases with React 18 and 19. The fixture checks event and callback inference and rejects invalid variants and numeric record ids.

## Cloudflare preview URLs

Workers Builds is connected to the `destiny` Worker. Keep non-production branch builds enabled with `npm run build` as the build command and `npx wrangler preview` as the non-production deploy command. Cloudflare reports the preview in its GitHub check. Append `#Components` to open the catalog. Preview URLs may be publicly accessible unless protected by Cloudflare Access.

For a manual preview, authenticate Wrangler with the Destiny account and run `npm run preview:upload`. For a local check, use `npm run preview:local`. Both build the static gallery in `site/`. The npm library remains in `dist/`. Branch previews do not promote a build to production or publish the package.

## Adaptive themes

Set `data-scheme="grove"`, `"orchid"` or `"paper"` on the same element as `.destiny`. Toggle `.dark` independently. Paper is the fallback. Import `SchemePicker` and pass a controlled `value` and `onChange`. Consumers own persistence. The gallery previews every page with the same selector.

Edit `schemes.css` for palettes, display faces, corner radii and elevation. The React bundle includes these through tokens.css. The portfolio vendors schemes.css directly, with data-scheme and dark on the document root. Update its copy when releasing changes.

Use the controlled `AppearancePanel` in settings. Pass `value`, `defaults`, the resolved `dark` boolean and `onChange`. The host applies density to workspace spacing and resolves system mode with matchMedia.

## Signal · 1.3

Space Grotesk Variable is the UI family across all schemes. The library bundles the font files and OFL license. Keep the files directory next to style.css. Signal uses 2px corners, joined tabs and a 3px offset shadow on standard and large actions. Keep authored document typography separate from the UI.

## UI audit

Run `npm run audit:destiny` before building. Consumers run the packaged audit with their UI source roots, including HTML templates and the stylesheet entry. TypeScript is required at build time. The check flags raw buttons, inputs, textareas, selects, labels, dialogs, progress indicators and tables in JSX, static HTML strings and direct element creation, plus direct imports from alternative primitive packages. Native links, and disclosure semantics remain available. The kit implements primitives in ui/ and audits the gallery as a consumer. Browser tests cover rendered controls, focus and menu placement.

## Contextual editor controls

Open **Resume AI** in the gallery for a synthetic text-editing example, or search
the **Contextual editing** catalog group. The editor primitives are data-neutral:

- `CompactField` wraps an existing Destiny Input, Textarea or NativeSelect with
  a visible label and optional contextual hint. It does not change default
  field styling elsewhere in an app. Use a stable ID; pass validation and
  disabled/read-only props to the actual field.
- `SelectionToolbar` takes an array of `EditorAction` descriptors with explicit
  disabled and pressed states. Direct pointer actions preserve input selection;
  keep the logical selection (document ID, block ID and offsets) in the
  consuming editor so menu/keyboard actions cannot target a stale block.
  Actions marked `compact` move into the overflow menu below 768px.
- `BlockActionMenu` shows infrequent commands in a compact icon palette. Names
  appear on hover, keyboard focus or a 500 ms touch hold; a hold does not execute.
  Disabled/destructive states remain explicit. The caller owns authorization, undo,
  confirmation and persistence.
- `EditorSaveButton` is controlled by dirty/saving/saved status, with an icon-only
  presentation on mobile and an accessible name in every state.
- `ResponsiveInspector` is an in-flow desktop dock or a focus-trapped mobile
  sheet. Its children use parent-controlled state so resizing between layouts
  does not lose values. Supply a return-focus ref. The caller controls placement
  next to the preview and should scale rather than repaginate the preview.
- `FontPicker` accepts a caller-provided font catalog and a controlled family
  value; `undefined` means inherit. Search covers the entire supplied catalog
  and renders results incrementally. Destiny does not fetch or license fonts.

The gallery demonstrates the controls with local fictional data, not a document
rendering or persistence API. Resume AI remains responsible for its structured
rich-text runs, typography inheritance, renderer fidelity, lock semantics and
exact saved revisions. No editor mutation or external call happens inside the
shared library.

## Copyable code blocks

Use `CodeBlock` for selectable commands or code. Pass `code`, a concise `label`, and an optional accessible `copyLabel`. In browser entry points, call `initCodeBlocks()` after rendering to enable copying. Without JavaScript the text remains selectable and the copy control is hidden; failures are announced with manual-copy guidance.

## Document stories

`DocumentScene` connects consumer-provided scene content to `LoopStrip` steps. It supports controlled `value` and `onValueChange` or an uncontrolled `defaultValue`, renders a readable initial state on the server, and does not edit or upload documents. Use fictional content and an explicit caption for illustrative scenes. `BranchScene` presents one source and an ordered list of related outputs; labels and content belong to the consumer. Both collapse to one column on narrow screens and have no autoplay.

## Review dialogs and alerts

- `SplitReviewDialog` renders a two-pane review modal with independent pane scrolling, a non-overlapping flex header, an optional pinned `banner` slot directly above `footer`, and non-remounting mobile pane switching (`controls` / `preview`).
- `StepProgress` displays compact workflow progress (`pending`, `current`, `done`, `error`) with `aria-current="step"`.
- `KeyValueList` renders a responsive semantic `<dl>` grid with hairline dividers and tabular numerals.
- `DisclosureRow` wraps `Collapsible` with an accessible trigger, optional icon/detail text, and animated chevron.
- `Alert` supports `default`, `warning` (using `--signal`), and `destructive` variants with `data-variant` and safe text wrapping.

## Metric readouts

Search **Components** for **MetricReadout**. Give each card a label and value,
an optional maximum and a visible status for outdated snapshots. Pass a
breakdown with a disclosure label, uniquely labelled items and an optional
description. Each card expands independently. For pending or unavailable
results, pass a state and status instead of a value. Zero remains visible.
Applications supply formatted values, scoring rules and provenance.

Each breakdown item includes an explanation, exposed by a focusable badge.
Pending cards show a shimmer without a number. Whole numeric values count up
from zero on reveal. Reduced motion shows the result directly. Pass strings
for formatted values that must stay static. Use **Replay calculation** in the
gallery to exercise the transition.

Use **UsageDial** with the remaining value, maximum and accessible label.
Pair it with visible text such as “4/5 credits left”. Account balances, reset
times and charge receipts belong to the consuming application.
