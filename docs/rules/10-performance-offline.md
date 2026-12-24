# Performance and offline rules (PERF)

- PERF-1: Keep the main bundle small. Heavy libraries load only when a tool opens (CODE-5).
- PERF-2: Process big files one page or one image at a time. Release memory after each step. Use the thresholds in src/lib/limits.ts for large-file warnings.
- PERF-3: Heavy tasks go in a Web Worker with progress. Allow cancel when possible.
- PERF-4: The service worker precaches the app shell and hashed build files. It must NOT precache heavy files (models, ONNX runtime, big OCR data). Those are cached only after the user asks, in their own caches (toolkit-ocr-v1, toolkit-models-v1) that updates never delete.
- PERF-5: The service worker is registered only in production. Keep the ErrorBoundary and chunk-reload recovery.
- PERF-6: New tool pages join the offline cache automatically at build. Heavy assets need an "available offline" button and honest text.
- PERF-7: Keep public/ small. No duplicate WASM or model files. Ask before removing anything (GEM-2). Tell me the size of any asset you add.
- PERF-8: Compress icons and share images.
- PERF-9: After adding a library, tell me the new chunk size.
