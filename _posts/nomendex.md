---
title: "Nomendex: Building an AI-Native Workspace"
date: 2026-01-15
description: Why I built a local-first, open source alternative to Obsidian with AI agents baked in
---

## The Tools for Thought Gap

I've been a tools-for-thought user for years. I was deep in Roam Research during its peak, then migrated to Obsidian. Both are excellent pieces of software, but I always felt friction. Not because of the apps themselves, but because they didn't quite match my mental model for how information should flow through a personal vault.

Obsidian in particular is unopinionated to a fault. That's its strength for many users, but for me it meant constantly fighting the tool instead of working with it. I wanted something more batteries-included. Something that understood how I think about notes, tasks, and projects as interconnected parts of the same system.

With AI coding tools making it feasible to build ambitious software quickly, I decided to stop adapting to existing tools and build one that adapts to me.

## What Nomendex Is

[Nomendex](https://nomendex.com/) is a local-first, markdown-driven workspace that combines note-taking, task management, and AI agents into a single application. Everything is markdown. No proprietary formats, no lock-in. Your data stays on your machine.

The core idea is simple: your notes, tasks, and AI conversations should live together. Wiki-style linking connects notes. @-references pull file context into agent conversations. GitHub sync is built in natively, not through a plugin.

The agent capabilities are where it gets interesting. Claude can research topics, summarize content, analyze connections between notes, help plan your week, and even build custom UI within the workspace. Skills are adaptive and learn from feedback.

## Why Open Source

Nomendex is free, open source, and requires no account. You bring your own Claude API key. There are a few reasons for this:

**Trust through transparency.** A local-first app that claims your data stays on your machine should be verifiable. Open source is the only way to make that promise credible.

**Community-built skills.** The most exciting potential for Nomendex is as a platform where people build and share skills for non-coding workflows. Research workflows, writing workflows, project management workflows. The best version of this tool is one shaped by many different use cases.

**Collaboration on hard problems.** Building a good note editor is genuinely difficult. The same goes for AI integration UX and macOS distribution. More hands and more perspectives make the tool better for everyone.

## Making AI Accessible to Non-Technical Users

One of the catalysts for Nomendex was an experience teaching a non-technical person to use Claude Code. I co-own Ballard Property Tax Protest with a business partner who handles the non-technical side. Getting him productive with Claude Code was a real challenge, and we eventually succeeded, but the gap between "technically capable" and "useful for a non-technical person" was wide.

That experience stuck with me. There's enormous interest from non-technical people in using AI for real work, not just chat, but structured workflows with skills and agents. Nomendex could be the place where that happens. A workspace where you don't need to understand the terminal or prompt engineering to benefit from AI agents that help you organize, research, and get things done.

There's already community interest in this direction, though more work is needed to make the onboarding smooth enough.

## Technical Architecture

Nomendex is not an Electron app. It's also not a pure Swift app. It's a home-rolled Bun sidecar.

The architecture has three layers:

- **Swift host layer** - a native macOS app that provides the window, menu bar, and system integration
- **Bun sidecar** - a React application served by Bun's built-in HTTP server, handling the UI and API layer for interacting with local data
- **WKWebView bridge** - connects the native Swift layer to the web-based UI

This is in the spirit of Electron in that it uses web technologies for the UI, but the execution is quite different. The result is a noticeably smaller distribution size and better performance than a typical Electron app. Startup is fast, memory usage is reasonable.

Honestly, this was as much a fun technical exploration as a practical decision. But the benefits are real, and it's been a satisfying way to learn how these pieces fit together.

## Learnings

**Building a good editor is hard.** This is the thing everyone warns you about and you don't fully appreciate until you're in it. Getting markdown editing to feel right, with syntax highlighting, keyboard shortcuts, live preview, and all the small details that make a note editor pleasant to use, is a massive amount of work.

**AI integration UX is its own discipline.** Bolting an AI chat onto an existing app is easy. Making AI feel like a natural part of a note-taking workflow is not. The challenge is designing interactions where the agent has the right context at the right time without requiring the user to constantly manage that context. @-references and wiki-links help, but there's still a lot of design work to do here.

**Personalized software is coming.** Nomendex exists because I could build a tool purpose-built for exactly what I want. As a software developer, I'm able to make it a particularly rich application, but the trend is clear. As AI coding agents get better, non-technical people will be able to build similar tools, and eventually even better ones. The era of adapting yourself to generic software is ending. The tools will adapt to you.

## What's Next

Nomendex is my primary note-taking tool. I use it every day, and that's going to continue driving development. The priorities are:

- Deeper AI integrations that understand the full context of a workspace
- More skills for non-coding workflows
- A smoother onboarding experience for non-technical users
- Continued refinement of the editor

The bigger ambition is to prove that AI-native note-taking can work, particularly for people who aren't developers. If your brain works like mine does, where notes and tasks and projects are all part of the same system, Nomendex should feel like it was built for you. And if you want to build skills or contribute, it's [open source on GitHub](https://github.com/firstloophq/nomendex).
