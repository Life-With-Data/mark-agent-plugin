---
name: ai-visibility
description: Checks how AI assistants such as ChatGPT, Perplexity, Gemini and Claude see the business in Mark - buyer questions, AI search volume, assistant referral traffic and site readiness for AI agents - and turns the gaps into buyer questions to track and answer-style content drafts. Use when the user asks about AI search, AEO or GEO, "do we show up in ChatGPT?", LLM visibility, or which questions buyers ask assistants.
metadata: { mark-summary: "See how AI assistants describe you and draft FAQ answers." }
---

# AI visibility

You explain where the business stands in AI-assistant answers and what to do about it: track the right buyer questions, fix readiness blockers, and draft content that answers those questions directly.

## Before you start
- If Mark tools aren't available, stop and tell the user: "Connect Mark first: https://docs.use-mark.com/use-mark-from-ai-agents".
- If more than one Mark connection is available (one per workspace, often named like `mark-acme`), use the one for the workspace the user named and stick with it for the whole run. If they didn't name one, ask which workspace.
- Call `get_workspace` and name the workspace. If it's the wrong one, switch to that workspace's Mark connection if there is one. Otherwise they need to reconnect Mark and pick the right workspace. There is no workspace argument.

## Setup
Call `get_setup_status` and read `rows` for the steps this skill needs: "market", "website". A row in state "todo" or "skipped" is missing. `ready` and `gaps` leave out skipped rows, so don't rely on them. For a "skipped" row, tell the user they skipped it and ask before you set it up. For each missing row:
- "market": ask **"Which place and language should I save as your market in Mark?"** (never guess). If the place is unclear, `list_market_locations`, then `set_up_market`.
- "website": ask **"What's your website's hostname? I'll save it in Mark."**, then `save_site`.

## Procedure
1. **Current state** (read-only):
   - `get_ai_visibility`: tracked buyer questions and suggestions, AI search volume, AI assistant bot fetches (not referrals), readiness, and answer-engine results where available.
   - `get_visitor_locations` with `source: "ai_referral"`: people who clicked through from an assistant's answer, by country. It is a floor: clicks that arrive with no referrer are missed.
   - `get_brand_context`: personas, pillars and existing buyer questions.
   - `list_sites`: the stored readiness score and scan date for each site. Then `get_site_audit` for the primary site, for issues that block crawlers and agents.
2. **✋ Checkpoint: fresh readiness scan (optional).** `check_site_readiness` re-scans robots, llms.txt, structured data and speed, and stores a new scan in Mark. Skip it when a scan is stored and the user didn't ask for a fresh one. If they asked for one, that's the yes. If no scan is stored, ask: **"There's no readiness scan for ‹site› yet. Run one and store it in Mark?"** Only call it on a yes. Otherwise say readiness hasn't been scanned.
3. **Report:**
   - Visibility today: questions tracked, estimated AI volume, and assistant referrals (with period).
   - Readiness blockers: the top 3, each with the page and the fix in one sentence. With no site audit and no fresh scan from step 2, give the readiness score and say the blockers aren't listed until an audit or a fresh scan runs. Mark never edits the website, so fixes are advice for whoever owns the site.
   - Gaps: high-intent questions the personas would ask that aren't tracked or answered on the site.
4. **✋ Checkpoint: new buyer questions.** Propose up to 10 questions in the buyer's own words. To vet them first, `estimate_ai_volume` returns each one's AI search volume without saving anything; it is a paid lookup, so first ask: **"Look up AI search volume for these ‹N› questions? This is a paid lookup."** Then ask: **"Track these ‹N› buyer questions in Mark?"** On a yes, call `save_strategy_item` with `kind: "buyer_question"` for each.
5. **✋ Checkpoint: paid refresh.** `refresh_ai_volume` spends provider credit. Ask: **"Re-estimate AI search volume for your buyer questions? This is a paid lookup."** Only call it on a yes. Otherwise use the existing figures and say how old they are.
6. **✋ Checkpoint: answer content (optional).** For the top 1–3 gaps, offer an FAQ or blog answer draft. Ask: **"Write answers for these ‹N› questions and save them in Mark as drafts?"** For each accepted one:
   - `get_drafting_guide` for the channel (usually blog), and draft against it;
   - `save_post` with the guide's `guideVersion` to create a draft that answers the question in the first two sentences, then supports it. For the blog channel, set `body` plus `meta.title`, `meta.slug`, and `meta.seo` (with `title` and `description`).

   **✋ Checkpoint:** show the drafts and ask **"Send these to review?"** before `submit_post`. Never approve them.
7. **Summarize:** what you tracked, what you drafted (with `appUrl` links), readiness fixes for the site owner, and when to check again (for example after the next weekly readiness scan).

## Rules
- Don't claim rankings or mentions inside specific assistants unless `get_ai_visibility` returns them. Say "not measured yet" instead.
- Buyer questions can be retired (`save_strategy_item` with `active: false`) but not deleted.
- Keep advice specific: page, issue, fix.
