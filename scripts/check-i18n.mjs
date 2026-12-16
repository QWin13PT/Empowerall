import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const messagesDir = resolve(root, "messages");

function flatten(value, prefix = "") {
  /** @type {string[]} */
  const keys = [];

  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, nested] of Object.entries(value)) {
      const path = prefix ? `${prefix}.${key}` : key;
      keys.push(...flatten(nested, path));
    }
    return keys;
  }

  keys.push(prefix);
  return keys;
}

const enKeys = new Set(flatten(require(resolve(messagesDir, "en.json"))));
const others = readdirSync(messagesDir).filter(
  (file) => file.endsWith(".json") && file !== "en.json",
);

let failed = false;

for (const file of others) {
  const keys = new Set(flatten(require(resolve(messagesDir, file))));
  const missing = [...enKeys].filter((key) => !keys.has(key));
  const extra = [...keys].filter((key) => !enKeys.has(key));

  if (missing.length > 0) {
    failed = true;
    console.error(`Missing in ${file}:`);
    for (const key of missing) console.error(`  - ${key}`);
  }
  if (extra.length > 0) {
    failed = true;
    console.error(`Extra in ${file}:`);
    for (const key of extra) console.error(`  - ${key}`);
  }
}

if (failed) {
  process.exit(1);
}

console.log(
  `i18n check passed (${enKeys.size} keys, ${others.length} other locale file(s)).`,
);
