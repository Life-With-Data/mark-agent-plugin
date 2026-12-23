# Submission checklist

Where Mark's plugin and MCP server get listed, and what each listing needs.
**Nothing is submitted without Anthony's explicit OK.** Items marked **TODO(Anthony)** need a decision or an asset from him.

Status (2026-12-23): `tools.json` is 116 tools and the plugin ships 9 skills at v0.2.14. Prod Clerk and the reviewer account (MRK-1004) are done. Open blockers are listed under each directory.

## Shared prerequisites (every listing)
- [ ] MCP server live at `https://app.use-mark.com/mcp` (prod), with OAuth working end to end from Claude, ChatGPT and Cursor.
- [x] Prod Clerk configured to mirror dev (see `clerk-prod-changes.md` in the controller workspace): DCR, CIMD, PKCE, `default_scopes` with `user:org:read`, JWT access tokens, `aud` claim. Decide whether CIMD is open or an allowlist. **TODO(Anthony): approve the prod Clerk changes.**
- [x] Public docs page live: https://docs.use-mark.com/use-mark-from-ai-agents
- [x] **Privacy policy URL.** https://www.use-mark.com/legal/privacy. Terms: https://www.use-mark.com/legal/terms. The policy must cover data accessed through MCP (workspace content, analytics, and what AI clients receive).
- [x] **Security / support contact.** anthony@lifewithdata.org (in `SECURITY.md` and `author.email`).
- [x] **Reviewer test account** (MRK-1004): a production user in the Astroship workspace, role Member, with a password and no MFA. Prod Clerk still offers the email code first, so reviewer instructions must say: enter the email, choose **Use another method**, then **Sign in with your password**. Credentials live in 1Password and go only into a portal's review fields, never into this repo.
- [ ] Logo/icon (square PNG or SVG) and short and long descriptions, approved by Anthony.
- [ ] `tools.json` matches the live server (`mark-mcp tools --expect tools.json` from the test client passes).

## 1. Claude Directory: plugin
Portal: claude.ai/directory/manage (plugin submission). Docs: [pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist.md), [submit](https://claude.com/docs/plugins/submit.md).
- [x] Kebab-case name without reserved words (`claude`, `anthropic`, `official`, `plugin`, `mcp`, `test`): **`mark`**
- [x] `.claude-plugin/plugin.json` with `description`, `version`, `author`, `homepage`, `repository`, `license`
- [x] `.claude-plugin/marketplace.json` (`mark-gtm`); entry name equals the manifest name
- [x] `.mcp.json` remote server with `type: "http"` and an HTTPS URL. It's the **same URL as the connector listing**, so users with both don't get duplicate tools.
- [x] README ≥40 words; LICENSE (MIT)
- [x] No `.DS_Store`, secrets, binaries or files over 256 KiB; fewer than 512 files (CI enforces this)
- [x] `claude plugin validate --strict` passes (CI)
- [x] Repo is public
- [ ] Data-handling answers, privacy policy URL, support contact (TODOs above)
- [ ] Test the install from GitHub in Claude Code (`claude plugin marketplace add Life-With-Data/mark-agent-plugin`, then `claude plugin install mark@mark-gtm`, then `/mcp`), and in Claude Desktop/Cowork where plugins are available
- [ ] Submit. **Anthony's OK required.**

## 2. Claude Directory: connector (the MCP server itself)
Same portal, separate submission. Docs: [review criteria](https://claude.com/docs/connectors/building/review-criteria.md), [authentication](https://claude.com/docs/connectors/building/authentication.md).
- [ ] OAuth 2.1 with PKCE. The PRM (RFC 9728) at `/.well-known/oauth-protected-resource/mcp` lists the Clerk issuer.
- [ ] Callback allowed: `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback` (DCR/CIMD registrations carry these; verify on prod)
- [ ] Every tool has a `title` and explicit `readOnlyHint`/`destructiveHint` (plus `idempotentHint`/`openWorldHint`). Read and write are separate, there's no catch-all tool, names are ≤64 chars, and descriptions contain no injection-style wording. The inventory snapshot test in the mark repo enforces this.
- [ ] Reasonable response sizes (≤~10k tokens) and plain-English errors
- [ ] First-party domain (`app.use-mark.com`) ✅
- [ ] Tested with MCP Inspector and as a custom connector in claude.ai; the box test client transcripts are attached
- [ ] Public docs, privacy policy and reviewer account (see above)
- [ ] Submit. **Anthony's OK required.**

**Open before submitting (audit 2026-12-23):**
- [ ] **Screenshots.** Mark's server draws widgets (`show_post`, `get_calendar`), so the connector form needs 3 to 5 PNG screenshots, at least 1000px wide, cropped to the app response, each with its prompt. None exist. Keep them out of this repo (CI rejects binaries).
- [ ] Declare the allowed link URI `https://app.use-mark.com` (the widgets open links there).
- [ ] Do not enter reviewer credentials in Anthropic's portal. A reviewer asks for them by email if needed.
- [ ] Portal: claude.ai/directory/manage, in the Life With Data org (paid plan, Owner role, GitHub connected with access to this repo). Submit the connector first, then the plugin bundle (repository `Life-With-Data/mark-agent-plugin`, path and branch empty), and pair them.
- Connector listing values: name `Mark`; slug `mark` (permanent); docs `https://docs.use-mark.com/use-mark-from-ai-agents`; privacy `https://www.use-mark.com/legal/privacy`; icon `assets/logo.svg`; authentication is OAuth sign-in, always required, with no Anthropic-held client (CIMD and DCR both work).
- Plugin data-handling answers (draft, Anthony confirms): the plugin stores nothing and runs no code locally; through Mark's MCP server Claude can read and change workspace data the signed-in user can already reach, including members' names, emails and roles. No other destinations. Mark keeps workspace data while the workspace exists and deletes it within 30 days of an admin's request. Not directed at anyone under 16 (the privacy policy's wording).

## 3. Cursor Marketplace
Portal: cursor.com/marketplace/publish (open-source repo, manual review; updates are reviewed too). Docs: [plugins](https://cursor.com/docs/plugins), [plugin reference](https://cursor.com/docs/reference/plugins).
- [x] **Which manifest Cursor reads.** `.cursor-plugin/plugin.json`. Cursor looks for `.cursor-plugin/plugin.json`, then `.claude-plugin/plugin.json`, then `plugin.json`, and uses the first it finds (MRK-1060). It names `skills: "./skills/"`, `rules: "./rules/"` and `mcpServers: "./.mcp.json"`, so Cursor and Claude Code share one MCP config. `.cursor-plugin/marketplace.json` (`mark-gtm`) lists the one plugin for team marketplace import.
- [x] Kebab-case name: **`mark`**. Description, author, homepage, repository, license and version match `.claude-plugin/plugin.json` (`check-skills.mjs` enforces version and name, and that every path in the Cursor manifest exists).
- [x] **Local install tested (2026-10-23, MRK-1060).** With the repo at `~/.cursor/plugins/local/mark`, Cursor loaded the plugin, its skills (8 at the time) and the `mark.mdc` rule, and started the `mark` MCP server from `.mcp.json`, which asked for OAuth. Still to do by hand: Connect, the consent screen, the tool list and one read-only call (see MRK-1060). Re-checked 2026-12-23 at v0.2.13: Cursor's Customize page lists the local plugin with its logo, 9 skills, the `mark` rule and the `mark` server awaiting sign-in.
- [x] Listing assets: logo `assets/logo.svg` (Mark's square icon from the design system brand kit), the description from the manifest, and the README. Cursor doesn't require screenshots. If the form asks, upload them there; CI rejects binary files in this repo.
- [ ] Reviewer test account (shared prerequisite above, MRK-1004).
- [ ] Submit. **Anthony's OK required.**

## 4. OpenAI plugin directory (ChatGPT and Codex)
Portal: OpenAI Platform, Plugins (ZIP upload, automated checks, domain verification, review, then the owner publishes). Docs: [submission](https://developers.openai.com/plugins/deploy/submission), [submission errors](https://developers.openai.com/plugins/deploy/submission-errors), [auth](https://developers.openai.com/plugins/build/auth), [guidelines](https://developers.openai.com/plugins/plugin-guidelines). Tracked in MRK-1061.

**What the package is.** The root Agent Plugins `plugin.json` with OpenAI's listing, review and publication fields under `extensions.com.openai`, root `mcp.json` (the same `https://app.use-mark.com/mcp`), `skills/` and `assets/logo.svg`. With `extensions.com.openai` present, OpenAI ignores `.codex-plugin/`, and the portal generates the Codex files, so one listing covers ChatGPT and Codex. There is no `.codex-plugin/`, no `apps`, no hooks and no screenshots. Mark draws two widgets (a post preview and a calendar) from HTML served by its own MCP server; whether OpenAI wants screenshots for them is unconfirmed.

**Sign-in settings.** The ZIP's `mcp.json` declares `mcpServers.mark.extensions["com.openai"].auth`: `type` `oauth`, Clerk's `authorizationUrl` and `tokenUrl`, and `client.mode` `cimd` (Client ID Metadata Document, the mode ChatGPT picked in the 2026-12-11 connect test). OpenAI requires the block for a new public listing with a remote MCP server, even though Clerk publishes discovery metadata. Without it, the upload fails with `mcp_auth_incomplete`. In CIMD mode, `client` holds only `mode`. `scripts/build-openai-zip.mjs` adds the block when it builds the ZIP. The repo's own `mcp.json` must not carry it: Agent Plugins 1.0.0 allows no extra keys on a server, so with the block Codex CLI and Qwen Code drop the server and awesome-copilot's intake rejects the plugin. `check-skills.mjs` fails if `mcp.json` has it, and CI builds the ZIP and checks the block is inside.

**Setup skill.** `extensions.com.openai.onboardingSkill` is `./skills/get-started/SKILL.md`. ChatGPT runs that skill when the user runs setup. It is a hand edit; the sync job never writes it, and only bumps `version` in the root manifest.

**Build the ZIP** from the repo root. It holds only `plugin.json`, `mcp.json` (with the sign-in block), `skills/` and `assets/`, with no hidden files:
```bash
node scripts/build-openai-zip.mjs
```
OpenAI needs a new semver on every upload. Build from a version that has never been uploaded. The sync job bumps it, or bump it by hand (Release process below). `*.zip` is gitignored.

- [x] Listing fields in `extensions.com.openai.interface`: name, short and long description, developer, category, capabilities, the four HTTPS listing URLs, 3 default prompts, brand color (Navy `#16245A`), `logo` and `composerIcon` (`./assets/logo.svg`).
- [x] `onboardingSkill` is `./skills/get-started/SKILL.md` (hand edit, MRK-1175). `check-skills.mjs` fails if that path does not exist.
- [x] Review cases: 5 positive, 3 negative, every `tools_triggered` name in `tools.json` (`check-skills.mjs` enforces this, and that the image paths exist). Positive cases read or save an idea only, so an `org:member` reviewer can run them without publishing.
- [x] `publication.countries: []` (no country restriction) and `release_notes`.
- [x] No `clientSecret`, `test_credentials`, `reviewer_instructions` or non-empty `headers` in either manifest (`check-skills.mjs` enforces this). Reviewer credentials go only in the portal's **Review details**.
- [ ] ChatGPT custom MCP server connect test (Plugins → + → Add custom MCP server → OAuth): Clerk sign-in, workspace picker, tool list, one read-only call, still connected after the access token expires, and with a Business, Enterprise or Edu account a confirmed approval that shows "via" ChatGPT's client name. Evidence goes on MRK-1061.
- [ ] Demo recording URL (`review.demo_recording_url`): required for review. Not recorded yet. Record the 5 positive cases in the reviewer workspace, and mention the get-started setup skill (workspace name, what setup is left, and one skill to try next). Then add the URL here or in the portal.
- [ ] Reviewer account: MRK-1004's production user in the Astroship workspace, as `org:member`, with no MFA, email codes or magic links. Submission waits until MRK-1004 is Done.
- [ ] Domain verification: `https://app.use-mark.com/.well-known/openai-apps-challenge` must return the portal's token as plain text. That route lands in the mark repo only once Anthony has the token.
- [ ] Upload, automated checks with no blocking findings, submit. **Anthony's OK required** for each step, and again before publishing.

**Open before submitting (audit 2026-12-23):**
- [ ] **Commerce rule.** OpenAI's guidelines bar plugins from linking to checkout or upgrade flows. `create_billing_link` returns Stripe Checkout links and `get_plan_usage` returns `upgradeUrl`. Needs a product decision (for example, hide these from ChatGPT's client) before review.
- [ ] **Review cases 1 and 2** need posts waiting for review in Astroship. Its review queue was empty on 2026-12-23.
- [ ] **Destructive hints.** 49 write tools have `destructiveHint: false`. OpenAI counts overwrites and sends as destructive, so `submit_post`, `edit_published_post` and `send_setup_checklist` are likely flags. The fix is in Mark's tool inventory, not here.
- [ ] Identity verification was in review on 2026-12-11.
- Reviewer instructions (no credentials): "Login URL: https://app.use-mark.com/sign-in. Enter the test email, choose 'Use another method', then 'Sign in with your password'. No email code, MFA or magic link is needed. The account is a Member of one demo workspace, Astroship. When connecting Mark in ChatGPT, sign in the same way, keep Astroship selected on the consent screen and click Allow. A Member can read everything and save drafts and ideas, and cannot approve posts."

## 5. Other directories (later)
- [ ] **Grok Bot** (Cursor's agent under the Grok brand): its catalog is the Cursor Marketplace, and it reads `.cursor-plugin/plugin.json` first. Listing goes through grok.com/marketplace/submit-a-plugin (checkboxes for Grok Bot and Cursor; submitting accepts the Cursor Marketplace Publisher Terms). **Anthony's OK required.** Until then, users add a custom connector.
- [ ] **`grok` CLI:** `.grok-plugin/marketplace.json` makes this repo a Grok marketplace. The CLI's public catalog is the GitHub repo `xai-org/plugin-marketplace`; listing is a pull request there. **Anthony's OK required.**
- [ ] **grok.com connectors:** custom connectors work today. xAI takes no third-party submissions yet.
- [ ] **Muse Connector Platform** (platform.muse.ai, MRK-1140): accepts an existing remote MCP server with up to 200 tools. Needs business verification, privacy and terms URLs, support and security contacts, a Read / Write / Sensitive-write label per tool, and a test account with no email codes or MFA. The form is behind a login. Meta's terms carry an uncapped developer indemnity. **Anthony's OK required.**
- [x] **Agent Plugins** (agent-plugins.org): there is no central registry; listing is per client. Stay on schema 1.0.0: Codex CLI and Hermes reject 1.1.0 (published 2026-12-16). Installs tested 2026-12-23 at v0.2.13 with 9 skills and the MCP server: Codex CLI, GitHub Copilot CLI, Qwen Code, OpenClaw, Grok CLI, Gemini CLI, Factory Droid and Claude Code. When Codex and Hermes accept 1.1.0, bump both `$schema` values and add `displayName`, `privacyPolicyUrl` and `termsOfServiceUrl`.
- [x] **Gemini CLI gallery** (geminicli.com/extensions): `gemini-extension.json` is at the root and passes `gemini extensions validate` (CI). The GitHub topic `gemini-cli-extension` is on this repo (2026-12-23); the gallery crawls daily.
- [ ] **GitHub Copilot CLI and VS Code** (`github/awesome-copilot`, the default marketplace): filed as github/awesome-copilot#7464 through its external-plugin issue form, with a release tag and its full commit SHA. Its intake checks `mcp.json` against Agent Plugins 1.0.0 with no exceptions. After a fix, push a new tag, update the ref, SHA and version in the issue, and comment `/rerun-intake`.
- [ ] **Kiro powers** (kiro.dev/powers/submit) and **Antigravity** (partner intake form): both read the root `plugin.json`. Run `agy plugin validate .` before the Antigravity form.
- [ ] **Skills directories** (`npx skills` / skills.sh): works from GitHub without a listing.

## Release process
1. Bump `version` in all six manifests: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` (plugin entry and metadata), `plugin.json`, `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json` (plugin entry) and `gemini-extension.json`. Mark's sync job does this after each production deploy.
2. Update `tools.json` if the server's tools changed. `node scripts/check-skills.mjs` must pass.
3. Tag `vX.Y.Z`. awesome-copilot reviews a tag and its commit SHA, so a listed version needs one.
