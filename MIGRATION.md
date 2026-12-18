# Adoption plan

This is future work. Keep the portfolio untouched. Each pilot gets a reversible route-level flag and a pinned artifact. Capture current screens with stable sample data before switching. Keep domain state above the flag boundary to avoid losing edits.

## 1. Resume AI · /review

Start in ReviewStudioPage → StudioApp. Wrap one editable panel, leaving the resume document, print CSS, API clients and export pipeline alone.

| Existing UI | Destiny | Check |
| --- | --- | --- |
| Local button, input and textarea | Button, Input, Textarea | Submit semantics, labels, validation and pending states |
| Review tabs and issue badges | Tabs family, Badge | Active panel, keyboard order and full issue text |
| Finding details and errors | Sheet family, Alert | Scoped portal, Escape, focus return and retry |

Introduce adapters at the pilot boundary. Compare against the originals before replacing imports elsewhere. Test upload, review, edit, undo, save, reload and export with the same fixture. Compare PDF text and page count. Check the host's dark theme, gold overrides and Tailwind layers for leakage. Keep existing skeleton, progress and tooltip behavior.

Expand across the studio only after these checks pass. Gate JobOS on a reviewed Resume AI rollout with no lost edits, export changes, unresolved accessibility failures or unexpected differences outside the migrated surfaces. Feed missing shared variants back into Destiny first.

## 2. JobOS · /board

Start with the list and detail area in web/src/hub.tsx. Keep Gate, auth, board signals, filters, server status values and mutations intact. Use the React 18 package and scoped stylesheet. No app-wide reset.

| Existing UI | Destiny | Check |
| --- | --- | --- |
| Company search and filter actions | Input and Button | Query, clear and preserved filter state |
| Single-action application rows and stage labels | RecordList and Badge | Stable ids, keyboard selection, long titles and status text |
| Details, pending and error feedback | Sheet, role status and Alert | Focus return, retry and no duplicate writes |

Keep semantic tables for sortable columns and multi-action rows. Do not nest controls in RecordList buttons. Preserve dense desktop scanning and use a detail sheet on mobile. Verify live updates, selection after refresh, empty results, offline errors, pending transitions and reconnects. Review amber signal usage against the existing JobOS design guide before broadening adoption.

## Release gate and rollback for both

Compare before/after at 360, 768 and 1280 px in both themes with keyboard, reduced motion, 200% zoom and long content. Review screenshots for clipping, hierarchy, host CSS collisions and unintended changes outside the wrapper. Run each host's build, type checks, existing functional suite and axe scans. Require working focus return, readable contrast, all critical flows passing and reviewed visual differences. Verify in the supported browser matrix including Safari and Firefox.

On any failed gate, disable the route flag and confirm saved state and the previous UI still work. Revert the adapter, CSS import, dependency and lockfile together if needed. Reproduce the failure in the gallery and release a corrected artifact before retrying. Retire old wrappers only after a successful rollout.
