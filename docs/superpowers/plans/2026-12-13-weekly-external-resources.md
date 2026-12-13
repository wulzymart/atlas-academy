# Weekly external resources implementation plan

**Goal** — Assign verified external material to all 48 study weeks and show it in both resource views.

**Architecture** — Store catalog additions and weekly assignments in `weekly-resources.js`. The app reads the same assignments in lessons and the Resources filter. The service worker caches the new data file.

**Tech stack** — Static HTML, browser JavaScript, service worker, Node test runner.

**Spec** — `docs/superpowers/specs/2026-12-13-weekly-external-resources-design.md`

- [x] Verify provider titles and URLs. Define `additionalCourses` as catalog entries and `weeklyResources` as 48 week lists of `{source, title, url}` records. Preserve existing catalog order and append only free additions that fill gaps.
- [x] Load `weekly-resources.js` before `academy.js` and update the offline shell version and file list. Keep a single resource link renderer and update both views. Preserve the free and paid filters, add the study week selector, and provide a reset for empty results.
- [x] Check all 288 lesson routes, all 48 resource selections, catalog and access filters, the empty result reset, and shell precaching with `node --test tests/*.test.cjs`. Verify resource titles and URLs against their publishers.
