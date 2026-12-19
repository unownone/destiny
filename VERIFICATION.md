# Verification of v1

Fresh local clone of b5a9405, Node 24.22.3, npm 11.19.1, Linux, Chromium 156. Reproduce with `npm ci && npm run build && npm test && npm run consumer`. Set CHROMIUM to your Chromium executable if it differs from /usr/bin/chromium.

| Check | Observed |
| --- | --- |
| Clean install and build | Passed. Library declarations, scoped Tailwind CSS, gallery TypeScript and Vite production build completed. Vite warned about dependency use-client directives in the browser bundle. |
| Foundations, Components, Resume AI, JobOS | Each passed at 360×900 and 1280×900 in light and dark. No document overflow. Zero axe WCAG 2.0/2.1 A and AA violations reported in 16 scans including text contrast. |
| Keyboard | Enter opened the sheet, Tab stayed inside, Escape returned focus to the trigger. Right arrow selected History. |
| Examples | Edited a name, checked live preview, saved and reloaded the session draft. Selected Figma, marked and undid follow-up, searched to an empty result. |
| Independent consumer | Separate temporary React 18.3.1 app installed a simulated 1.0.0-rc.1 and upgraded to 1.0.0 from local tarballs of the same code. CSS export and server rendering of Button and RecordList passed at each version. Gallery used React 19. |

Automated checks cover the default views and selected interactions. They do not certify accessibility, test screen readers, or validate either production app. The consumer exercise verifies package replacement without publishing. Actual host styles, browser support for CSS scope and product flows still need pilot checks.

## Component catalog expansion

The expanded gallery has 66 searchable examples. The 16 Chromium scans still cover the four pages at 360 and 1280 px, in both themes. The flow test also checks the computed focus treatment for the editor input and textarea, catalog search, multi-select, combobox filtering, table sorting, sheets and tabs. The package consumer type-checks Checkbox, MultiSelect, DatePicker and DataTable with React 18 and 19. These checks sample interactions. Closed overlays and every individual variant are outside the static axe scans.
