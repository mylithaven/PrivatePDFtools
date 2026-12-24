# Browser-Only HEIC Decoder Evaluation

Status: Research note only — no package installed or tool added yet.

## Recommendation

Use **`libheif-js`** (`1.23.x`) directly for minimal wrapper overhead and explicit lazy-loading of the `.wasm` binary, or **`heic-to`** (`1.6.x`) for a higher-level wrapper that tracks current upstream `libheif` releases (including newer iPhone / iOS 18+ HEIC formats).

**Avoid `heic2any`:** stuck on `0.0.4` (unmaintained), fails on newer iPhone HEIC files (`ERR_LIBHEIF`), and has an MIT-vs-LGPL licensing mismatch.

## Comparison

| Package | Maintenance | Download size (lazy-loaded) | Licence |
| :--- | :--- | :--- | :--- |
| **`libheif-js`** | Active (tracks `libheif` `1.23.x`) | ~1.36 MB `libheif.wasm` (~1.9 MB JS+WASM bundle; ~756 KB gzipped) | **LGPL-3.0** (`libheif` + `libde265`) |
| **`heic-to`** | Active (tracks `libheif`, `1.6.x`) | ~2.08 MB JS/WASM bundle (~647 KB Brotli compressed) | **LGPL-3.0-or-later** |

## Licensing Notes

- Both `libheif-js` and `heic-to` are **LGPL-3.0** because they bundle `libheif` and `libde265`. Keep the decoder as a separately loaded module with proper licence attribution/notices.
- Depending on jurisdiction and commercial distribution, HEVC/H.265 codec patent considerations may apply when shipping software HEVC decoding.

## iPhone Safari Support

- **iOS Safari & macOS Safari** decode HEIC **natively** via `createImageBitmap()` and `<canvas>` using Apple's hardware decoder (**0 KB** extra download).
- High-resolution 12–48 MP iPhone HEIC photos consume substantial RAM when decoded into bitmaps — call `bitmap.close()` immediately after drawing to canvas.
- **Chrome, Firefox, and Edge** lack native HEIC decoding and require a WebAssembly fallback.

## Recommended Strategy (When Implementing)

1. Attempt native `createImageBitmap(file)` first (instant and zero download on iOS/macOS Safari).
2. Fall back to lazy-loading **`libheif-js`** or **`heic-to`** only when native decoding fails or throws (non-Safari browsers or unsupported HEIC variants).
3. Code-split the WASM decoder behind dynamic `import()` so other routes do not pay the download cost.
