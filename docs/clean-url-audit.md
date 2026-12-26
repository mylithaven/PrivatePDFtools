# Clean URL Tool Audit (`/private/clean-url`)

**Reviewed Files**: 2 (`src/features/private/CleanUrlTool.tsx`, `src/lib/pureLogic.test.ts`)  
**Issues Resolved**: 0 (read-only audit; no source code changes made)

## Security Summary

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Plain-text output rendering | `src/features/private/CleanUrlTool.tsx` (lines 392–402) | Renders the cleaned URL strictly as plain text inside `<output aria-label="Cleaned URL">`, never as a clickable link (`<a href>`), navigation call, or raw HTML injection. |
| Local-only privacy | `src/features/private/CleanUrlTool.tsx` | Zero network requests (`fetch`, `XMLHttpRequest`, `sendBeacon`), zero storage writes (`localStorage`, `sessionStorage`, cookies), and pure in-memory parsing. |
| Encoded tracking key detection | `src/features/private/CleanUrlTool.tsx` (lines 174–182) | Decodes percent-encoded parameter names (such as `%75tm_source`) before matching against tracking rules, safely wrapped in `try`/`catch` for malformed encoding. |
| State reset | `src/features/private/CleanUrlTool.tsx` (lines 260–264) | `Reset` clears the pasted input, `keptTrackingKeys`, and copy state cleanly. |
| Dependencies | `package-lock.json` | `npm audit --omit=dev` and `npm audit` both reported **0 vulnerabilities** across 187 total dependencies (159 production, 15 dev, 15 optional). |
| Automated tests | `src/lib/pureLogic.test.ts` | `npm test` passed **79/79** tests (including tests 55 and 56 for `parseAndCleanUrl`). |

### Low-Risk Findings & Recommendations (No Code Modified)
| Priority | Area | File | What Was Happening | Suggested Improvement |
|---|---|---|---|---|
| Low | Scheme validation | `src/features/private/CleanUrlTool.tsx` (lines 115–143) | Any `scheme://` with a dotted hostname passes validation—`javascript://example.com/%0aalert(1)?utm_source=x` and `ftp://files.example.com/doc.pdf?utm_source=x` return `error: null`. Not exploitable inside this app (plain-text `<output>` only), but misleading for users copying a cleaned web link. | Reject non-HTTP(S) schemes by checking `parsed.protocol !== 'http:' && parsed.protocol !== 'https:'`. |
| Minor | Duplicate Keep toggle | `src/features/private/CleanUrlTool.tsx` (lines 193, 235–247) | `keptTrackingKeys` tracks lowercase parameter names rather than occurrences, so toggling **Keep** on one `utm_source` keeps all duplicate `utm_source` entries. | Key the toggle by parameter index if per-occurrence control is desired. |
| Minor | Clipboard error feedback | `src/features/private/CleanUrlTool.tsx` (lines 249–258) | If `navigator.clipboard.writeText` fails (e.g., denied permission), `copied` silently resets to `false` with no message. | Show a brief fallback message instructing the user to copy manually. |
| Info | Hash-routed SPA links | `src/features/private/CleanUrlTool.tsx` (lines 155–161) | Everything from `#` onward is preserved verbatim by design, so tracking parameters inside hash routes (`/#/product?utm_source=promo`) remain untouched. | Document as expected behavior or add an optional toggle. |
| Info | Localhost & subdomains | `src/features/private/CleanUrlTool.tsx` (lines 133, 145) | `http://localhost:3000/page?utm_source=x` is rejected because the hostname has no dot; shortener detection only strips leading `www.`, not subdomains like `m.bit.ly`. | Expected for public web links; loosen only if local testing or subdomain shorteners matter. |

## Sample-Link Test Proof (`parseAndCleanUrl`)

Executed directly against `src/features/private/CleanUrlTool.tsx` via `npx tsx`:

| Case | Input | Output / Error | Removed | Kept | Shortener |
|---|---|---|---|---|---|
| Everyday link | `https://example.com/article?utm_source=newsletter&utm_medium=email&utm_campaign=launch_2026&fbclid=IwAR3xyz123&gclid=Cj0KCQjw&id=42&page=2#comments` | `https://example.com/article?id=42&page=2#comments` | `utm_source`, `utm_medium`, `utm_campaign`, `fbclid`, `gclid` | `id`, `page` | `false` |
| YouTube share | `https://youtu.be/dQw4w9WgXcQ?si=AbCdEfGhIjKlMnOp&t=45` | `https://youtu.be/dQw4w9WgXcQ?t=45` | `si` | `t` | `true` |
| Instagram share | `https://www.instagram.com/p/C12345/?igsh=MzRlODBiNWFlZA==` | `https://www.instagram.com/p/C12345/` | `igsh` | *(none)* | `false` |
| Encoded key & value | `https://example.com/search?q=hello%20world&%75tm_source=ads&b=1+2&flag&empty=` | `https://example.com/search?q=hello%20world&b=1+2&flag&empty=` | `%75tm_source` | `q`, `b`, `flag`, `empty` | `false` |
| Uppercase keys | `https://example.com/page?UTM_SOURCE=Twitter&FBCLID=abc&item=9` | `https://example.com/page?item=9` | `UTM_SOURCE`, `FBCLID` | `item` | `false` |
| Schemeless link | `example.com/item?utm_source=email&utm_medium=cpc&id=42#top` | `example.com/item?id=42#top` | `utm_source`, `utm_medium` | `id` | `false` |
| Shortener link | `https://bit.ly/abc123?utm_source=x&gclid=y` | `https://bit.ly/abc123` | `utm_source`, `gclid` | *(none)* | `true` |
| Keep toggle (single) | `https://example.com/item?utm_source=email&utm_medium=cpc&id=42` (`keep: utm_source`) | `https://example.com/item?utm_source=email&id=42` | `utm_medium` | `utm_source`, `id` | `false` |
| Keep toggle (duplicate) | `https://example.com/item?utm_source=first&utm_source=second&id=42` (`keep: utm_source`) | `https://example.com/item?utm_source=first&utm_source=second&id=42` | *(none)* | `utm_source`, `utm_source`, `id` | `false` |
| Empty query / `&&` | `https://example.com/page?&utm_source=x&&id=1&` | `https://example.com/page?id=1` | `utm_source` | `id` | `false` |
| Hash-routed SPA | `https://example.com/#/product?utm_source=promo&id=7` | `https://example.com/#/product?utm_source=promo&id=7` | *(none)* | *(none)* | `false` |
| `javascript://` scheme | `javascript://example.com/%0aalert(1)?utm_source=x` | `javascript://example.com/%0aalert(1)` *(finding)* | `utm_source` | *(none)* | `false` |
| `javascript:` scheme | `javascript:alert(1)?utm_source=x` | *Error:* `Please paste a valid web link (for example, https://example.com/page?utm_source=news).` | *(none)* | *(none)* | `false` |
| `ftp://` scheme | `ftp://files.example.com/doc.pdf?utm_source=x` | `ftp://files.example.com/doc.pdf` *(finding)* | `utm_source` | *(none)* | `false` |
| `data://` scheme | `data://text/html;base64,PHNjcmlwdD4=?utm_source=x` | *Error:* `Please paste a valid web link with a domain name.` | *(none)* | *(none)* | `false` |
| Localhost (no dot) | `http://localhost:3000/page?utm_source=x` | *Error:* `Please paste a valid web link with a domain name.` | *(none)* | *(none)* | `false` |
| Malformed encoding | `https://example.com/page?%E0%A4%A=1&utm_source=x` | `https://example.com/page?%E0%A4%A=1` | `utm_source` | `%E0%A4%A` | `false` |
| Invalid input | `not a url` | *Error:* `Please paste a valid web link (for example, https://example.com/page?utm_source=news).` | *(none)* | *(none)* | `false` |
