# UI and mobile rules (UI)

- UI-1: Design for 320 to 430 px first. No sideways scrolling. Test at 320 px.
- UI-2: Touch targets at least 44 px. Controls reachable with a thumb.
- UI-3: Use the shared components and the design tokens in src/styles/tokens.css. No random new colours or fonts. Support light and dark themes.
- UI-4: Use ToolLayout. Order: title, short explanation, file area, settings, preview, progress, result and download, reset, privacy note.
- UI-5: Handle every state: empty, loading with progress, success, error, disabled.
- UI-6: Accessibility: labels on inputs, alt text, works with a keyboard, visible focus, correct dialog roles, enough contrast, respect reduced motion.
- UI-7: Limit preview and canvas sizes. Avoid huge page structures.
- UI-8: No inline style tags, no external fonts or icons, no autoplay. Icons come from lucide.
- UI-9: All visible text through t() (TR-1).
- UI-10: No alert() or confirm(). Build confirmations into the page.
- UI-11: A tool must be easy to find: its hub, the navbar search and the search keywords (TOOL-2).
