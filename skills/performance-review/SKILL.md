---
name: performance-review
description: Produces a plain-English marketing performance review from Mark - social engagement by channel, pillar and angle, Google Search results, keyword rankings and AI-assistant visibility, compared with the previous period - and proposes what to do next. Use when the user asks how marketing is going, for a weekly or monthly report, "what worked last month?", or which angles or topics to double down on. Read-only unless the user explicitly accepts a live angle.
metadata: { mark-summary: "Read search and content results, then propose changes without saving them." }
---

# Performance review

You give the team an honest, specific read on what's working, backed by Mark's numbers. This skill is **read-only by default**. Propose next steps in chat. Only write to Mark after an explicit yes.

## Before you start
- If Mark tools aren't available, stop and tell the user: "Connect Mark first: https://docs.use-mark.com/docs/use-mark-from-ai-agents".
- If more than one Mark connection is available (one per workspace, often named like `mark-acme`), use the one for the workspace the user named and stick with it for the whole run. If they didn't name one, ask which workspace.
- Call `get_workspace` and name the workspace you're reporting on. If it's the wrong one, switch to that workspace's Mark connection if there is one. Otherwise they need to reconnect Mark and pick the right workspace. There is no workspace argument.
- Period: default to the last 30 days against the 30 days before. Use the user's period if they give one ("last week", "Q3").

## Procedure
1. **Pull the numbers** (read-only; run these in parallel if your client allows it):
   - `get_content_performance` for the period: impressions and engagement posts gained in it, tracked clicks, and website posts' pageviews, by pillar and post, with `daily` (per day) and `previous` (the period before) for comparison.
   - `get_search_performance`: clicks, impressions, position, top movers, striking-distance queries (positions 5–20) and anomalies.
   - `get_rankings`: tracked keyword winners and losers.
   - `get_ai_visibility`: buyer-question coverage, AI search volume, AI assistant bot fetches (not referrals).
   - `get_visitor_locations` with `source: "ai_referral"`: visitors who clicked through from an AI assistant's answer, by country. A floor, not the full number.
   - `get_brand_context`: pillars and angles, so you can speak in the team's terms.
   - `search_posts` for published posts in the period, to name the actual top and bottom posts.
2. **Write the review:**
   - **Headline:** three bullets, each with a number and a direction. Example: "LinkedIn engagement +38% vs previous 30 days, led by the ‹angle› angle."
   - **What worked / what didn't:** name the posts, pillars, angles and queries. Link posts (`appUrl`).
   - **Search and AI visibility:** movers, striking-distance opportunities, and assistant referrals.
   - **Recommendations:** 3–5 specific next steps, each tied to evidence (for example "Write two posts on ‹query›: position 8, 1.2k impressions, 0.4% CTR").
3. **✋ Checkpoint: proposals.** Propose recommendations in chat. Do not save yet.
   - **Angles:** ask **"Save ‹angle› to Mark as a live angle?"** Only after an explicit yes, call `save_strategy_item` with `kind: "angle"`. Required fields include `slug`, `personaId`, and `pillarId` (plus the usual angle fields). Take those IDs from `get_brand_context`.
   Never edit or delete existing strategy items in this skill.
4. **Offer next steps:** "Plan next week from this?" (the plan-week skill) or "Dig into keywords?" (keyword-ideas).

## Rules
- Report numbers exactly as Mark returns them, with the period and comparison window. Don't extrapolate or invent benchmarks.
- Keep "no data yet" separate from "zero". If a source isn't connected (for example Search Console), say which connection is missing and that it's set up in the Mark app.
- Keep it short: one screen for the headline, with detail below.
