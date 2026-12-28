# Mark

Mark connects Claude to your [Mark](https://www.use-mark.com) workspace. Mark helps owners and operators of small businesses run content and social media, and a person reviews and approves each piece before it publishes.

This plugin, `use-mark`, adds Mark's MCP server and ten skills. You need a Mark account to use it.

## What you can ask for

- **Review:** see the posts waiting on you, read one, then approve it or send it back with a note.
- **Plan and draft:** fill next week's calendar, or write one post or page in your brand voice.
- **Check results:** search clicks and rankings, post engagement, and what to fix first on your website.
- **AI visibility:** whether ChatGPT, Gemini, Claude and Perplexity name your business when buyers ask questions.
- **Keywords:** find topics worth writing about and save the shortlist.
- **Brand setup:** put your positioning, voice and rules into Mark from your own files.

In Claude Code each skill is also a command, such as `/use-mark:plan-week` or `/use-mark:review`.

Start with "Show me what's left to set up in Mark" or "What's waiting for my review?"

## Signing in

The first time Claude uses Mark, you sign in to Mark in your browser, choose one workspace, and select **Allow**. There are no keys to copy. To use another workspace, disconnect and sign in again.

Claude acts as you, with the permissions you have in that workspace. Every change shows in Mark's review history under your name. The skills ask before they save, send to review or approve anything. An approved post publishes at its scheduled time.

## What the plugin runs, reads and sends

- **Runs:** nothing on your machine by itself. The plugin has no hooks, scripts or local server.
- **Connects to:** `https://app.use-mark.com/mcp`. Claude sends Mark what each tool call contains, such as a draft post, a search or a brand rule.
- **Reads locally:** only the **brand-interview** skill reads files on your machine, in the folder you run it from: `AGENTS.md`, `CLAUDE.md`, `README.md`, the markdown in `context/`, markdown about positioning, brand, voice or style in `docs/`, and any other file you name. It shows you each value and asks before it saves one to Mark.
- **Uploads:** when you ask to add an image, video or PDF from your machine, Claude uploads that one file with `curl` to a signed address Mark gives it, in Mark's private file storage on Vercel. The address works for one hour.
- **Stores:** nothing on your machine. Mark keeps workspace data under its [privacy policy](https://www.use-mark.com/legal/privacy).

## Help

- Guide: [Use Mark from AI agents](https://docs.use-mark.com/use-mark-from-ai-agents)
- What each tool does: [Tool reference](https://docs.use-mark.com/tool-reference)
- Support: [use-mark.com/support](https://www.use-mark.com/support)
- Terms: [use-mark.com/legal/terms](https://www.use-mark.com/legal/terms)
