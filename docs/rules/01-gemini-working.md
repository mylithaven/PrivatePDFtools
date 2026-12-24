# Working rules (GEM)

- GEM-1: Do only what the prompt asks. Touch only the files needed.
- GEM-2: Never delete a file or feature without asking me first and explaining why. Moving code is fine if the old import path keeps working.
- GEM-3: Report briefly: files changed, and what I must test by hand. No long audits.
- GEM-4: Run npm run lint, npm test and npm run build. Report the results. If you did not run them, say so.
- GEM-5: No new library without telling me its name, download size, licence, maintenance status and why it is needed. Load heavy ones with dynamic import.
- GEM-6: If you cannot do something (download a model file, test in a real browser), say so. Never pretend.
- GEM-7: If something is unclear, ask one short question. Never guess on privacy or security.
- GEM-8: Do not rewrite a whole file to change a few lines.
- GEM-9: Do not change wording, design or behaviour that I did not ask to change.
- GEM-10: Mark anything not tested in a real browser as "not tested in browser".
- GEM-11: Use the shared helpers and components already in the project (see CODE-4).
