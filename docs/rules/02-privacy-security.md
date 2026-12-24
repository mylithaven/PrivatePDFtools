# Privacy and security rules (PRIV)

- PRIV-1: No backend, database, login, analytics, cloud storage, Firebase, or external API. Ever.
- PRIV-2: Files are processed only in browser memory or Web Workers. Never send file data anywhere, never put it in URLs, never save it in localStorage or IndexedDB.
- PRIV-3: No third-party scripts, fonts, CDNs or models. Libraries, OCR data, AI models and WASM files must be hosted on this site (public/). Configure libraries so they never fetch remotely (for example Transformers.js allowRemoteModels = false, Tesseract local paths).
- PRIV-4: Allowed storage: settings (language, splash flag) and explicit offline caches only. Never file contents, file names or passwords.
- PRIV-5: Passwords and passphrases stay in memory only. Never log or store them.
- PRIV-6: Revoke object URLs and release canvases and large buffers after use.
- PRIV-7: Error messages and logs must never contain file contents or file names.
- PRIV-8: Cryptography only with Web Crypto. Random values only from crypto.getRandomValues. Use AES-GCM, and PBKDF2-SHA256 with at least 600,000 iterations for passphrases.
- PRIV-9: Be honest about security tools: redaction must flatten pages to images, blur is weaker than a solid block, metadata removal may not remove everything. Never write "100% secure" or "unbreakable".
- PRIV-10: No tool may open or fetch a link the user typed (Clean URL never fetches).
- PRIV-11: Keep the code compatible with a strict Content Security Policy: no inline scripts, no eval or new Function, no inline style tags. Use CSS files or React style props. Note: the current host may not apply public/_headers.
- PRIV-12: After adding any library or asset that loads files (OCR, models, WASM, fonts), check the browser Network tab once. No request may go outside this site.
- PRIV-13: Privacy, About and README pages may only claim what is true and checked.
