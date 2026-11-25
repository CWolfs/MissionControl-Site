---
slug: changelog/release-1.0.3
title: "Release v1.0.3"
description: "Posted 2020-05-21"
sidebar:
  order: 22
  label: "v1.0.3"
---

<p class="post-date">2020-05-21</p>

This release fixes a small but important bug in one Blackout contract.

For upgrade instructions, see below the changelog.

Tracked by [Milestone - v1.0.3](https://github.com/CWolfs/MissionControl/milestone/23?closed=1)

## Bug Fixes

- Blackout: `Unknown Cause` didn't spawn an occupying lance in one of the second event phase events

## Upgrade Instructions

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your mods folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your `Mods/MissionControl` folder
    - `mod.json`
    - `overrides/contracts/blackout/Blackout_UnknownCause.json`
