#!/usr/bin/env node
// Builds plugins/mark, the copy of the plugin for Claude's plugin directory.
//   node scripts/build-claude-plugin.mjs          rewrite the folder
//   node scripts/build-claude-plugin.mjs --check  fail when it is out of date or holds a file the directory doesn't take
//
// Why a folder: the directory takes only the files Claude itself reads, and this repo also
// needs scripts, workflows and other clients' files. Those clients keep reading the root.
//
// plugins/mark/README.md is written by hand. The rest is
// copied from the root, under the name below. Skill front matter is rewritten as plain lines, because the
// directory takes no `{ }` mappings: name and a quoted description, without Mark's own
// `metadata`. No dependencies.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "plugins/mark");
const README = "README.md";
// The plugin's name in Claude's directory. The root and every other client use "mark".
// Skill commands follow it: /mark:draft becomes /use-mark:draft in this copy.
const NAME = "use-mark";
const check = process.argv.includes("--check");
const read = (p) => readFileSync(join(root, p), "utf8");

const skill = (name) => {
  const m = read(`skills/${name}/SKILL.md`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`skills/${name}/SKILL.md must start with YAML front matter`);
  const value = (key) => m[1].match(new RegExp(`^${key}: (.+)$`, "m"))?.[1].trim();
  const description = value("description");
  if (value("name") !== name || !description) throw new Error(`skills/${name}/SKILL.md needs a one-line name and description`);
  // A JSON string is a valid YAML double-quoted scalar.
  const quoted = /^"/.test(description) ? description : JSON.stringify(description);
  return `---\nname: ${name}\ndescription: ${quoted}\n---\n${m[2].replaceAll("/mark:", `/${NAME}:`)}`;
};

const names = readdirSync(join(root, "skills"), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
const files = new Map([
  [".claude-plugin/plugin.json", read(".claude-plugin/plugin.json").replace('"name": "mark"', `"name": "${NAME}"`)],
  [".mcp.json", read(".mcp.json")],
  ["LICENSE", read("LICENSE")],
  ["assets/logo.svg", read("assets/logo.svg")],
  ...names.map((n) => [`skills/${n}/SKILL.md`, skill(n)]),
]);

const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [relative(out, join(dir, e.name))]))
    : [];

if (!check) {
  for (const f of walk(out)) if (f !== README && !files.has(f)) rmSync(join(out, f));
  for (const [f, text] of files) {
    mkdirSync(dirname(join(out, f)), { recursive: true });
    writeFileSync(join(out, f), text);
  }
}

const errors = [];
const onDisk = walk(out);
for (const [f, text] of files) {
  if (!onDisk.includes(f)) errors.push(`${f}: missing`);
  else if (readFileSync(join(out, f), "utf8") !== text) errors.push(`${f}: out of date`);
}
for (const f of onDisk) if (f !== README && !files.has(f)) errors.push(`${f}: not a file this script writes`);
if (errors.length) errors.push("run: node scripts/build-claude-plugin.mjs");

// The directory's rules for files and front matter, as of 2026-12-28.
let bytes = 0;
for (const f of onDisk) {
  const text = readFileSync(join(out, f), "utf8");
  bytes += Buffer.byteLength(text);
  if (f !== "LICENSE" && ![".md", ".json", ".svg"].includes(extname(f))) errors.push(`${f}: only .md, .json and .svg files are allowed here`);
  if (text.startsWith("#!")) errors.push(`${f}: must not start with #!`);
  if (/\b(npx|bunx|uvx|pipx)\s|\b(curl|wget)\b[^\n]*\|\s*(ba|z)?sh\b/.test(text)) errors.push(`${f}: has a download-and-run command`);
  const front = f.endsWith("SKILL.md") ? text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] : undefined;
  if (front && front.split("\n").some((l) => !/^[a-z-]+: ([\w-]+|"(?:[^"\\]|\\.)*")$/.test(l))) errors.push(`${f}: front matter must be plain "key: value" lines`);
}
if (bytes > 500 * 1024) errors.push(`the folder is ${bytes} bytes (limit 500 KiB)`);
const words = existsSync(join(out, README)) ? readFileSync(join(out, README), "utf8").split(/\s+/).length : 0;
if (words < 40) errors.push(`${README}: needs at least 40 words`);

for (const e of errors) console.error(`✗ plugins/mark: ${e}`);
if (!errors.length) console.log(`✓ plugins/mark (${onDisk.length} files, ${Math.round(bytes / 1024)} KiB)`);
process.exit(errors.length ? 1 : 0);
