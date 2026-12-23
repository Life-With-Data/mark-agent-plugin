#!/usr/bin/env node
// Validates skills/ against the Agent Skills spec and the Mark tool lockfile.
//  - frontmatter: name == folder, [a-z0-9-], ≤64 chars; description 1–1024 chars, no angle brackets
//  - body under 500 lines
//  - every `snake_case` tool reference exists in tools.json (enum values allowlisted below)
// Also checks the JSON manifests parse and agree on name/version/URL, that mcp.json
// carries no keys Agent Plugins 1.0.0 forbids, that the
// Cursor manifest's paths exist, that Cursor rules name only real tools, that the OpenAI
// listing's image paths exist and its review cases name real tools, and that neither Agent
// Plugins manifest carries secrets or server headers. No dependencies.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
