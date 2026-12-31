# Dedicated `/smartdrop` Page — Design & Implementation Plan

**Date:** 2026-12-31  
**Status:** Proposal / Plan only (**no code changes made**)  
**Localised routes:** `/smartdrop`, `/hi/smartdrop`, `/mr/smartdrop`

---

## 1. Why Move From a Pop-Up to `/smartdrop`?

Today, dropping or selecting files in `SmartDropZone.tsx` opens a centered modal dialog (`ToolPickerDialog.tsx` — **537 lines**). That modal tries to do too many jobs inside a constrained box: file summary, type tabs, search, tool matching, single-file selection, quick actions (`QuickActionPdfSettings`, `QuickActionImageSettings`, `QuickActionResultsPanel`), and full ZIP browsing/extracting (`ZipExtractView`).

A dedicated `/smartdrop` page solves this cleanly:
- **Full breathing room** for file lists, tool descriptions, quick actions, and ZIP trees — especially on phones where nested modals feel cramped.
- **Native browser Back/Forward** works naturally between `/` → `/smartdrop` → chosen tool (and inside quick-action / ZIP sub-states).
- **Simpler accessibility** — standard page landmarks (`<main>`), real heading hierarchy, normal scrolling, no focus-trap edge cases.
- **Cleaner code** — naturally retires or splits the oversized `ToolPickerDialog.tsx` (537 lines) into focused page modules.
- **Consistent privacy model** — keeps files strictly in browser memory via `src/services/handoffStore.ts` (zero `localStorage`, `sessionStorage`, or `IndexedDB`).

---

## 2. Visual Mockups (`/docs/smartdrop/`)

Illustrative mockups generated for this plan (placeholder copy/typos inside AI-rendered images should be replaced with real `en`/`hi`/`mr` app copy during implementation):

- **Desktop workspace (files loaded):** `./smartdrop/smartdrop-page-desktop.jpg`
- **Desktop inline tool detail / quick action:** `./smartdrop/smartdrop-page-desktop-action.jpg`
- **Mobile screen flow:** `./smartdrop/smartdrop-page-mobile.jpg`
- **Empty state (direct visit or refresh):** `./smartdrop/smartdrop-page-empty.jpg`

*(Earlier alternative-interface mockups for the homepage remain in `./smartdrop/1-inplace-workspace-card.jpg` through `./smartdrop/5-sticky-bottom-bar.jpg` for comparison.)*

---

## 3. Responsive Layout Strategy

| Breakpoint | Layout | Key Details |
| --- | --- | --- |
| **Desktop (`lg` / `xl`, ≥1024px)** | **Two-column workspace** (`36% / 64%`, e.g. `lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]`) | Left column (sticky below navbar): file count & total size, `+ Add more` / `Clear`, file-type tabs (`PDF · N`, `Images · N`, etc.), removable file list, slim dashed mini drop strip at bottom. Right column: search box, `Recommended` 2-column cards, full matching tool list — swaps smoothly in place when a quick action, single-file picker, or ZIP browser is opened. |
| **Tablet (`md`, 768px–1023px)** | **Stacked workspace** | Compact file-queue card across the top with wrapping file chips and `+ Add more` / `Clear`, full-width tool picker underneath in a 2-column grid. |
| **Mobile (`<768px`)** | **Full-page vertical flow** | Compact header (`← Home`, `SmartDrop`, `+ Add`), horizontally scrollable file chips + size summary, pill type tabs, search bar, spacious touch-friendly tool cards (min `48px` height), and calm bottom privacy strip (`Processed locally`). Entering a quick action or ZIP view replaces the full view with a `← Back to tools` header so nothing ever scrolls inside a tiny modal box. |

---

## 4. User Flows

1. **Upload / drop / paste on `/` (or any future SmartDrop trigger):**
   - Files are validated against the existing 100-file cap and stored in memory (`handoffStore.setIncoming` / dedicated SmartDrop memory bucket — see Section 5).
   - App navigates immediately to `/smartdrop` (respecting current locale: `/hi/smartdrop`, `/mr/smartdrop`).
2. **Choose a tool on `/smartdrop`:**
   - **Standard tool link** (e.g., *Lock PDF*, *PDF to Word*): calls `setIncoming(matchedFiles)` using `buildHandoffFilesForTool`, then navigates to the tool route (which consumes files via `takeIncoming`).
   - **Single-file tool with multiple files** (e.g., *Sign PDF*, *Passport Photo Sheet*): opens the inline single-file picker step in the right pane (desktop) or full screen (mobile) using existing `ToolPickerSingleFileStep.tsx`.
   - **Quick action** (e.g., *Compress PDF*, *Resize Image*): opens `ToolPickerQuickActionView.tsx` inline in the right pane (desktop) or full screen (mobile) with `← Back to all tools` and an optional `"Open full tool →"` link. Chaining results (*PDF → Images*, *Images → PDF*) updates the in-memory queue right on `/smartdrop`.
   - **ZIP archive detected:** shows `ToolPickerZipBanner.tsx` (or opens `ZipExtractView.tsx` inline in the right pane / full mobile view for single-ZIP drops).
3. **Add more files / drop again on `/smartdrop`:**
   - Clicking `+ Add more` or dropping files/folders anywhere on the mini drop strip (or page-wide drag overlay) appends files directly to the current session queue and shows the skipped-count warning inline if the 100-file cap is exceeded.
4. **Empty state (direct visit to `/smartdrop` or page refresh):**
   - Because files never touch disk/browser storage, refreshing `/smartdrop` clears the queue.
   - Instead of showing a broken blank screen, render a calm centered `Start with SmartDrop` drop zone (`Drag files or a folder, paste with Ctrl+V, or choose from your device.`), a muted supported-formats row, a brief note (*"Files stay only in browser memory while this tab is open — refreshing clears them."*), and direct hub links (`PDF Tools · Image Tools · Convert · QR Tools`).

---

## 5. Architecture & State Handoff (Zero Storage, Privacy-Safe)

Currently `src/services/handoffStore.ts` only has `setIncoming`, `hasIncoming`, `takeIncoming` (destructive read), and `clear`. That works well for one-way handoff *into* a tool, but on `/smartdrop` a user may switch tabs, re-render, navigate back with browser history, or react to React Strict Mode double-effects without wanting their queue wiped immediately.

**Recommended small addition (when building):**
- Either keep a tiny in-memory `smartDropSessionStore.ts` (holding `{ files, skippedCount }`) **or** add a non-destructive `peekIncoming()` / `smartDropQueue` helper in `handoffStore.ts`.
  - Uploading on `/` puts files into the SmartDrop memory queue → navigates to `/smartdrop`.
  - `/smartdrop` reads/mutates that live queue (`add`, `remove`, `removeIndices`, `clear`).
  - Leaving `/smartdrop` for a specific tool calls `setIncoming(selectedFiles)` for the destination tool's `takeIncoming(...)` consumer, keeping **every existing tool page untouched**.
  - Pressing browser **Back** from a tool (if user hasn't cleared) can optionally show the queue again or cleanly fall back to the empty drop zone.

**Zero persistence guarantee:** No `localStorage`, no `sessionStorage`, no `IndexedDB`, no service-worker caching of user files.

---

## 6. Files to Reuse, Add, and Update (When Approved)

### Reuse directly (already modularized)
- `src/features/smartdrop/useSmartDropZone.ts` (grouping, hints, duplicate detection, drag/drop, 100-file cap)
- `src/features/smartdrop/SmartDropFileList.tsx`
- `src/features/smartdrop/ToolPickerResults.tsx`
- `src/features/smartdrop/ToolPickerSingleFileStep.tsx`
- `src/features/smartdrop/ToolPickerQuickActionView.tsx`
- `src/features/smartdrop/ToolPickerZipBanner.tsx`
- `src/features/smartdrop/ZipExtractView.tsx`
- `src/features/smartdrop/smartDropHints.ts`
- `src/features/smartdrop/toolPickerUtils.ts`

### Add (new focused files)
- `src/features/smartdrop/SmartDropPage.tsx` — lazy-loaded page shell (empty state vs responsive two-column/stacked workspace + breadcrumb + page-level drag overlay)
- `src/features/smartdrop/SmartDropQueuePanel.tsx` — left-column (desktop) / top-strip (tablet/mobile) file queue with `+ Add more`, `Clear`, type tabs, and mini drop zone
- `src/features/smartdrop/SmartDropWorkspace.tsx` — right-column / mobile detail controller (tool matches, single-file step, quick action, ZIP extract, search filter, chained results)
- `src/services/smartDropSession.ts` *(or helper in `handoffStore.ts`)* + unit tests

### Update
- `src/features/smartdrop/SmartDropZone.tsx` — keep the clean homepage hero drop zone, but on adding files navigate to `/smartdrop` instead of opening `ToolPickerDialogLazy`
- `src/routes.tsx` — register `SmartDropPageLazy` for `/smartdrop`
- `src/App.tsx` — render `SmartDropPageLazy` when `routePath === '/smartdrop'`
- `src/routeMeta/staticPages.ts` — add `/smartdrop` SEO metadata entry (title, description, heading)
- `src/i18n/dicts/{en,hi,mr}/smartDrop.ts` (+ `src/i18n/keys.test.ts`) — add strings for breadcrumb, empty-state refresh note, back-to-tools link, and supported-formats line
- `src/features/smartdrop/ToolPickerDialog.tsx` — keep until migration is verified, then optionally retire once nothing imports it

---

## 7. Routing, SEO & Indexing Notes

- Add `/smartdrop` to `STATIC_PAGE_SEO` in `src/routeMeta/staticPages.ts` so `<title>`, `<meta name="description">`, and OpenGraph tags stay clean in English, Hindi, and Marathi.
- Decide indexing explicitly:
  - **Option A (Recommended):** Index `/smartdrop` as a real landing page with the helpful empty-state drop zone, supported formats list, and direct links to hubs.
  - **Option B:** Mark `/smartdrop` `noindex` if you prefer search engines to land only on `/` and individual tool pages.
- Keep `Home` navbar uncluttered — no need to add a new top-level navbar link yet (users reach `/smartdrop` naturally by dropping files on `/`, and optionally from a quiet footer link).
- Ensure **no new first-load JS** is added to `/`: `SmartDropPage` is lazy-loaded via `lazyWithReload`, so `/` actually gets **lighter** by dropping the `ToolPickerDialog` import chain.

---

## 8. Edge Cases & Things to Test

1. **Refresh / direct URL open** on `/smartdrop` → shows calm empty drop zone, no error.
2. **React Strict Mode double mount** → non-destructive read ensures files aren't accidentally dropped on dev mount.
3. **Mixed file types** (e.g., 2 PDFs + 3 JPGs + 1 ZIP) → type tabs switch smoothly; only matching files are handed off to each tool.
4. **100-file cap exceeded** → inline alert on `/smartdrop` displays the exact skipped count.
5. **Duplicate files** → existing duplicate hint removes extras in-place without losing other files.
6. **Large ZIP (>300 MB)** or **large batch** → existing memory warning displays inside `ZipExtractView` without overflow on mobile.
7. **Single-file tool selection** → works cleanly inside the right pane (desktop) and full screen (mobile), with `← Back to all tools`.
8. **Chained quick action** (e.g., *PDF → Images* then *Compress Images*) → updates the active queue cleanly.
9. **Hindi & Marathi long labels** → verify header buttons (`+ Add more`, `Clear`), tabs, and cards don't clip or overflow at `320px`, `375px`, `768px`, `1024px`, and `1440px`.
10. **Light & dark themes** → all borders, soft-blue active tabs, focus outlines, and disabled states use CSS tokens from `src/styles/tokens.css`.
11. **Keyboard navigation** → `/` or `Ctrl+K` global search still works; Tab order flows cleanly from file queue → search → tool cards; Back returns cleanly to previous step.

---

## 9. Suggested Rollout Order

1. **Step 1 — State & route scaffold:** Add in-memory SmartDrop session helper (with tests), register `/smartdrop` in `src/routes.tsx`, `src/App.tsx`, and `src/routeMeta/staticPages.ts`, and add `en`/`hi`/`mr` keys.
2. **Step 2 — Page & responsive layout:** Build `SmartDropPage.tsx`, `SmartDropQueuePanel.tsx`, and `SmartDropWorkspace.tsx` reusing existing SmartDrop child views.
3. **Step 3 — Wire homepage drop zone:** Update `SmartDropZone.tsx` to store selected files and navigate to `/smartdrop` (keep a clean empty state on `/` after navigating back).
4. **Step 4 — Verify & clean up:** Run unit tests (`npm test`), `tsc --noEmit`, production build, and real-device responsive checks in `en`/`hi`/`mr` light/dark modes. Only retire `ToolPickerDialog.tsx` after confirming every flow works.

---

## 10. Open Decisions Before Building

- Should `/smartdrop` be **indexed by search engines** (good empty landing state) or marked `noindex`?
- Should browser **Back** from a tool (opened via SmartDrop) **keep the previous file queue** or show the empty drop zone?
- Should `SmartDropPage` also get a quiet **footer link** so returning users can jump straight to `/smartdrop`?
