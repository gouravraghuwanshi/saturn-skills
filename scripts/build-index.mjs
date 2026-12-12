// Builds index.json from skills/*/SKILL.md (run by the GitHub Action on every push).
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = "skills";
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : [p];
});
const front = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (m) for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w[\w-]*):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  return out;
};
const skills = readdirSync(root).filter((d) => statSync(join(root, d)).isDirectory()).sort().flatMap((dir) => {
  const md = join(root, dir, "SKILL.md");
  let meta;
  try { meta = front(readFileSync(md, "utf8")); } catch { return []; }
  if (!meta.description) { console.warn(`skip ${dir}: no description`); return []; }
  return [{
    name: dir,
    description: meta.description,
    version: meta.version || "1.0.0",
    files: files(join(root, dir)).map((f) => relative(join(root, dir), f)).sort(),
  }];
});
writeFileSync("index.json", JSON.stringify({ skills }, null, 1) + "\n");
console.log(`${skills.length} skills`);
