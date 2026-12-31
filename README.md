# Mark for AI agents

Connect Claude, ChatGPT, Grok, Cursor, VS Code, Codex, Windsurf and other AI agents to your [Mark](https://www.use-mark.com) workspace. From your agent you can plan and draft posts, send them to review, approve what's waiting on you, check how content and search are performing, see how AI assistants find you, and research keywords. The agent acts as you, in the one workspace you pick when you sign in.

This repo is:
- **the `mark` plugin:** Mark's MCP server plus its skills, for Claude Code, Claude, ChatGPT, Cursor, VS Code, GitHub Copilot CLI, Codex, Gemini CLI, Factory Droid, Grok and other clients that read Claude, Cursor, Gemini or [Agent Plugins](https://agent-plugins.org) manifests;
- **the `mark-gtm` marketplace** that lists it.

The Mark MCP server (`https://app.use-mark.com/mcp`) is live. **116 tools.** Sign in, pick a workspace, click Allow.

Full guide: **[Use Mark from AI agents](https://docs.use-mark.com/use-mark-from-ai-agents)**

## Skills

The skill list, what each one does and example prompts: **[Add Mark skills and the plugin](https://docs.use-mark.com/skills-and-plugin)**.

Skills are authored in [Life-With-Data/mark](https://github.com/Life-With-Data/mark) (`apps/app/plugin/skills`) and synced here with a version bump after each Mark release. Edit them there, not here.

Every skill stops at explicit checkpoints before it creates, sends, spends credit or approves anything. In Claude Code they run as `/mark:plan-week` and so on, or trigger automatically from what you ask.

## Tools

116 tools on the live server (`tools.json`), in these groups:

- Workspace and brand
- Claims and sources
- Posts, review, and calendar
- Assets
- Performance
- Keywords and competitors
- Websites and site health
- AI visibility
- Connections

Each tool, with read-only and write marked: **[Tool reference](https://docs.use-mark.com/tool-reference)**.

## Install

Server URL for every client: `https://app.use-mark.com/mcp`. On first use you sign in to Mark, **choose a workspace**, and click **Allow**. There are no API keys.

### Claude Code: plugin (MCP + skills)
```bash
claude plugin marketplace add Life-With-Data/mark-agent-plugin
claude plugin install mark@mark-gtm
```
Then run `/mcp`, select **mark**, and choose **Authenticate**. MCP only: `claude mcp add --transport http mark https://app.use-mark.com/mcp`.

### Claude (claude.ai, Claude Desktop)
Go to **Settings → Connectors → Add custom connector**, name it `Mark`, paste the URL, choose **Connect**, sign in, and pick your workspace. On Team and Enterprise plans an owner adds it under organization connectors. On plans with plugins, you can add this repo as a plugin marketplace instead to get the skills too.

### ChatGPT
Until Mark is listed in ChatGPT's plugin directory, add it as a custom MCP server. Go to **Plugins**, choose **+**, then **Add custom MCP server**. Paste the URL, choose **OAuth**, sign in to Mark, pick your workspace, and choose **Create as a plugin**. Full tool access (drafting, approving and other changes) needs a ChatGPT Business, Enterprise or Edu workspace on the web. On Business, only admins and owners can add a custom MCP server.

### Grok (grok.com)
Go to **grok.com/connectors → New Connector → Custom**, paste the URL, and sign in. On Business and Enterprise, an admin provisions the connector in the xAI console first.

### Grok Bot
Until Mark is listed in the Grok plugin marketplace, add it as a custom connector. Open **Connect apps**, choose **Add a custom connector**, then **Remote HTTPS**, and paste the URL. Or tell your bot: *"Add a custom MCP server called mark at https://app.use-mark.com/mcp"*. Click **Authorize** on the connect card and pick your workspace. A custom connector adds the MCP server only. For the skills too, a team admin can import this repo as a Team Marketplace (**Dashboard → Plugins & MCPs**). On some plans an admin must allow the connector first.

### Cursor: plugin (MCP + skills)
Until Mark is listed in the Cursor Marketplace, install the plugin as a local plugin:
```bash
git clone https://github.com/Life-With-Data/mark-agent-plugin ~/.cursor/plugins/local/mark
```
Restart Cursor (or run **Developer: Reload Window**). Then open **Customize**, find **mark** under **MCPs**, choose **Sign In**, and pick your workspace. The plugin adds the skills and a rule that tells Cursor's agent when to use Mark. To update, run `git pull` in that folder.

### Cursor: MCP only
[**Add to Cursor**](https://cursor.com/en/install-mcp?name=mark&config=eyJ1cmwiOiJodHRwczovL2FwcC51c2UtbWFyay5jb20vbWNwIn0%3D), or add this to `~/.cursor/mcp.json`:
```json
{ "mcpServers": { "mark": { "url": "https://app.use-mark.com/mcp" } } }
```
Then open **Customize**, find **mark** under **MCPs**, and choose **Sign In**. This gives the tools without the skills. For the skills, use the plugin above or [Skills only](#skills-only-any-agent) below.

### VS Code (GitHub Copilot): plugin (MCP + skills)
Run **Chat: Install Plugin from Source** from the Command Palette and paste `https://github.com/Life-With-Data/mark-agent-plugin`. Agent plugins need `chat.plugins.enabled` switched on. Start the **mark** server when VS Code asks, then sign in and pick your workspace.

### GitHub Copilot CLI: plugin (MCP + skills)
```bash
copilot plugin marketplace add Life-With-Data/mark-agent-plugin
copilot plugin install mark@mark-gtm
```
Then run `/mcp` in a session and sign in when prompted. To update, run `copilot plugin update mark`.

### VS Code (GitHub Copilot): MCP only
[**Install in VS Code**](https://vscode.dev/redirect/mcp/install?name=mark&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.use-mark.com%2Fmcp%22%7D), or add this to `.vscode/mcp.json`:
```json
{ "servers": { "mark": { "type": "http", "url": "https://app.use-mark.com/mcp" } } }
```
Choose **Start** above the server entry, then sign in.

### Codex CLI: plugin (MCP + skills)
```bash
codex plugin marketplace add Life-With-Data/mark-agent-plugin
codex plugin add mark@mark-gtm
codex mcp login mark
```
To update, run `codex plugin marketplace upgrade mark-gtm`. The Codex IDE extension doesn't load plugins; use the MCP-only steps below.

### Codex (CLI, IDE extension, app): MCP only
```bash
codex mcp add mark --url https://app.use-mark.com/mcp
codex mcp login mark
```
Or add this to `~/.codex/config.toml`:
```toml
[mcp_servers.mark]
url = "https://app.use-mark.com/mcp"
```

### Gemini CLI: extension (MCP + skills)
```bash
gemini extensions install https://github.com/Life-With-Data/mark-agent-plugin --auto-update
```
Then start `gemini` and run `/mcp auth mark`. Sign in and pick your workspace. To update by hand, run `gemini extensions update mark`.

### Factory Droid: plugin (MCP + skills)
```bash
droid plugin marketplace add https://github.com/Life-With-Data/mark-agent-plugin
droid plugin install mark@mark-agent-plugin --scope user
```
Then start `droid`, run `/mcp`, and authenticate **mark**.

### Grok Build: plugin (MCP + skills)
```bash
grok plugin install Life-With-Data/mark-agent-plugin --trust
```
Sign in to **mark** when Grok asks. To update, run `grok plugin update mark`. This repo is also a Grok marketplace: `grok plugin marketplace add Life-With-Data/mark-agent-plugin`, then `grok plugin install mark --trust`.

### Hermes Agent
```bash
hermes mcp add mark --url https://app.use-mark.com/mcp --auth oauth
```
For the skills, see [Skills only](#skills-only-any-agent).

### Windsurf
Add this to `~/.codeium/windsurf/mcp_config.json`, then refresh the MCP panel and sign in:
```json
{ "mcpServers": { "mark": { "serverUrl": "https://app.use-mark.com/mcp" } } }
```

### Muse (Meta)
Mark isn't listed on the [Muse Connector Platform](https://platform.muse.ai/docs) yet. **Muse Code** supports remote MCP servers: in `~/.config/muse/settings.json` (which needs `"schema_version": 1`), add an `mcp_servers` entry named `mark` with transport `streamable_http` and the URL above, then run `muse mcp login mark`.

### Other MCP clients
Any client that supports remote MCP over streamable HTTP with OAuth works with the URL above.

### Skills only (any agent)
```bash
npx skills add Life-With-Data/mark-agent-plugin
```
The skills need the Mark MCP connection above to do anything.

## Safety

- **Your permissions, one workspace.** The agent can do what you can do in Mark's UI, in the workspace you chose at sign-in, and nothing else. To switch workspaces, reconnect. If you leave the workspace or are removed from it, access stops within 30 seconds.
- **Consequential tools are marked.** Approving a post (approved posts publish at their scheduled time), deleting and paid lookups are annotated as destructive or open-world, so your client asks before running them. Approvals must name the exact revision the agent read. If the post changed since, Mark refuses.
- **Everything is attributed.** Actions show in Mark's review history as yours, "via ‹agent›".
- **Skills add checkpoints.** They ask before drafting, sending to review, spending credit or approving.

## What the plugin runs, reads and sends

- **Runs:** nothing on your machine by itself. The plugin has no hooks, scripts or local server. The `scripts/` folder is for this repo's checks and never loads in your agent.
- **Connects to:** `https://app.use-mark.com/mcp`, and nothing else. Your agent sends Mark what each tool call contains, such as a draft post, a search or a brand rule.
- **Reads locally:** only the **brand-interview** skill reads files on your machine, in the folder you run it from: `AGENTS.md`, `CLAUDE.md`, `README.md`, the markdown in `context/`, markdown about positioning, brand, voice or style in `docs/`, and any other file you name. It never reads `.env` files, and it shows you each value and asks before it saves one to Mark.
- **Uploads:** when you ask to add an image, video or PDF from your machine, the agent sends that one file with `curl` to a signed address Mark gives it, in Mark's private file storage on Vercel. The address works for one hour.
- **Stores:** nothing on your machine. Mark keeps workspace data under its [privacy policy](https://www.use-mark.com/legal/privacy).

## Repository layout

```
.claude-plugin/plugin.json       Claude plugin manifest (name: mark)
.claude-plugin/marketplace.json  Claude marketplace (name: mark-gtm)
.cursor-plugin/plugin.json       Cursor plugin manifest (name: mark)
.cursor-plugin/marketplace.json  Cursor marketplace (name: mark-gtm)
.mcp.json                        MCP config for Claude and Cursor (remote HTTP)
gemini-extension.json            Gemini CLI extension manifest (name: mark)
plugin.json, mcp.json            Agent Plugins 1.0 manifests (same plugin, other clients);
                                 plugin.json's extensions.com.openai is the ChatGPT/Codex listing;
                                 mcp.json stays plain 1.0.0 (no extensions on the server)
skills/<name>/SKILL.md           The skills (Agent Skills format), synced from Mark
rules/mark.mdc                   Cursor rule: when to use Mark (agent-requested)
assets/logo.svg                  Plugin logo
tools.json                       Lockfile of 116 Mark MCP tool names, titles and annotations
plugins/mark/                    Copy of the plugin for Claude's directory, named use-mark: only the files Claude reads.
                                 Built from the files above; its README.md is written by hand
scripts/build-claude-plugin.mjs  Rebuilds plugins/mark, or checks it with --check (run in CI)
scripts/check-skills.mjs         Checks skills, tool references and manifests (run in CI)
scripts/build-openai-zip.mjs     Builds the OpenAI upload ZIP and adds OpenAI's sign-in block to its mcp.json
```

## Development

```bash
node scripts/check-skills.mjs                       # skills + tool names + manifests
node scripts/build-claude-plugin.mjs                # rebuild plugins/mark after changing a skill or manifest
npx @anthropic-ai/claude-code plugin validate --strict .claude-plugin/marketplace.json
npx @anthropic-ai/claude-code plugin validate --strict .claude-plugin/plugin.json
npx @anthropic-ai/claude-code plugin validate --strict skills
npx @anthropic-ai/claude-code plugin validate --strict plugins/mark
```
Mark's CI opens a pull request here after each production deploy that syncs `skills/` and `tools.json` and bumps `version` in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `plugin.json`, `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json` and `gemini-extension.json` together, then rebuilds `plugins/mark`. CI fails if `plugins/mark` is out of date, a skill, rule or OpenAI review case references a tool that doesn't exist, a manifest's version drifts, a listing image is missing, or a manifest carries secrets or server headers.

## Support and privacy

- Support: [use-mark.com/support](https://www.use-mark.com/support)
- Privacy policy: [use-mark.com/legal/privacy](https://www.use-mark.com/legal/privacy)
- Terms: [use-mark.com/legal/terms](https://www.use-mark.com/legal/terms)
- Security reports: [SECURITY.md](SECURITY.md)

## License

[MIT](LICENSE) © Life With Data
