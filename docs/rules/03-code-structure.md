# Code structure rules (CODE)

- CODE-1: No file over about 400 lines. One job per file.
- CODE-2: Layers. src/services = processing (no React). src/lib = small pure helpers. src/features/<group> = tool screens. src/components = shared UI. src/workers = Web Workers. src/i18n = text. See ARCHITECTURE.md.
- CODE-3: Tool screens stay thin: screen, state hook, then logic in services or lib. A big tool gets its own folder (like sign/, crop/, blur/).
- CODE-4: Reuse shared helpers. Never copy them: getBaseName (lib/fileNames.ts), downloadBlob (lib/download.ts), format helpers (lib/format.ts), size limits (lib/limits.ts), errors (lib/errors.ts), ToolLayout, FileDropzone, DownloadButton, PdfPasswordPrompt.
- CODE-5: Load heavy libraries with dynamic import(). Never import big libraries on the Home page.
- CODE-6: TypeScript strict. No any, no ts-ignore.
- CODE-7: Keep thin re-export files (routeMeta.ts, pdfService.ts and similar). When moving code, keep the old import path working.
- CODE-8: Naming. Components in PascalCase. Tool screens end with Tool.tsx. Hooks start with use. Services end with Service.ts. Tests are *.test.ts next to the logic.
- CODE-9: No dead code. If a change leaves unused files, list them and ask before deleting (GEM-2).
- CODE-10: Heavy work goes in a Web Worker, with a main-thread fallback if unsupported.
- CODE-11: Update ARCHITECTURE.md when the folder structure changes.
- CODE-12: No console.log left in code. No empty catch blocks.
