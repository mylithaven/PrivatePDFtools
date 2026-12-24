Project rules live in docs/rules/ (start with docs/rules/00-index.md).

# Contributing to Private Toolkit

Thank you for helping. This project has one rule above all others:

**No feature may upload user files, or send file contents or file names to any server.**

## Ways to help
- Report bugs (tool name, browser, device, what happened).
- Suggest tools that can run fully in the browser.
- Improve wording, especially simple Hindi and Marathi.
- Fix bugs or add tools.

## Reporting bugs
Open an issue. Please include your browser, device and the steps.
**Never attach real personal documents.** Use a sample file.
Privacy or security problems: see [SECURITY.md](SECURITY.md) instead.

## Code changes
1. Fork the repo and create a branch.
2. Run `npm install` and `npm run dev`.
3. Keep changes small and focused.
4. Run `npm run lint` and `npm run build` before sending.
5. Open a pull request and describe what you tested.

## Adding a tool
- Process files only in the browser (Workers for heavy work).
- Load heavy libraries only when the tool opens (dynamic import).
- Register the tool in `src/routeMeta.ts` and `src/routes.tsx`, with its info text.
- No outside scripts, fonts, CDNs, analytics or APIs.
- Check the Network tab: no request may carry file data.
- Be honest about limits. Don't call a feature complete if it isn't.

## Writing style
Simple language, short sentences, British spellings, no jargon.
