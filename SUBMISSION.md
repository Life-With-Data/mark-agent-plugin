# Submission checklist

Where Mark's plugin and MCP server get listed, and what each listing needs.
**Nothing is submitted without Anthony's explicit OK.** Items marked **TODO(Anthony)** need a decision or an asset from him.

Tick a box only with the date and where the evidence is. Don't write tool counts or versions into a status line; they change on every deploy.

## Shared prerequisites (every listing)
- [x] MCP server live at `https://app.use-mark.com/mcp`. OAuth on production is recorded for Claude Code, claude.ai, Cursor and a test client (2026-12-11, mark repo, `docs/operations/14-mcp-server.md`). ChatGPT's connect test is in section 4.
- [x] Prod Clerk mirrors dev: DCR, CIMD, PKCE, `default_scopes` with `user:org:read`, JWT access tokens, `aud` claim. claude.ai and Claude Code both signed in on production through CIMD (2026-12-11).
- [x] Docs: https://docs.use-mark.com/use-mark-from-ai-agents
- [x] Privacy: https://www.use-mark.com/legal/privacy, with an AI agents and MCP section. Terms: https://www.use-mark.com/legal/terms. Support: https://www.use-mark.com/support. Anthony approved the published pages on 2026-12-23 (MRK-1614).
- [x] Reviewer account (MRK-1004): a production user in Astroship, role Member, with a password and no MFA. Clerk offers the email code first, so reviewers enter the email, choose **Use another method**, then **Sign in with your password**. Credentials live in 1Password, never in this repo. Anthropic asks for them by email; other portals have a review field.
- [ ] **Reviewer workspace content.** Since 2026-12-28 Astroship shows a made-up company, Brindlemoor Studio (websites for local trades), with a brand profile, personas, pillars, claims, ideas, keywords, three posts in review and two LinkedIn drafts. The earlier outside brand and 25 test posts are gone. What's left of them is retired claims and old AI answer checks, which Mark keeps as history. **TODO(Anthony):** confirm the four sections on the Brand page. A member can draft them, and `check_brand_fit` waits for a person to confirm.
- [x] Logo: `assets/logo.svg` (square SVG).
- [x] `tools.json` matches the live server. 2026-12-28: the 115 names the production connector lists are the 115 here.

## 1. Claude Directory: connector (submit first)
Portal: [claude.ai/directory/manage](https://claude.ai/directory/manage), **Submit new** → **MCP connector**, in the Life With Data org (paid plan, Owner role). Docs, last read 2026-12-28: [submit](https://claude.com/docs/connectors/building/submission.md), [review criteria](https://claude.com/docs/connectors/building/review-criteria.md), [authentication](https://claude.com/docs/connectors/building/authentication.md), [statuses](https://claude.com/docs/directory/submission-status.md).

Anthropic scans the submission and by default approves it as a **Community** connector. It isn't live until someone in the org selects **Publish**. Anthropic picks some listings for Verified review on its own. A reviewer then tests every tool and emails for test access.

**Answers for each portal step**

| Step | Answer |
| --- | --- |
| Connection | `https://app.use-mark.com/mcp`, one URL for every user |
| Name | Mark |
| Slug | `mark` (permanent once published) |
| One-liner (200 max) | Plan, draft, review and approve your company's posts, and see how your business shows up in search and AI answers. |
| Categories | Marketing first, then the closest of productivity, content and analytics the portal offers |
| Documentation | https://docs.use-mark.com/use-mark-from-ai-agents |
| Privacy | https://www.use-mark.com/legal/privacy |
| Support | support@use-mark.com |
| Icon | `assets/logo.svg` |
| Reads or writes | Both |
| Before connecting | A Mark account with an active plan or trial, and membership of the workspace you pick |
| Company | Life With Data, https://www.use-mark.com |
| Authentication | Always required. OAuth. No client held by Anthropic (CIMD and DCR both work) |
| Allowed link URIs | `https://app.use-mark.com`. A website post's draft link goes to the customer's own site, so Claude still asks before opening that one |
| Underlying API | Our own |
| Personal health data / sponsored content | No / No |
| Credentials | None in the portal |

**Description (2,000 max)**

> Mark helps small business owners and operators run their marketing with AI. This connector lets Claude work in your Mark workspace as you, with the permissions you already have.
>
> What you can ask Claude to do:
> - Show what's waiting for your review, preview a post the way its channel shows it, then approve it, ask for changes or reject it.
> - Plan the week. Claude reads your content calendar, drafts posts from your brand rules and confirmed claims, and sends them to review.
> - Check results: Search Console clicks, keyword rankings, site audits and post metrics.
> - See how often ChatGPT, Gemini, Google AI Overview, Google AI Mode, Claude and Perplexity name your business or cite your pages, next to the competitors you track.
> - Research keywords and save the ones worth targeting.
>
> Approving a post publishes it at its scheduled time. Approving and deleting are marked as destructive so Claude can ask you first. Every change shows in Mark's review history under your name, with the app it came through.
>
> You need a Mark account with an active plan or trial, and you pick one workspace when you connect. Keyword research, rank checks and new site audits count toward your plan's limits. Ads management and email campaigns are on Mark's roadmap and aren't available yet.

**Use cases**
1. "What's waiting for my review in Mark? Show me the first one."
2. "Plan next week's LinkedIn posts from our pillars."
3. "What changed in search last month, and what should we fix first?"
4. "How often do AI assistants name my business when buyers ask questions?"

**Screenshots (required, because Mark draws widgets)**
- [ ] 3 to 5 PNGs, at least 1000px wide, cropped to Mark's widget with no prompt in the image. Paste each prompt separately. Keep them out of this repo (CI rejects binaries). Take them in claude.ai from the cleaned-up reviewer workspace:

| # | Prompt | Shows |
| --- | --- | --- |
| 1 | Show me the X post that's waiting for my review. | Post preview with Approve, Request changes and Reject |
| 2 | What's on my content calendar for the week of February 15? | Calendar with three posts and open slots |
| 3 | Show me the LinkedIn draft about quote requests. | Preview with an image |
| 4 | Let's review the blog post about what a plumber's website costs. | Long-form preview with the checks to look at |

**Checks**
- [x] Every tool has a `title` and explicit `readOnlyHint` and `destructiveHint`; names are 64 characters or fewer; reads and writes are separate tools; no catch-all tool (`tools.json`, 2026-12-28).
- [x] No checkout or billing link. `create_billing_link` was removed (MRK-1061).
- [x] All 50 read-only tools called on production, 2026-12-28 (Agent Leverage): 46 answered, 3 said which account to connect first (Pinterest, YouTube, CMS), 1 was too large.
- [ ] **Response size.** `get_site_audit` returned 106,000 characters for a 50-page site, and `get_brand_context` 350,000 for a workspace with 570 claims. The policy asks for responses sized to the task.
- [ ] **Read-only hints.** `check_site_readiness`, `check_ai_assistant_tracking` and a refresh in `suggest_competitors` save data but say read-only (audit in MRK-1166).
- [ ] The 65 write tools, run by a person or agent. **Test & launch** asks for confirmation that every tool was run. 2026-12-28, on Astroship as the Member reviewer account: 49 worked, and 13 refused with a clear reason because they need an admin, a connected account or a live post (`approve_posts`, `unpublish_post`, `edit_published_post`, `record_post_published`, `resolve_external_post`, `resolve_cms_conflict`, `send_cms_preview`, `start_page_edit`, `set_pinterest_board`, `set_workspace_timezone`, `update_website_cms`, `update_connection_settings`, `dismiss_ai_crawler_404`). Not run: `disconnect_connection`, `send_setup_checklist` (emails members) and `submit_urls_to_indexnow` (tells search engines). Those 16 need an admin run in a workspace with a CMS and accounts connected.
- [ ] Post preview and calendar seen in claude.ai and Claude Desktop (MRK-1616).
- [ ] Seven policy acknowledgements and **Submit**. **Anthony only.**

## 2. Claude Directory: plugin (submit second, then pair)
Same portal, **Submit new** → **Plugin bundle**. Docs, last read 2026-12-28: [checklist](https://claude.com/docs/plugins/pre-submission-checklist.md), [submit](https://claude.com/docs/plugins/submit.md).

| Step | Answer |
| --- | --- |
| Repository | `Life-With-Data/mark-agent-plugin`, path and branch empty (follows `main`) |
| GitHub | Connect the GitHub account to claude.ai in the Life With Data org; it must be able to push here |
| Reads or stores personal data | Yes, through its connector: workspace members' names, emails and roles, and whatever the workspace holds. The plugin itself stores nothing |
| Sends data anywhere else | Yes, in one case: a file the user asks to add goes to a one-hour signed address in Mark's file storage on Vercel. Everything else goes to the Mark connector |
| Retention | Mark keeps workspace data while the workspace exists and deletes it within 30 days of an admin's request |
| For people under 18 | No. Mark is for businesses |
| New versions | **GitHub push webhook** (needs repo admin) |
| Auto-publish | Leave off for the first version, then decide |

- [x] Name `mark`, `displayName` Mark, description, version, author, license, README over 40 words, `.mcp.json` over `https` on the same URL as the connector.
- [x] `claude plugin validate` passes, its directory checks included (Claude Code 2.1.358, 2026-12-28).
- [x] The README says what the plugin runs, reads and sends (the security scan looks for undisclosed destinations).
- [x] Clean install from the public marketplace in an empty Claude Code profile (2.1.358, v0.2.15, 2026-12-28): installed, `claude plugin details mark` listed 10 skills and the `mark` server, then uninstalled. Sign-in wasn't part of this run.
- [ ] The portal's own **Validate** passes. It checks things the command doesn't, such as whether the name `mark` is taken or looks like another listing. If it is, we choose a new name before anything else.
- [ ] Four acknowledgements and **Submit**. **Anthony only.** Pair it with the connector.

**After approval:** select **Publish** on each, record the listing URLs on MRK-1136, and switch the docs to the directory install. From then on every merge to `main` here is scanned as a new version. A tool added or renamed on the server also needs a listing edit.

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
- [x] Reviewer account: MRK-1004's production user in the Astroship workspace, as `org:member`, with no MFA, email codes or magic links.
- [ ] Domain verification: `https://app.use-mark.com/.well-known/openai-apps-challenge` must return the portal's token as plain text. That route lands in the mark repo only once Anthony has the token.
- [ ] Upload, automated checks with no blocking findings, submit. **Anthony's OK required** for each step, and again before publishing.

**Open before submitting (audit 2026-12-23):**
- [x] **Commerce rule.** OpenAI bars links to checkout or upgrade flows. `create_billing_link` is gone from the server and `get_plan_usage` no longer returns an upgrade URL (MRK-1061; mark repo runbook and `tools.json`, checked 2026-12-28).
- [x] **Review cases 1 and 2** need posts waiting for review in Astroship. It has three: an X post, a blog post and a LinkedIn article, dated February 16 to 18, 2027 (2026-12-28). Move the dates on if review runs past then.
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
