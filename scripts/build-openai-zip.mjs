#!/usr/bin/env node
// Builds mark-<version>.zip for the OpenAI plugin portal (ChatGPT and Codex).
// The ZIP holds plugin.json, mcp.json, skills/ and assets/, with no hidden files.
// Its mcp.json is the repo's plus the sign-in block OpenAI requires
// (mcp_auth_incomplete without it). The block is added here and not kept in the
// repo's mcp.json, because Agent Plugins 1.0.0 allows no extra keys on a server:
// with it, Codex CLI and Qwen Code drop the server and awesome-copilot rejects the plugin.
// Needs the `zip` command. No dependencies.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
// In CIMD mode, client holds only mode. If Clerk's domain moves, change it here.
const OPENAI_AUTH = {
  type: "oauth",
  authorizationUrl: "https://clerk.use-mark.com/oauth/authorize",
  tokenUrl: "https://clerk.use-mark.com/oauth/token",
  client: { mode: "cimd" },
};

execFileSync("node", [join(root, "scripts/check-skills.mjs")], { stdio: "inherit" });

// Only committed files go in the ZIP: zip follows symlinks and would pack stray or ignored files.
const stray = execFileSync("git", ["status", "--porcelain", "--ignored", "--", "plugin.json", "mcp.json", "skills", "assets"], { cwd: root, encoding: "utf8" })
  .split("\n").filter((l) => l && !l.endsWith(".DS_Store"));
if (stray.length) {
  console.error(`Uncommitted or ignored files would enter the ZIP:\n${stray.join("\n")}`);
  process.exit(1);
}

const { version } = JSON.parse(readFileSync(join(root, "plugin.json"), "utf8"));
const mcp = JSON.parse(readFileSync(join(root, "mcp.json"), "utf8"));
mcp.mcpServers.mark.extensions = { "com.openai": { auth: OPENAI_AUTH } };

const stage = mkdtempSync(join(tmpdir(), "mark-openai-"));
try {
  cpSync(join(root, "plugin.json"), join(stage, "plugin.json"));
  cpSync(join(root, "skills"), join(stage, "skills"), { recursive: true });
  cpSync(join(root, "assets"), join(stage, "assets"), { recursive: true });
  writeFileSync(join(stage, "mcp.json"), `${JSON.stringify(mcp, null, 2)}\n`);
  const out = join(root, `mark-${version}.zip`);
  rmSync(out, { force: true });
  execFileSync("zip", ["-qrX", out, "plugin.json", "mcp.json", "skills", "assets", "-x", ".*", "*/.*"], { cwd: stage, stdio: "inherit" });
  execFileSync("unzip", ["-l", out], { stdio: "inherit" });
  console.log(`Built ${out}`);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
