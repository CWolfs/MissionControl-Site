---
slug: changelog/release-1.4.1
title: "Release v1.4.1"
description: "Posted 2022-02-20"
sidebar:
  order: 6
  label: "v1.4.1"
---

<p class="post-date">2022-02-20</p>

This release fixes some bugs related to the newly upgraded Extended Lances.

The full release diff can be at the [v1.4.1 pull request](https://github.com/CWolfs/MissionControl/pull/501).

## 🐛 Bug Fixes

- [Extended Lances: Lances with 0 unit spawn points broke map loading](https://github.com/CWolfs/MissionControl/issues/497)
- [Extended Lances: A team's skipped lances could sometimes skip processing for all lances in that faction](https://github.com/CWolfs/MissionControl/issues/498)

## 🆙 Upgrade Instructions

This update is just a dll and mod.json update.

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your mods folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your Mods/MissionControl folder
    - MissionControl.dll
    - mod.json
