#!/usr/bin/env node
/**
 * Merge en.json structure into every locale file.
 * Existing translations are preserved; missing keys fall back to English.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.join(__dirname, "..", "locales");

function deepMerge(base, override) {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    const baseValue = base[key];
    const overrideValue = override[key];
    if (
      overrideValue &&
      typeof overrideValue === "object" &&
      !Array.isArray(overrideValue) &&
      baseValue &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue)
    ) {
      result[key] = deepMerge(baseValue, overrideValue);
    } else if (overrideValue !== undefined) {
      result[key] = overrideValue;
    }
  }
  return result;
}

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
const enKeyCount = flatten(en).length;

for (const file of fs.readdirSync(localesDir).sort()) {
  if (!file.endsWith(".json") || file === "en.json") continue;

  const filePath = path.join(localesDir, file);
  const localeMessages = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const merged = deepMerge(en, localeMessages);
  fs.writeFileSync(filePath, `${JSON.stringify(merged, null, 2)}\n`);

  const mergedCount = flatten(merged).length;
  console.log(`${file}: ${mergedCount} keys (${mergedCount === enKeyCount ? "ok" : "mismatch"})`);
}

console.log(`\nSynced ${enKeyCount} keys from en.json into all locale files.`);
