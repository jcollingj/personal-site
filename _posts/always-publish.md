---
title: Always Publish
date: 2026-02-09
description: Why making every project accessible to others is worth the extra effort
---

As somebody with either undiagnosed ADD or ADD-like tendencies, I start a lot of projects. AI coding tools have only exacerbated this. One of my guiding principles going forward is simple: always publish.

## Creating Luck Surface Area

The value of side projects comes primarily from talking about them. On Twitter, YouTube, this blog, wherever. When you put work out into the world, a wealth of connections follow. You connect with like-minded people. You see what resonates. Other people's reactions spark ideas you wouldn't have had on your own.

It's just creating more luck surface area. Every project you publish is another chance for something unexpected and good to happen.

## Make It Accessible to Others

There's a huge gap between an application that's 80% done and available to just yourself versus one that's published and usable by others. Previously, it might not have made sense to do that final 20% of work. But AI coding tools make closing that gap much more feasible, and given that, it just makes sense to do it.

Having a deployment and publishing pipeline that actually works enforces good practices throughout the rest of the application. It's discipline that pays for itself.

## The Nomendex Example

I was thinking about this after publishing [Nomendex](/blog/nomendex), a macOS note-taking application with AI agents baked in. I thought it was nearly done. Then I went to actually publish it as a Mac app and discovered a whole list of things that needed polishing before I'd let other people see it, plus the work to make publishing updates automatic.

But I set up those publishing pipelines and now it's trivial. Even as one of two people using the application, I can make updates fast: push to GitHub, trigger a GitHub Action, and the update is deployed and freshly available in the app. No thinking about what script to run or how to build it again. Merge to main, run the action, done.

I have a development build too, of course. But having something that is published, live, and ready for others smooths out the entire experience. It removes the friction that makes you hesitate to ship the next improvement.

Always publish.
