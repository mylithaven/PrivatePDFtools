# PDF Bookmarks (Outline) Feasibility Notes

Status: Report only (no code changes).  
Installed libraries checked: `pdfjs-dist` (`^6.5.438`), `pdf-lib` (`^1.17.1`).  
Extra packages required: None.

## Can it be done in the browser?

**Yes.** Both viewing and adding PDF bookmarks (outlines) can run completely locally using `pdf.js` and low-level `pdf-lib` objects.

### Viewing (`pdf.js`)
- `pdfDoc.getOutline()` returns the nested outline tree (title, destination, URL, styling flags).
- For named or indirect destinations, resolve them to 1-based page numbers with `pdfDoc.getDestination()` and `pdfDoc.getPageIndex()`.

### Adding / replacing (`pdf-lib` low-level objects)
- `pdf-lib` has no high-level bookmark API.
- You build the Outline dictionary tree manually with `context.obj()` / `context.register()` using:
  - Root dictionary: `Type: /Outlines`, `First`, `Last`, `Count`.
  - Item dictionaries: `Title`, `Parent`, `Prev`, `Next`, `First`, `Last`, `Count`, and `Dest` (e.g., `[pageRef, /Fit]` or `[pageRef, /XYZ, null, null, null]`).
- Attach the root outline reference to the catalog via `catalog.set(PDFName.of('Outlines'), outlinesRef)` and optionally set `PageMode` to `/UseOutlines` so viewers open the bookmark sidebar by default.
- Use `PDFHexString` / UTF-16BE encoding for Unicode titles (such as Hindi or Marathi) so characters do not break in PDF viewers.

## Difficulty

- **Viewing existing bookmarks:** Low.
- **Adding new bookmarks or replacing the whole tree (flat or nested):** Low–medium (~100–150 lines of helper code plus unit tests that re-open the saved bytes in `pdf.js`).
- **Editing an existing complex outline tree in place:** Medium–high (preserving named destinations, non-page actions, styles, Unicode titles, and open/closed `Count` math).

## Risk of corrupting files

- **Broken pointers or `Count` values (moderate):** Wrong `First`, `Last`, `Prev`, `Next`, or `Parent` references, cycles, or inaccurate `Count` (negative when collapsed, positive when open, `0` when empty) rarely destroy page content, but PDF viewers may freeze, hide the outline, or show a repair warning.
- **Dangling destinations:** A `Dest` pointing to an invalid or deleted page reference breaks navigation.
- **Dropping existing metadata/actions:** Overwriting the catalog `Outlines` entry silently drops existing bookmarks and non-page actions (external links, remote gotos, named actions) unless they are preserved.
- **Digital signatures & encryption:** Re-saving any PDF with `pdf-lib` invalidates existing digital signatures. Password-protected PDFs cannot be modified directly in `pdf-lib` without unlocking first (e.g., via `qpdf-wasm`).

## Recommended safe scope

1. Never mutate the original file; always export a new PDF copy.
2. Start with **View + Add/Replace simple page-jump bookmarks** rather than in-place editing of arbitrary complex outlines.
3. Add unit tests that build a nested outline (including Unicode titles), save the PDF, re-open it with `pdf.js`, and assert `getOutline()` matches the expected titles and target pages.
