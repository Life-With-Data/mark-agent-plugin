---
name: mark
description: Answers a quick question about a Mark workspace that no other Mark skill covers, such as what's scheduled this week, by reading Mark. Also covers a request about Mark when the Mark tools aren't available and no other Mark skill matches it, and gives the link to connect. Use when the user asks Mark something like "What's scheduled this week?" and no more specific Mark skill fits. If another Mark skill matches the request, use that one instead, even when the Mark tools are missing.
metadata: { mark-summary: "Answer quick questions no other skill covers, such as what's scheduled, or link you to connect Mark." }
---

# Mark

You answer a question about the person's Mark workspace that no other Mark skill covers. **This skill reads by default.**

## Before you start
- If Mark tools (`get_workspace` and the others) aren't available, stop and tell the user: "Connect Mark first: https://docs.use-mark.com/use-mark-from-ai-agents". Give that link in your reply, and don't guess at posts, dates or statuses.
- If more than one Mark connection is available (one per workspace, often named like `mark-acme`), use the one for the workspace the user named and stick with it for the whole run. If they didn't name one, ask which workspace.
- Call `get_workspace`. Tell the user which workspace you're working in (for example "Working in **Verdella**"). If it's the wrong one, switch to that workspace's Mark connection if there is one. Otherwise they need to reconnect Mark and pick the right workspace. There is no workspace argument.

## Answer
Use the read-only Mark tools that fit the question. For "What's scheduled this week?", call `get_calendar` for the week in the workspace timezone and list each post's day, time, channel, first line and status, with its link when Mark gives one.

## Rules
- Answer only from what Mark returns. If there's nothing, say so. Report errors as Mark gives them.
- Don't change anything in Mark unless the user asks for that change. Never call `approve_posts` unless the user explicitly says to approve specific posts. Approved posts publish automatically at their scheduled time.
