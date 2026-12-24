# Translation rules, Hindi and Marathi (TR)

- TR-1: English is the source. Add the key and English text to src/i18n/en.ts first and use t(). hi.ts and mr.ts must have exactly the same keys. No missing keys.
- TR-2: Workflow. (a) Move text into keys. (b) Write drafts as tables in docs (key | English | translation). (c) I review. Marathi needs a native Marathi reader. (d) Only then load into hi.ts and mr.ts. Never load unreviewed drafts.
- TR-3: Style. Simple, natural everyday Hindi and Marathi. Keep common English words people use (PDF, file, browser, QR, OCR, tool). Not bookish or Sanskritised. Short sentences. Same meaning as the English. Add no new claims.
- TR-4: Use one word per idea. Reuse the term already used in hi.ts, mr.ts or the docs drafts before making a new one. Current terms: Reset = रीसेट, Background = बैकग्राउंड, Tool = टूल, Device = डिवाइस. Drag and drop: Hindi "खींचकर छोड़ें", Marathi "ड्रॅग करून सोडा". Draw a signature: Marathi "सही काढून".
- TR-5: Do not translate: paths, keys, the brand "Private Toolkit", file extensions, PDF and JPG, units (KB, MB) and numbers. Currency is Rs or the rupee sign.
- TR-6: SEO per language. Every translated page needs a title and description in src/i18n/hiSeo.ts and mrSeo.ts, plus a translated heading and static description. Only those pages become indexable. Guides go at /hi/guides/... and /mr/guides/.... hreflang is automatic.
- TR-7: Facts must match. When a feature or limit changes (for example OCR languages), update English, Hindi and Marathi at the same time.
- TR-8: Check layouts with longer Hindi and Marathi text at 320 px width. Any new font must be self-hosted (PRIV-3).
- TR-9: Buttons, hints and error messages are translated too. An English fallback is allowed for now, but a page whose main text is English must not be indexable.
- TR-10: Keep a test that fails when en.ts, hi.ts and mr.ts have different keys.
