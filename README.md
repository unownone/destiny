# Destiny

A shared React library and local reference for Resume AI and JobOS. Start with [the design decisions](DESIGN.md), then try the examples. See [adoption](MIGRATION.md) and [verification](VERIFICATION.md).

## Run locally

Use Node 24 and npm 11. From a clone, run `npm ci` and `npm run dev`. Open the URL Vite prints. Use Foundations to copy colors, Components to try keyboard controls, Resume AI to edit a session-only draft and JobOS to search and select sample records. Examples use fictional data without product APIs.

Edit components in `ui/` and semantic colors in `tokens.css`. Restart dev after changing utility classes or tokens to regenerate CSS. Gallery-only rules belong in `gallery.css`. Run `npm run build` for the ESM library, declarations and static gallery, then `npm test` and `npm run consumer`.

## Consume without hosting

Run `npm pack` in Destiny after installing dependencies. From another React 18.3 or 19 app run `npm install --save-exact /absolute/path/to/unownone-destiny-1.0.0.tgz`. For a team pilot, vendor the reviewed tarball under a versioned relative path and commit the lockfile so CI can resolve it.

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

Hover indicates availability, visible outlines identify keyboard focus, pressed rows retain a fill, and disabled controls are dimmed. See gallery.tsx for working compositions.

## Releases

Keep shadcn source here. Review upstream diffs in Destiny, never regenerate components independently in consumers. Patch fixes, minor additive tokens and variants, major removals or incompatible default changes. Update the package version and lockfile, record visible changes and migration notes, rerun verification, pack, then replace each app's pinned tarball in a separate review. Keep the previous artifact for rollback. The package is private. No hosting or registry is required.

## TypeScript

Components and gallery use strict TypeScript. The package includes declarations for the component entry point and CSS side-effect import. Use TypeScript's Bundler or NodeNext resolution with matching React types. To reuse prop types in your own wrappers, derive them from the component.

```tsx
import type { ComponentProps } from "react"
import { Button } from "@unownone/destiny"

type ActionProps = ComponentProps<typeof Button>
const action = { variant: "outline", size: "sm" } satisfies ActionProps
```

Run `npm run consumer` to compile the standalone TSX fixture against packed releases with React 18 and 19. The fixture checks event and callback inference and rejects invalid variants and numeric record ids.
