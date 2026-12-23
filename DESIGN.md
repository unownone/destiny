# From portfolio to product

Source audit against the local checkouts. These observations describe code, without assuming production deploys match.

| Reference | Identity and implementation | Decision |
| --- | --- | --- |
| Portfolio 7338a93, style.css | Vite, plain CSS. Warm paper, near-black ink, vivid blue. Arial with tightly tracked oversized headings, thin rules and 12 px mono metadata. | Preserve the site unchanged. Use its palette, rhythm and hierarchy as the shared reference. |
| Resume AI a98a947, src/index.css and components.json | React 19, Tailwind 4, Radix, shadcn New York, CSS variables. Syne and Instrument Sans, gold #e8c572 on #07070d, 8 px radius. | Replace the chrome incrementally. Keep document typography and export rendering independent. |
| JobOS ebfa392, DESIGN.md and web/src/styles.css | React 18.3, hand-written CSS, no matching shadcn directory. Navy console, amber stitching, Big Shoulders Display and Red Hat Text. | Keep compact rows, dark default and amber for time-sensitive signals. Use blue for shared actions and focus. Keep identity illustrations outside controls. |

Resume AI has 14 shadcn modules. Destiny adapts button, badge, input, textarea, alert, sheet and tabs plus cn. The expanded [component inventory](COMPONENTS.md) includes the remaining seven families and additional New York v4 primitives. The gallery groups the examples by task. Sheet uses Radix Dialog. RecordList composes buttons with controlled selection. A versioned ESM package with precompiled scoped CSS keeps one source of truth and avoids requiring Tailwind in JobOS. A copy-based registry would leave two separate update paths.

## Visual rules

- Light paper #faf8f1, ink #191a1d, blue #184de7 and muted #53545a map directly to background, foreground, primary and muted-foreground. Dark equivalents are #15171c, #faf8f1, #8faeff and #c2c5ce. Use the paired foreground on filled actions. Signal amber is reserved for workflow state, always paired with words.
- The portfolio uses 88% width capped at 1340 px, fluid 16–54 px gaps and 60–100 px headings at −0.065 em tracking. The gallery caps at 1200 px. Keep display scale for page introductions. Use 14–18 px readable product text and mono only for short labels. Avoid tight tracking in editable content.
- Divide sections with a single ink rule. Use low-opacity lines inside groups, stronger input boundaries, 4 px control corners and 8/16/32 px gaps. Prefer inline feedback. Reserve elevation for overlays.
- The portfolio uses 200–350 ms transforms and a five-second decorative loop. Product controls use brief color changes and no continuous motion. Honor reduced motion. A static line drawing carries the expressive detail in the gallery.
- Shared motion tokens (`--motion-ease-spring`, hover/press/slide durations, thumbnail zoom, arrow shift) live in `schemes.css` and ship in `style.css`. Editorial cards use those tokens for thumbnail zoom, the floating arrow, and carousel slides.
- Resume AI pairs comfortable labeled fields with a live preview. JobOS keeps status and selection visible in compact rows. Stack both at narrow widths. The examples demonstrate hierarchy, not a proposed replacement for domain logic.

## Adaptive schemes in 1.2

The portfolio now consumes the shared stylesheet. Paper preserves the original visual rules above. Grove uses cool off-white surfaces, jade actions and 10px corners for Resume AI. Orchid pairs warm paper with plum actions, switching to peach on aubergine in dark mode. The serif display face is reserved for titles. Component structure, labels, keyboard behavior and spacing stay stable.

[shadcn/ui's site CSS](https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/globals.css) maps visual roles to properties and separates dark mode. [Radix Colors](https://github.com/radix-ui/colors/blob/main/src/light.ts) separates jade and plum solid fills from stronger text steps. Destiny uses custom darkened light-mode actions for readable text on tinted surfaces.

For editing, keep the draft and preview together, show save state in the header and put appearance in navigation. Keep job tailoring and export in the document workflow. Changing workspace appearance must never edit the document.
