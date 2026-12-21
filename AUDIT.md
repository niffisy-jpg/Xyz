# Audit & hardening notes — ม.6/603 Study App

Updated: 2026-12-21  
Repository remote checked from local Git: `https://github.com/niffisy-jpg/Xyz`.

## Executive findings

- The app already has 11 subjects, 57 lesson topics and 638 original bank questions, with 3–4 worked examples per topic, hint generation, profile-isolated progress, automatic drafts and JSON import/export. The pre-existing tests cover these storage and quiz behaviors.
- Before this change, seven topics had only 6–7 questions. Added 9 Biology and 1 History question, bringing the bank to **648 questions** and every topic to at least 8 questions.
- Static checks now cover every rendered subject string for raw Markdown/selected LaTeX markers, every referenced image under `public/`, question/topic IDs and structure, all generated hints, the PWA shell and legacy JSON round-trips.
- A verified statistical edge case was fixed: a one-observation raw dataset now reports its sole value as the mode, consistent with the function’s own documented intent.
- Existing JSON field names and quiz mode values were intentionally left unchanged. Weakness Drill reuses the existing `retry` session mode to keep saved data backward-compatible.

## Changes made

### Content & question bank

- Expanded the seven low-count Biology/History topics with 10 additional questions: taxonomy (2), origin of life (2), prokaryotes (2), protists (1), plants (1), fungi (1), and Rama V social reform (1). Added topic-specific hints and explanations that address the distractor concepts for these new items.
- Added an integrity floor of 8 questions for every topic and raised the overall question-bank regression floor to 648.
- Added image checks covering lesson and quiz references (12 references currently) for root-relative paths, file existence and alt text.
- Extended the markup scan to all subject objects, not only lesson bodies and explanations.

### UX & features

- Added a subject-by-subject Cheat Sheet with formulas, variables, memory cues and exam traps drawn from existing lesson data; it has a print/Save PDF layout and links back to its lesson topic.
- Added deterministic Weakness Drill selection: current wrong questions first, then rotating across lower-accuracy topics, with a topic-balanced fallback when there is little history. The standard 20-item bank is large enough to fill the drill.
- The mock-test flag control already existed; result view now shows average seconds per answered question and the number flagged.
- Added a prefilled GitHub issue URL containing subject, question ID and prompt. The repository URL comes from the checked Git remote.
- Added root-level PWA manifest, 192/512 px PNG and SVG icons (plus an Apple touch icon), production-only service-worker registration, offline app-shell/navigation fallback and runtime caching of same-origin assets.
- Added lesson mini jump links to sections, worked examples and exercises; improved reading line length/line spacing and responsive image/SVG constraints.

### Vercel/build readiness

- This is a Vite client-rendered app; views are switched in application state and there is no pathname router, so a custom SPA rewrite is not required for current routes. Assets and the service worker use root-relative URLs.
- Fixed the install-time dependency conflict: Vite 8.4 resolved against an incompatible direct `esbuild` 0.25 declaration. The declared esbuild range is now compatible and `package-lock.json` records the working install.
- No Vercel project settings or live deployment configuration are present in this checkout, so the actual dashboard’s build/output settings were not independently inspected.

## Verification evidence

- Baseline checks before implementation: existing 28 tests passed, typecheck passed and production build completed.
- Final checks passed: `npm test` (**34/34 tests**), `npm run lint` (TypeScript check), `npm run build`, and production-preview HTTP smoke tests for the HTML entry, hashed JS/CSS, manifest, service worker and all PWA icons (all HTTP 200). `git diff --check` is clean.
- `npm audit` reported zero vulnerabilities at install time.
- Production build has no build errors. Vite still warns that the main JavaScript chunk is above its 500 kB minified threshold (approximately 1.83 MB / 435 kB gzip); this is a performance follow-up, not a failed build.
- There is no browser binary/browser automation installed in this environment. HTTP production serving, asset resolution, and responsive markup/styles can be checked, but pixel-level Desktop/iPad/Mobile visual validation, actual print-dialog output and a real offline browser session remain manual sign-off items. This app uses `createRoot`, not SSR hydration, so there is no hydration path to validate.

## Remaining high-priority audit work

- The question corpus is large enough that static structure checks cannot prove every keyed answer, numerical derivation or academic claim. A human subject-matter review of the high-risk calculation topics (statistics, electrochemistry, atomic physics) and historical/biology statements is still required before claiming full academic certification.
- In the current 648-question bank, **491 questions have a one-entry explanation array and 374 are one sentence**. Many are correct but concise; that does not meet the requested per-distractor rationale standard. The new questions include targeted distractor reasoning, but the existing 638-item bank needs an incremental subject-by-subject review with teacher validation rather than bulk-generated rationales that could introduce errors.
- Validate the PWA install prompt, offline behavior after first visit, iOS/iPadOS print-to-PDF and all breakpoint layouts in real browsers after deployment. The user’s Vercel deployment should be checked against the repository’s `npm run build` output and root-level static asset paths.

## Suggested next phases

1. Teacher-reviewed answer-key/calculation audit by subject, starting with the highest-risk formula-heavy areas; record each verified question ID and source.
2. Expand one-line explanations in small reviewed batches to include why each distractor fails; keep a test per corrected answer and never rewrite the bank wholesale.
3. Browser/device QA at 360 px, tablet and desktop widths, then verify print and offline from the deployed HTTPS origin.
4. Measure and split the large first-load bundle without changing when lessons/questions become available.

## Current continuation status — 2026-12-21

- The request to improve all lesson/answer content has **not** been completed in this work segment. No subject lesson or question-bank content was edited; do not report Batch 1 as done.
- The live source bank at the start of this segment was counted at **11 subjects / 57 topics / 648 questions**. Batch 1 baseline is **256 questions across 22 topics**: Math Statistics 92/8, Electrochemistry 116/9, Atomic Physics 48/5. The 374 one-sentence explanation count was a cross-bank baseline measurement only, not a verification count.
- Implemented readability styling for lesson concept/origin/formula/variable/example/caution callouts and improved formula/caution label contrast. The existing show/hide method controls were not changed.
- Cheat Sheet now combines shortcuts and section formulas, deduplicates identical formulas by normalized whitespace while retaining their notes and variable legends, separates blue formula / amber trick / red trap presentation, and adds the requested Coding table-order note only to the summary-sheet data. Added focused regression tests.
- App views are now React-lazy-loaded by page component with a loading state and retry-by-reload error boundary. This creates page component chunks. However, the full subject/question data bank is still statically imported by the app entry: **per-subject data is not lazy-loaded yet**, so the full mobile first-load reduction requested remains unfinished. Build output for this segment: main JS 1,600.00 kB minified / 386.41 kB gzip (down from the previous 1,829.47 / 434.85 kB baseline), plus a 113.02 kB SubjectDetailView chunk and smaller route chunks. The >500 kB warning remains.
- This segment's checks passed: `npm test` (37 tests), `npm run lint`, and `npm run build` (with the large-main-chunk warning); `git diff --check` passed. Production preview smoke checks returned HTTP 200 for the app shell, manifest, service worker and all 19 built JS/CSS assets. Browser visual, real print/PDF, and offline/PWA route checks remain unverified.
