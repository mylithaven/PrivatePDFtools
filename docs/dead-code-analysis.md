# Dead Code Analysis Report

A static analysis scan of the Private Toolkit codebase identified the following unreferenced files and modules:

1. **`src/components/PWAInstallButton.tsx`** – Progressive Web App installation trigger component.
2. **`src/components/ToolSearchBar.tsx`** – Dedicated tool search bar component.
3. **`src/features/image/index.ts`** – Image feature barrel export.
4. **`src/features/pdf/index.ts`** – PDF feature barrel export.
5. **`src/guides/guideContent.ts`** – Guide articles content data store.
6. **`src/services/index.ts`** – Service layer barrel export.
7. **`src/types/libheif-js.d.ts`** – TypeScript ambient type declarations for `libheif-js`.
8. **`src/types/mammoth.d.ts`** – TypeScript ambient type declarations for `mammoth`.
9. **`src/workers/removeBg.worker.ts`** – Background removal Web Worker (loaded dynamically at runtime via URL worker instantiation).

*Note: While some of these files do not have static import references in other `.ts`/`.tsx` files, they serve as ambient type definitions, barrel exports, dynamic workers, or standalone data modules.*
