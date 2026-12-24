# Testing and release rules (TEST)

- TEST-1: Before saying a job is done, run npm run lint, npm test and npm run build. Report the results.
- TEST-2: Pure logic gets tests (*.test.ts, run with tsx --test).
- TEST-3: In the report, give me a hand-test list: use a real file, a small and a large one, open the output in a normal viewer, try a wrong password, and cause one failure to see the message.
- TEST-4: Never write "works" if it was only built. Write "builds; not tested in browser" (GEM-10).
- TEST-5: Once per release, open DevTools Network, clear it, and run OCR, background removal, Unlock PDF and the QR reader. No request may leave this site (PRIV-12).
- TEST-6: The Console must show no errors, including security policy errors.
- TEST-7: Test file tools in desktop Chrome, Android Chrome and iPhone Safari, and at 320 px.
- TEST-8: Make an offline claim only after an airplane-mode test.
- TEST-9: Keep docs true. Update FEATURES.md (features and limits), the README feature list, the About and Privacy limits, and ARCHITECTURE.md if the structure changed.
- TEST-10: Commit to Git before refactors and big changes. One purpose per commit.
- TEST-11: Release checklist: no placeholders (YOUR-..., email), SITE_URL correct, sitemap and robots correct, FEATURES.md matches the tools, en/hi/mr keys match, bundle sizes checked.
- TEST-12: After publishing: Search Console, share-preview check, PageSpeed.
