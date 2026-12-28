const fs = require("fs");

const docContent = fs.readFileSync("docs/translations/smart-drop.md", "utf8");
const lines = docContent.split("\n");
const smartDropHi = {};
const smartDropMr = {};
const quickActionsHi = {};
const quickActionsMr = {};

lines.forEach(line => {
  if (line.startsWith("| `")) {
    const parts = line.split("|").map(p => p.trim());
    if (parts.length >= 5) {
      const key = parts[1].replace(/`/g, "");
      const hi = parts[3].replace(/`/g, "");
      const mr = parts[4].replace(/`/g, "");
      if (key.startsWith("smartDrop.") || key.startsWith("toolPicker.")) {
        smartDropHi[key] = hi;
        smartDropMr[key] = mr;
      } else if (key.startsWith("quickActions.")) {
        quickActionsHi[key] = hi;
        quickActionsMr[key] = mr;
      }
    }
  }
});

function writeObjectFile(filepath, exportName, obj) {
  let lines = [`import type { TranslationKey } from '../../en';`, ``, `export const ${exportName} = {`];
  for (const [k, v] of Object.entries(obj)) {
    lines.push(`  ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
  }
  lines.push(`} as const;`);
  fs.writeFileSync(filepath, lines.join("\n"), "utf8");
}

writeObjectFile("src/i18n/dicts/hi/smartDrop.ts", "hiSmartDrop", smartDropHi);
writeObjectFile("src/i18n/dicts/mr/smartDrop.ts", "mrSmartDrop", smartDropMr);
writeObjectFile("src/i18n/dicts/hi/quickActions.ts", "hiQuickActions", quickActionsHi);
writeObjectFile("src/i18n/dicts/mr/quickActions.ts", "mrQuickActions", quickActionsMr);
console.log("Generated smartDrop and quickActions successfully.");
