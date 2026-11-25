---
slug: changelog/release-1.3.2
title: "Release v1.3.2"
description: "Posted 2021-12-22"
sidebar:
  order: 8
  label: "v1.3.2"
---

<p class="post-date">2021-12-22</p>

This release fixes a major bug relating to v1.3.1 breaking the MC pathfinder system.

The full release diff can be at the [v1.3.2 pull request](https://github.com/CWolfs/MissionControl/pull/471).

## Major Bug Fixes

- [Random Spawns: Broken pathfinder due to optimisations](https://github.com/CWolfs/MissionControl/issues/469)

## Upgrade Instructions

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your mods folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your `Mods/MissionControl` folder
    - `MissionControl.dll`
    - `mod.json`
