export const DEFAULT_MARKDOWN_FILENAME = 'markdown-document';

export const SAMPLE_MARKDOWN = `# Project Summary

Write or paste **Markdown** here and export it as a clean PDF using *pdf-lib*—completely in your browser.

## Highlights

- **Headings** (H1 through H6)
- *Italic*, **bold**, and ***bold italic*** text
- Ordered and unordered lists
- Inline \`code\` and fenced code blocks
- Clickable [links](https://example.com)

### Steps

1. Paste Markdown or upload a \`.md\` file
2. Check the live preview
3. Click **Export PDF**

> Note: Basic layout is used so output stays fast and lightweight with zero uploads.

\`\`\`js
function greet(name) {
  return "Hello, " + name + "!";
}
\`\`\`

---

Thank you for using Private Toolkit.`;

export function getMarkdownBaseFilename(filename: string): string {
  return filename.replace(/\.(md|markdown|txt)$/i, '').trim() || DEFAULT_MARKDOWN_FILENAME;
}
