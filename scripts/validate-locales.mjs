#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.join(__dirname, "..", "locales");

function flatten(obj, prefix = "") {
  const keys = [];
  for (const key of Object.keys(obj)) {
    const full = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...flatten(value, full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

const en = JSON.parse(fs.readFileSync(path.join(localesDir, "en.json"), "utf8"));
const enKeys = new Set(flatten(en));
let failed = false;

for (const file of fs.readdirSync(localesDir).sort()) {
  if (!file.endsWith(".json") || file === "en.json") continue;

  const locale = JSON.parse(fs.readFileSync(path.join(localesDir, file), "utf8"));
  const localeKeys = new Set(flatten(locale));
  const missing = [...enKeys].filter((key) => !localeKeys.has(key));

  if (missing.length > 0) {
    failed = true;
    console.error(`${file}: missing ${missing.length} keys`);
    missing.slice(0, 5).forEach((key) => console.error(`  - ${key}`));
    if (missing.length > 5) console.error(`  ... and ${missing.length - 5} more`);
  } else {
    console.log(`${file}: ok`);
  }
}

if (failed) {
  process.exit(1);
}

console.log(`\nAll locale files match en.json (${enKeys.size} keys).`);
