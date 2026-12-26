# Third-Party Licenses

This project bundles or lazily loads the following third-party software under copyleft licenses. All other dependencies use permissive licenses (MIT, ISC, Apache-2.0, BSD, etc.) as declared in `package-lock.json`.

## HEIC/HEIF Decoder (Separately & Lazily Loaded)

The optional HEIC/HEIF WebAssembly fallback used by **`/image/heic-converter`** is kept as a separate lazily loaded JavaScript chunk and standalone WebAssembly binary (`/heif/libheif.wasm`). It is downloaded only when a browser lacks native HEIC decoding via `createImageBitmap`.

| Component | Version | License | Upstream Source |
| --- | --- | --- | --- |
| **`libheif-js`** | `1.23.7` | **LGPL-3.0** | https://github.com/catdad-experiments/libheif-js |
| **`libheif`** (bundled in `libheif-js`) | `1.23.x` | **LGPL-3.0** | https://github.com/strukturag/libheif |
| **`libde265`** (HEVC decoder bundled in `libheif-js`) | included in `libheif-js` | **LGPL-3.0** | https://github.com/strukturag/libde265 |

### LGPL-3.0 Compliance & Notes

- **`libheif-js`, `libheif`, and `libde265`** are licensed under the **GNU Lesser General Public License v3.0 (LGPL-3.0)**.
- The full LGPL-3.0 text is distributed with the `libheif-js` package (`node_modules/libheif-js/LICENSE` and `node_modules/libheif-js/libheif-wasm/LICENSE`) and published at https://www.gnu.org/licenses/lgpl-3.0.html.
- Because `libheif-wasm` is loaded dynamically as a separate module (`/heif/libheif.wasm`) and is unmodified, users may replace or relink the decoder binary independently of the rest of the application.
- **Patent notice:** Depending on your jurisdiction and how you distribute the software, HEVC/H.265 codec patent considerations may apply when shipping software HEVC decoding.
