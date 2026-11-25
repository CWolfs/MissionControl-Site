---
slug: changelog/release-1.6.0
title: "Release v1.6.0"
description: "Posted 2026-11-25"
sidebar:
  order: 0
  label: "v1.6.0"
---

<p class="post-date">2026-11-25</p>

This release is the biggest update to Mission Control so far. It's been over three years since v1.5.2 and almost all of that work has gone into the custom contract type system - getting Mission Control ready for the [Mission Control Designer](/designer/), which is released alongside this version. It adds custom buildings, structures, destructibles and dropships, lots of new objectives, results and conditionals, artillery, dialogue decisions, patrol routes and the ability for other mods to ship their own Mission Control data. For players, it brings Extended Boundaries v2, a better Dynamic Withdraw and a good few bug fixes.

All website documentation has been moved to the new website and updated so check there for specifics.

The full release diff can be seen at the [v1.5.2 to v1.6.0 comparison](https://github.com/CWolfs/MissionControl/compare/v1.5.2...v1.6.0).

## ❗ Mission Control Designer

Most of the features below exist because of the Designer. Everything listed under `Contract Builder` is new in this release. You can still write it all by hand in the contract type build files, but it's all available in the Designer too - and that's the way I recommend making custom contract types from now on.

The bundled Blackout contract type builds have been re-saved by the Designer so if you've edited those files you'll need to remake your changes - see the below <ins>Upgrade instructions</ins>.

## 🚀 Features

- [Custom Data: Other mods can now ship their own Mission Control data](https://github.com/CWolfs/MissionControl/issues/567)
  - Mission Control now scans the other mod folders for an `mcData` folder and loads what it finds
  - Supports `contractTypeBuilds`, per-contract overrides and portraits
  - This means custom contract types no longer need to be copied into the Mission Control folder. They can live in the mod that owns them
  - Controlled by the new `CustomData` section in the `settings.json`
- [Custom Data: Reserved ID validation](https://github.com/CWolfs/MissionControl/issues/701)
  - The Designer creates a `reserved-ids.json` for a mod. If Mission Control detects two mods with clashing ids it warns the user so the clash can be resolved
- [Extended Boundaries v2](https://github.com/CWolfs/MissionControl/issues/696)
  - Extended Boundaries could sometimes be a little buggy with how the boundary grew. The growth logic has been improved
  - v2 is now the default
  - The old behaviour can be turned back on by setting `ExtendedBoundaries/Version` to `1` in the `settings.json`
- [Contract Builder: Custom Buildings, Structures and Destructibles](https://github.com/CWolfs/MissionControl/issues/578)
  - Custom buildings - buildings that can be destroyed, used as objectives, used for pathfinding and have health and a name
  - Custom structures - indestructible things that affect pathfinding (e.g. a foundation to walk on or a wall to block your mechs)
  - Custom destructibles - the flimsy things you can destroy by walking through them
  - Mission Control comes with a starter set of props (buildings, foundations, bridges, ramps, walls, fences, pipes, containers, lampposts and more) under the new `props` folder
  - Props can be scaled, grouped and can use models and materials from the game or from asset bundles
- [Contract Builder: Props - Dropships](https://github.com/CWolfs/MissionControl/issues/645)
  - Supports the vanilla Leopard and Union dropships with a starting state (e.g. offscreen or landed)
- [Contract Builder: Props - Decals](https://github.com/CWolfs/MissionControl/issues/655)
  - Uses the BT decal system on buildings and structures
  - Decals can be loaded from the game or from asset bundles
- [Contract Builder: Custom Dropship Landing Spot Node](https://github.com/CWolfs/MissionControl/issues/649), [Dropship Extraction Node](https://github.com/CWolfs/MissionControl/issues/647) and [Animate Dropship Result](https://github.com/CWolfs/MissionControl/issues/648)
  - Custom versions of the vanilla ones that work with the dropship props and support multiple dropships
- [Contract Builder: Power Generator Node](https://github.com/CWolfs/MissionControl/issues/657)
  - Links a generator building to power consumers, like turrets, by tag
  - Destroy the generator and the consumers either blow up (`DestroyConsumers`) or lose power (`DisableConsumers`)
  - Disabled turrets and vehicles shut down - they stop acting and are easier to hit for the rest of the contract
  - This was possible with Triggers, Conditionals and Results but it's a common design so this makes it quicker to set up
- [Contract Builder: Route Node](https://github.com/CWolfs/MissionControl/issues/601)
  - Builds a route from route points that the AI can follow
  - Added a [`SetAIPatrolRoute` Result](https://github.com/CWolfs/MissionControl/issues/602) and a [`SetPatrolRoute` AIOrder](https://github.com/CWolfs/MissionControl/issues/603) to put a team, lance or unit on a route
- [Contract Builder: `SetAIBehaviourTree` Result](https://github.com/CWolfs/MissionControl/issues/605) and [`SetBehaviourTree` AIOrder](https://github.com/CWolfs/MissionControl/issues/606)
  - Sets a specific behaviour tree on a team, lance or unit - either when it spawns or at any point in the contract
- [Contract Builder: `DialogueDecision` Node](https://github.com/CWolfs/MissionControl/issues/703)
  - A dialogue that shows responses for the player to pick from in combat
  - Responses can appear or hide based on `Conditionals`
  - A selected response can run `Results` and trigger another dialogue
- [Contract Builder: Dialogue Sequence Node](https://github.com/CWolfs/MissionControl/issues/635) and [Dialogue Sequence Result](https://github.com/CWolfs/MissionControl/issues/636)
  - Triggers Dialogue Nodes one after another in the order they were added
- [Contract Builder: Artillery Objective](https://github.com/CWolfs/MissionControl/issues/43), [`Artillery` Result](https://github.com/CWolfs/MissionControl/issues/672) and [`ArtilleryByTag` Result](https://github.com/CWolfs/MissionControl/issues/673)
  - Fire artillery at regions, or at any tagged unit or building
  - Supports damage, heat damage, stability damage, splash damage and control over the VFX
- [Contract Builder: Contract Objective Support](https://github.com/CWolfs/MissionControl/issues/575)
  - Contract objectives can now be added to the encounter through the contract type build
- Contract Builder: New Objectives
  - [`DestroyXUnits`](https://github.com/CWolfs/MissionControl/issues/566)
  - [`DestroyXDestructibles`](https://github.com/CWolfs/MissionControl/issues/572) - destroy a number, or percentage, of the destructibles in a region
  - [`Timer`](https://github.com/CWolfs/MissionControl/issues/633) - counts down in rounds or phases, can repeat and can succeed, fail or ignore itself when it completes
- Contract Builder: New Results
  - [`SetRelationship`](https://github.com/CWolfs/MissionControl/issues/692) - changes the hostility between specific units, lances or teams and a target team. Good for making enemies turn friendly, temporary alliances or units that attack everyone
  - [`SetAllTeamsRelationship`](https://github.com/CWolfs/MissionControl/issues/610) - overrides the hostility matrix and forces a relationship until turned off
  - [`SwapTeams`](https://github.com/CWolfs/MissionControl/issues/611) - swaps two teams around in the contract. If used between Employer and Target, the Target will be your Employer in the results screen
  - [`CameraShake`](https://github.com/CWolfs/MissionControl/issues/639) - shakes the camera and can play an audio effect
  - `SetStat` and `SetTag` - set stats and tags in any scope including the Mission Control `Encounter` scope
  - [`DebugStatLogger`](https://github.com/CWolfs/MissionControl/issues/590) and [`DebugTagLogger`](https://github.com/CWolfs/MissionControl/issues/592) - print all, or specific, stats and tags to the logs
- Contract Builder: New Conditionals
  - [`Region`](https://github.com/CWolfs/MissionControl/issues/581) - a region was entered or exited by any unit, or by tagged units
  - [`RegionOccupyStatus`](https://github.com/CWolfs/MissionControl/issues/583) - checks if all, some or none of the units are in a region
  - [`EvaluateStat`](https://github.com/CWolfs/MissionControl/issues/589) and [`EvaluateTag`](https://github.com/CWolfs/MissionControl/issues/594) - check stats and tags in any scope
  - [`EvaluateReflectedValue`](https://github.com/CWolfs/MissionControl/issues/595) - pulls a value out of the incoming message and runs a basic comparison on it. This saves needing a specific conditional for every possible message
  - [`PlayerTonnage`](https://github.com/CWolfs/MissionControl/issues/577) - checks the tonnage the player dropped with
  - Added support for the vanilla [`CanUnitsSeeTargetUnits`](https://github.com/CWolfs/MissionControl/issues/613), [`CheckTimerObjective`](https://github.com/CWolfs/MissionControl/issues/615), [`DefendXUnitsStatus`](https://github.com/CWolfs/MissionControl/issues/617), [`DialoguePageIndexMatches`](https://github.com/CWolfs/MissionControl/issues/619), [`DialogueSequenceMatches`](https://github.com/CWolfs/MissionControl/issues/621), [`ObjectInvolved`](https://github.com/CWolfs/MissionControl/issues/623), [`SeeWhoIsAlive`](https://github.com/CWolfs/MissionControl/issues/625), [`TimerStatus`](https://github.com/CWolfs/MissionControl/issues/627), [`WhoDied`](https://github.com/CWolfs/MissionControl/issues/629) and [`WhoKilled`](https://github.com/CWolfs/MissionControl/issues/631) conditionals
- [Contract Builder: `OnLanceDestroyed` Message](https://github.com/CWolfs/MissionControl/issues/598)
  - Vanilla BT never sent out a message when a lance was destroyed. Triggers can now listen for it
- [Custom Contract Types: Developer Mode](https://github.com/CWolfs/MissionControl/pull/642)
  - Shows certain custom contract type logic errors much more clearly when making contract types
  - Set with `CustomContractTypes/DeveloperMode` in the `settings.json`
- [Custom Contract Types: Accessibility](https://github.com/CWolfs/MissionControl/issues/641)
  - `CustomContractTypes/Accessibility/AllowCameraShake` - when set to `false` this disables the shake from the `CameraShake` Result
- [Save Support: Encounter tags, stats and relationships now survive mid-combat saves](https://github.com/CWolfs/MissionControl/issues/719)
  - Mission Control has never really supported mid-combat saves. Encounter scoped tags and stats, and the relationship changes from `SetRelationship` and `SetAllTeamsRelationship`, were lost when a mid-combat save was loaded
  - They're now saved with the game and restored when the contract is loaded

## ⚡ Improvements

- [Dynamic Withdraw: Improved positioning of the extraction zone](https://github.com/CWolfs/MissionControl/issues/408)
  - Previously, the zone often wasn't in a great position for the player
  - Now, only enemies within range influence the position and it tries not to put the zone behind the enemy lances
  - The default min and max distances have been tweaked
- [Custom Contract Types: Region zones now show on the terrain](https://github.com/CWolfs/MissionControl/issues/369)
  - Custom regions, such as in Blackout, didn't show the boundary and hex fill like vanilla regions do
  - `NormalRegion` also supports `ShowPreviewOfRegionWhenInactive` and `ShowHexWhenActive`
- [Dialogue: BT dialogue interpolation for async dialogue](https://github.com/CWolfs/MissionControl/issues/563)
  - In vanilla BT the async dialogue (the dialogue that appears on the left of the screen) doesn't interpolate its text. It now does
- [Contract Builder: `Delay` Result supports different `SkipIf` trigger types](https://github.com/CWolfs/MissionControl/issues/585)
  - The `SkipIf` conditions can be checked from the contract start, only during the delay, or at the end of the delay
- [Contract Builder: `Delay` Result supports CompleteEarly and Cancel triggers](https://github.com/CWolfs/MissionControl/issues/597)
  - Complete the delay early and run its `Results`, or cancel it entirely and run nothing
- [Contract Builder: `EndContractRetreat` Result supports overriding good faith / bad faith](https://github.com/CWolfs/MissionControl/issues/643)
- [Contract Builder: Triggers support `TriggerOnlyOnce`](https://github.com/CWolfs/MissionControl/issues/682)
  - Triggers still only trigger once by default but can now be set to trigger multiple times
- [Contract Builder: Dialogue Activator supports `IsInterrupt`](https://github.com/CWolfs/MissionControl/issues/684)
- [Contract Builder: `SimpleLanceSpawner` Node supports Employer's Ally](https://github.com/CWolfs/MissionControl/issues/662)
- [Contract Builder: Props update the terrain mask](https://github.com/CWolfs/MissionControl/issues/660)
  - A mech walking over a custom bridge is no longer treated as standing in the water under it
- Contract Builder: Lance spawner units now spawn at their exact positions
- Contract Builder: `IsPrimaryObjective` is now hooked up to objectives
- [Custom Contract Types: Multiple authors can be shown in the loading screen](https://github.com/CWolfs/MissionControl/pull/659)
- [Version Check: The check is skipped completely if disabled](https://github.com/CWolfs/MissionControl/pull/716) (thanks to wmtorode)
  - Previously, turning `VersionCheck` off only hid the results but the check itself still ran. Skipping it slightly improves the game startup time
- [Logs: Silenced harmless serialisation errors](https://github.com/CWolfs/MissionControl/issues/366)
- New settings can be overridden with `settings.user.json` and `settings.modpack.json`

## 🔧 Changes

- Blackout: The contract type builds have been re-saved with the Designer
- Extended Boundaries: v2 is now the default
- Dynamic Withdraw: `MinDistanceForZone` default changed from `50` to `200` and `MaxDistanceForZone` from `288` to `300`
- Contract Builder: `OccupyRegion` Objective opposing unit tags key is now `RequiredTagsOnOpposingUnits`
  - The older `RequiredTagsOpposingUnits` and `RequiredTagsOnOpposingUnit` keys are still read
- Contract Builder: The `Title` of a contract objective is now used (and falls back to `Name` if missing)

## 🐛 Bug Fixes

- [Dynamic Dialogue: Race condition with the CustomUnits DEPLOY actor caused an infinite loop](https://github.com/CWolfs/MissionControl/issues/708)
  - When CustomUnits has manual deployment enabled it adds a temporary fake actor to the player lance. This shifted all the pilots by one so the wrong pilots were bound to the dialogue
- [Dynamic Dialogue: Infinite loop when all lance pilots were dead during rebinding](https://github.com/CWolfs/MissionControl/issues/709)
- [Dynamic Dialogue: Dead pilot name was still shown in other speakers' text](https://github.com/CWolfs/MissionControl/issues/712)
- [Random Spawns: `SpawnObjectsAroundTarget` spawner sometimes threw errors](https://github.com/CWolfs/MissionControl/issues/477)
- [Solo Duel: Life Lesson - Player pilot death prevention was broken](https://github.com/CWolfs/MissionControl/issues/650)
- [Contract Builder: `SetTeamByLanceSpawnerGuid` Result could crash](https://github.com/CWolfs/MissionControl/issues/587)
  - This could happen if the result was inside a `Delay` Result
- [Contract Builder: `Delay` Result triggered by round or phase was off by 1](https://github.com/CWolfs/MissionControl/issues/677)
- [Contract Builder: `SetStatusAtRandom` Result could infinitely loop](https://github.com/CWolfs/MissionControl/issues/694)
- [Contract Builder: `ObjectiveStatuses` Conditional broke if watching for only failure states](https://github.com/CWolfs/MissionControl/issues/698)
- [Contract Builder: `ContractEdit` Node ignored its `Guid`](https://github.com/CWolfs/MissionControl/issues/718)
  - An `ExecuteGameLogic` Result could never find the node by `EncounterGuid`
- Contract Builder: Regions in chunks that are set to inactive are now also set to inactive
- Custom Contract Types: Units spawned in front of the player at the start of a contract are now visible
- [Vanilla: `ContractObjectiveOverride`'s `isPrimary` was never applied to the objective](https://github.com/CWolfs/MissionControl/issues/680)
- [Vanilla: Some maps have bad data with no initial `encounterObjectGuid`](https://github.com/CWolfs/MissionControl/issues/570)
  - The vanilla game has code to fix this but it runs too late. Mission Control now fixes it when it's detected
- [`GetRandom` could go out of bounds on an empty list](https://github.com/CWolfs/MissionControl/issues/669)

## 📝 Documentation / Website

- The website has been completely rebuilt. Mission Control and the [Designer](/designer/) now share the same website
- All the old documentation and release posts have been moved over and the old links redirect to the new pages
- Added Designer documentation

## 🆙 Upgrade Instructions

This is a big update so replacing the whole folder is the safest approach.

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your mods folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your Mods/MissionControl folder
    - MissionControl.dll
    - mod.json

### Copy the new `props` folder

- Copy the `props` folder to your Mods/MissionControl folder

### Copy the new asset bundle

- Copy `bundles/common-assets-bundle` to the `bundles` folder

### Copy and overwrite the Blackout contract type builds

- Copy and overwrite the `contractTypeBuilds/Blackout` folder
- If you edited the old Blackout build files then remake your changes in the new files

### Copy and overwrite the Solo Duel Life Lesson contract

- Copy and overwrite `overrides/contracts/soloduel/SoloDuel_LifeLesson.json`

### Update the settings.json

Edit `settings.json` (and/or your `settings.user.json` / `settings.modpack.json` overrides) with the following:

#### Under `ExtendedBoundaries` add:

```json
"Version": 2,
```

#### Under `DynamicWithdraw` update:

```json
"MinDistanceForZone": 200,
"MaxDistanceForZone": 300,
```

#### Above the `Misc` section add:

```json
"CustomData": {
  "Search": true,
  "SearchType": "ShallowFromModsFolder"
},
"CustomContractTypes": {
  "DeveloperMode": false,
  "Accessibility": {
    "AllowCameraShake": true
  }
},
```
