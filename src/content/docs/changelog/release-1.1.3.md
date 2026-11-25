---
slug: changelog/release-1.1.3
title: "Release v1.1.3"
description: "Posted 2020-09-01"
sidebar:
  order: 16
  label: "v1.1.3"
---

<p class="post-date">2020-09-01</p>

This is the final release of Mission Control by me, CWolf. It was a hard decision to make but after two and a half great years modding BattleTech - I've decided it's time for me to move on. Thank you all for the support and I'm glad you've enjoyed what Mission Control grew into. It's not without its faults but I'm very proud of the work I accomplished here.

Keep enjoying BattleTech and destroying your way through the Inner Sphere! Take care - it's been a pleasure. Signing off.

This release adds some balance and fixes.

## Improvements

- Blackout: Changed the 'Trap' event in Phase 1 to reduce evasion by 3 instead of reduce it down to 0
- Solo/Duo Duels: Some duels now prevent pilot death where the contract lore/story makes sense, there are:
  - Solo Duel - All Eyes On
  - Solo Duel - Life Lesson
  - Duo Duel - Festive Couple
  - Duo Duel - Yearly Tussle

## Bug Fixes

- Settings: Hot Drop Protection for Flashpoints didn't work
- Per-ContractID Overrides: Specific contract overrides worked for enabling features but not disabling them from defaults

## Custom Contract Type Builder

- New Result: `ModifyLanceEvasionTicksByTag` allows you to increase or reduce all tagged units' evasion by a set amount
- New Node: `DisablePilotDeath` combat type node allows disabling of pilot death and, optionally, pilot injury during a contract if used

## Upgrade Instructions

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your mods folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your `Mods/MissionControl` folder
    - `MissionControl.dll`
    - `MissionControl.pdb`
    - `mod.json`
    - `contractTypeBuilds/Blackout/common.jsonc`
    - `contractTypeBuilds/SoloDuel/common.jsonc`
    - `contractTypeBuilds/DuoDuel/common.jsonc`
    - `overrides/contracts/duoduel/DuoDuel_FestiveCouple.json`
    - `overrides/contracts/duoduel/DuoDuel_YearlyTussle.json`
    - `overrides/contracts/soloduel/SoloDuel_AllEyesOn.json`
    - `overrides/contracts/soloduel/SoloDuel_LifeLesson.json`
