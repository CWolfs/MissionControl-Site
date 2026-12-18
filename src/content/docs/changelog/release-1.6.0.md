---
slug: changelog/release-1.6.0
title: "Release v1.6.0"
description: "Posted 2026-11-29"
sidebar:
  order: 0
  label: "v1.6.0"
---

<p class="post-date">2026-11-29</p>

This release is the biggest update to Mission Control so far. It's been over three years since v1.5.2, with the bulk of that work going into the custom contract type system - getting Mission Control ready for the [Mission Control Designer](/designer/), which is released alongside this version - alongside a major bug-fixing and stabilisation pass across Mission Control itself. The Designer itself has been 8 years in the making, and it's taken a huge amount of time and effort to build from scratch and finally get into your hands.

Mission Control v1.6.0 adds custom buildings, structures, destructibles and dropships (supporting runtime vanilla props, custom `.glb`/`.obj` 3D models with [MC Prop Studio](/designer/prop-studio/overview/), and custom Unity AssetBundle props), three new bundled procedural contract types (`Artillery Assault`, `Guerilla Warfare` and `Hold the Line`), consecutive-drop lance carryover, a custom behaviour tree registry with `BreakthroughAITree`, lots of new objectives, results and conditionals, artillery, dialogue decisions, patrol routes and the ability for other mods to ship their own Mission Control data. For players and modpack authors, it brings a redeveloped Random Spawns and pathfinding system, Extended Boundaries v2, a better Dynamic Withdraw, per-contract-type exclusions, faction and lance size overrides for Additional Lances and extensive bug fixes and stabilisation. In particular, this release finally tackles the long-standing Random Spawns and Bigger Drops bugs that have plagued players for years - units spawning half in the ground, on urban building rooftops, stranded on cliffs, stuck in vehicles, dropped in deep water or the second player lance spawning isolated on its own - while making contract spawn placement roughly 88-97% faster.

A big thank you to **DarkKhaos** for all his help with testing, feedback and discussions - it's made a real difference getting this release over the line. And thank you to everyone in the community for your support and patience through the three-year wait for MC v1.6.0 and the eight-year wait for the Designer - it's been a long road, and I hope it's been worth it.

All website documentation has been moved to the new website and updated so check there for specifics.

The full release diff can be seen at the [v1.5.2 to v1.6.0 comparison](https://github.com/CWolfs/MissionControl/compare/v1.5.2...v1.6.0).

## ❗ Mission Control Designer

Most of the features below exist because of the Designer. Everything listed under `Contract Builder` is new in this release. You can still write it all by hand in the contract type build files, but it's all available in the Designer too - and that's the way I recommend making custom contract types from now on.

The bundled Blackout contract type builds have been re-saved by the Designer so if you've edited those files you'll need to remake your changes - see the below <ins>Upgrade instructions</ins>.

## 🚀 Features

- [Full support for Mission Control Designer - the in-game custom contract type editor](/designer/)
  - Create, edit and test custom contract types visually in-game instead of writing contract type build files by hand
  - Ships alongside v1.6.0 as a separate mod - see the [Designer documentation](/designer/) to get started
- [Full support for MC Prop Studio - the standalone desktop app for authoring custom BattleTech props](/designer/prop-studio/overview/)
  - Import custom `.glb`, `.gltf`, `.obj` or `.zip` 3D models (or customise existing vanilla props) without needing Unity 2018.4, DinoFracture or hand-written JSON
  - Scale props against real BattleTech mechs and 24m hexes, auto-generate LODs, assign vanilla BattleTech materials or loose custom textures, place `BTLight` sources, decals and attached flimsies, and preview procedural building destruction live
  - Saves straight to a mod's `mcData/props` folder with preview thumbnails for Designer - see the [MC Prop Studio documentation](/designer/prop-studio/overview/) to get started
- [Three new bundled procedural custom contract types](/mission-control/content/procedural-contract-types/) (with dedicated `EncounterRules` supporting layout-preserving Random Spawns and Additional Lances across all 21 maps)
  - **Artillery Assault** (6 maps) - push through powered turret defences and active artillery fire zones to knock out enemy batteries
  - **Guerilla Warfare** (7 maps) - tonnage-capped hit-and-run raids across multiple sites with decoys, traps and a roaming hunter lance
  - **Hold the Line** (8 maps) - defend choke points against advancing enemy columns pushing for a breakthrough under artillery support
- [Contract Builder: `CarryOverLanceState`, `QueueNextContract` and Scoped `ContractOverride` Data](https://github.com/CWolfs/MissionControl/issues/749)
  - [`CarryOverLanceState`](/reference/nodes/combat-state/#carryoverlancestate) node carries surviving player 'Mech armour, structure, blown-off limbs (including collapsed meshes, attachments, jumpjets and limp animations), component damage, ammo, heat and pilot injuries into a follow-up contract
  - [`QueueNextContract`](/reference/results/queue-next-contract-result/) trigger result queues a follow-up contract override immediately on contract resolution, skipping the Argo view and between-stage repair/training popups (with BiggerDrops / CustomUnits >4-unit support)
  - Generic scoped [`"MissionControl": { ... }` JSON data store](/mission-control/features/contract-json-data/) on `ContractOverride` without subclassing (BTA/RT/BEX safe)
- [AI: Custom Behaviour Tree Registry and `BreakthroughAITree`](https://github.com/CWolfs/MissionControl/issues/754)
  - Registers custom AI behaviour trees by name and ID for use with `SetAIBehaviourTree` and `SetBehaviourTree`
  - Ships with [`BreakthroughAITree`](/mission-control/features/ai-behaviours/#breakthrough-ai-breakthroughaitree) (ID `1000`), built on top of `CoreAI_BT` so units march along a route with opportunistic ranged fire before releasing to `free_engage` once they complete it
- [Contract Builder: Custom Buildings, Structures and Destructibles](https://github.com/CWolfs/MissionControl/issues/578)
  - Custom buildings - buildings that can be destroyed, used as objectives, used for pathfinding and have health and a name
  - Custom structures - indestructible things that affect pathfinding (e.g. a foundation to walk on or a wall to block your mechs)
  - Custom destructibles - the flimsy things you can destroy by walking through them
  - Mission Control ships with almost 500 vanilla props under the new `props` folder - buildings, foundations, walls, bridges, ramps, towers, military and industrial structures, fences, containers, vehicles, lampposts and more
  - Vanilla prop meshes, materials and textures are read straight from the game's own data at runtime, so they don't need to be exported or bundled into separate asset bundles
  - Props can be scaled, grouped and created either from `.glb`, `.gltf` and `.obj` 3D models directly at runtime (via [MC Prop Studio](/designer/prop-studio/overview/), without needing Unity) or from custom **Unity AssetBundles** (supporting bundled meshes, LODs, colliders, custom materials, shaders, textures, ruin shells and pre-fractured split prefabs - see [Creating Custom Props with Unity AssetBundles](/designer/guides/props-and-buildings/#creating-custom-props-with-unity-assetbundles))
  - Custom 3D props support vanilla BattleTech shaders and materials, embedded PBR or loose custom textures, LODs, model part filtering, `BTLight` sources and procedural building destruction with auto-generated fracture chunks and ruin shells
  - Props can auto-generate foundations underneath themselves so buildings and structures sit cleanly on slopes without floating corners
- [Contract Builder: Props - Dropships](https://github.com/CWolfs/MissionControl/issues/645)
  - Supports the vanilla Leopard and Union dropships with a starting state (e.g. offscreen or landed)
- [Contract Builder: Custom Dropship Landing Spot Node](https://github.com/CWolfs/MissionControl/issues/649), [Dropship Extraction Node](https://github.com/CWolfs/MissionControl/issues/647) and [Animate Dropship Result](https://github.com/CWolfs/MissionControl/issues/648)
  - Custom versions of the vanilla ones that work with the dropship props and support multiple dropships
- [Contract Builder: Props - Decals](https://github.com/CWolfs/MissionControl/issues/655)
  - Uses the BT decal system on buildings and structures
  - Decals can be loaded from the game or from asset bundles
- [Contract Builder: `DialogueDecision` Node](https://github.com/CWolfs/MissionControl/issues/703)
  - A dialogue that shows responses for the player to pick from in combat
  - Responses can appear or hide based on `Conditionals`
  - A selected response can run `Results` and trigger another dialogue
- [Contract Builder: Dialogue Sequence Node](https://github.com/CWolfs/MissionControl/issues/635) and [Dialogue Sequence Result](https://github.com/CWolfs/MissionControl/issues/636)
  - Triggers Dialogue Nodes one after another in the order they were added
- [Contract Builder: Artillery Objective](https://github.com/CWolfs/MissionControl/issues/43), [`Artillery` Result](https://github.com/CWolfs/MissionControl/issues/672) and [`ArtilleryByTag` Result](https://github.com/CWolfs/MissionControl/issues/673)
  - Fire artillery at regions, or at any tagged unit or building
  - Supports damage, heat damage, stability damage, splash damage and control over the VFX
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
- [Contract Builder: Contract Objective Support](https://github.com/CWolfs/MissionControl/issues/575)
  - Contract objectives can now be added to the encounter through the contract type build
- [Contract Builder: `Autocomplete` CombatState Node](https://github.com/CWolfs/MissionControl/issues/700)
  - Watches one or more objectives and automatically completes the remaining (or chosen) objectives once they reach the target status, with optional silent completion and custom end-of-mission dialogue overrides
- Contract Builder: New Objectives
  - [`DestroyXUnits`](https://github.com/CWolfs/MissionControl/issues/566)
  - [`DestroyXDestructibles`](https://github.com/CWolfs/MissionControl/issues/572) - destroy a number, or percentage, of the destructibles in a region
  - [`Timer`](https://github.com/CWolfs/MissionControl/issues/633) - counts down in rounds or phases, can repeat and can succeed, fail or ignore itself when it completes
- Contract Builder: New Results
  - [`SetRelationship`](https://github.com/CWolfs/MissionControl/issues/692) - changes the hostility between specific units, lances or teams and a target team. Good for making enemies turn friendly, temporary alliances or units that attack everyone
  - [`SetAllTeamsRelationship`](https://github.com/CWolfs/MissionControl/issues/610) - overrides the hostility matrix and forces a relationship until turned off
  - [`SwapTeams`](https://github.com/CWolfs/MissionControl/issues/611) - swaps two teams around in the contract. If used between Employer and Target, the Target will be your Employer in the results screen
  - [`CameraShake`](https://github.com/CWolfs/MissionControl/issues/639) - shakes the camera and can play an audio effect
  - [`PilotTags`](https://github.com/CWolfs/MissionControl/issues/706) - adds or removes one or more pilot tags by triggering event, region, encounter tags, team or pilot ID, updating both combat and the SimGame roster
  - [`MechTags`](https://github.com/CWolfs/MissionControl/issues/707) - adds or removes one or more Mech tags by triggering event, region, encounter tags, team or `MechDef` ID, persisting on player Mechs in the SimGame mech bay
  - [`MoveRegionToUnit`](https://github.com/CWolfs/MissionControl/issues/752) - moves a region onto a matching unit (or the centre of a group of units) during combat, with an optional scatter radius. Good for tracking artillery or shifting zones
  - [`SetStat`](https://github.com/CWolfs/MissionControl/issues/750) and [`SetTag`](https://github.com/CWolfs/MissionControl/issues/751) - set stats and tags in any scope including the Mission Control `Encounter` scope
  - [`DebugStatLogger`](https://github.com/CWolfs/MissionControl/issues/590) and [`DebugTagLogger`](https://github.com/CWolfs/MissionControl/issues/592) - print all, or specific, stats and tags to the logs
- Contract Builder: New Conditionals
  - [`Region`](https://github.com/CWolfs/MissionControl/issues/581) - a region was entered or exited by any unit, or by tagged units
  - [`RegionOccupyStatus`](https://github.com/CWolfs/MissionControl/issues/583) - checks if all, some or none of the units are in a region
  - [`LanceVisibleToPlayer`](https://github.com/CWolfs/MissionControl/issues/753) - checks when a player-friendly team gains visibility of a unit in the target lance
  - [`EvaluateStat`](https://github.com/CWolfs/MissionControl/issues/589) and [`EvaluateTag`](https://github.com/CWolfs/MissionControl/issues/594) - check stats and tags in any scope
  - [`EvaluateReflectedValue`](https://github.com/CWolfs/MissionControl/issues/595) - pulls a value out of the incoming message and runs a basic comparison on it. This saves needing a specific conditional for every possible message
  - [`PlayerTonnage`](https://github.com/CWolfs/MissionControl/issues/577) - checks the tonnage the player dropped with
  - [`TonnageByTag`](https://github.com/CWolfs/MissionControl/issues/688) - sums the chassis tonnage of units matching all specified encounter tags and compares it against a threshold
  - [`TagsOnUnitDefs`](https://github.com/CWolfs/MissionControl/issues/689) - checks static unit definition tags (`MechTags`, `VehicleTags` or `TurretTags`) on units selected by a Lance Spawner or encounter tags
  - Added support for the vanilla [`CanUnitsSeeTargetUnits`](https://github.com/CWolfs/MissionControl/issues/613), [`CheckTimerObjective`](https://github.com/CWolfs/MissionControl/issues/615), [`DefendXUnitsStatus`](https://github.com/CWolfs/MissionControl/issues/617), [`DialoguePageIndexMatches`](https://github.com/CWolfs/MissionControl/issues/619), [`DialogueSequenceMatches`](https://github.com/CWolfs/MissionControl/issues/621), [`ObjectInvolved`](https://github.com/CWolfs/MissionControl/issues/623), [`SeeWhoIsAlive`](https://github.com/CWolfs/MissionControl/issues/625), [`TimerStatus`](https://github.com/CWolfs/MissionControl/issues/627), [`WhoDied`](https://github.com/CWolfs/MissionControl/issues/629) and [`WhoKilled`](https://github.com/CWolfs/MissionControl/issues/631) conditionals
- [Contract Builder: `OnLanceDestroyed` Message](https://github.com/CWolfs/MissionControl/issues/598)
  - Vanilla BT never sent out a message when a lance was destroyed. Triggers can now listen for it
- [Additional Lances: Faction and lance size overrides](https://github.com/CWolfs/MissionControl/issues/715)
  - Adjust `Min`, `Max` and `MaxMod` per faction (`FactionOverrides`) or per resolved Extended Lances size (`LanceSizeOverrides`), globally in `settings.json` or per difficulty in `config/AdditionalLances`
  - Supports `Enemy`/`Allies` splits and condition flags (`OnlyWhenExtendedLancesActive`, `OnlyWhenLargerThanOpposingLance`, `OnlyWhenLargerThanPlayerDrop`) - handy for rebalancing 6-unit ComStar / Word of Blake lances or adding faction flavour
- [Extended Boundaries v2](https://github.com/CWolfs/MissionControl/issues/696)
  - Extended Boundaries could sometimes be a little buggy with how the boundary grew. The growth logic has been improved
  - v2 is now the default
  - The old behaviour can be turned back on by setting `ExtendedBoundaries/Version` to `1` in the `settings.json`
- [Save Support: Encounter tags, stats, relationships, moved regions and `Delay` results now survive mid-combat saves](https://github.com/CWolfs/MissionControl/issues/719)
  - Mission Control has never really supported mid-combat saves. Encounter scoped tags and stats, active `Delay` results, repositioned regions from `MoveRegionToUnit`, and the relationship changes from `SetRelationship` and `SetAllTeamsRelationship`, were lost when a mid-combat save was loaded
  - They're now saved with the game and restored when the contract is loaded
- [Custom Data: Other mods can now ship their own Mission Control data](https://github.com/CWolfs/MissionControl/issues/567)
  - Mission Control now scans the other mod folders for an `mcData` folder and loads what it finds
  - Supports `contractTypeBuilds`, per-contract overrides, portraits and custom `props`
  - This means custom contract types no longer need to be copied into the Mission Control folder. They can live in the mod that owns them
  - Controlled by the new `CustomData` section in the `settings.json` (supports `ShallowFromModsFolder` and `DeepFromModsFolder` search modes)
- [Custom Data: Reserved ID validation](https://github.com/CWolfs/MissionControl/issues/701)
  - The Designer creates a `reserved-ids.json` for a mod. If Mission Control detects two mods with clashing ids it warns the user so the clash can be resolved
- [Settings: Exclude Any Contract Type from Generation & Toggle Custom Contract Types](https://github.com/CWolfs/MissionControl/issues/748)
  - `ContractTypes/ExcludeContractTypes` lets players and modpacks exclude **any** procedural contract type - vanilla, Mission Control's bundled types, or custom contract types added by other mods - from contract generation on local contract boards and new travel breadcrumbs (see [Contract Types settings](/mission-control/settings/#contract-types))
  - `CustomContractTypes/Enable` toggles all procedural custom contract types on or off in one switch without breaking existing saves, Flashpoints or story contracts
- [Custom Contract Types: Developer Mode](https://github.com/CWolfs/MissionControl/pull/642)
  - Shows certain custom contract type logic errors much more clearly when making contract types
  - Set with `CustomContractTypes/DeveloperMode` in the `settings.json`
- [Custom Contract Types: Accessibility](https://github.com/CWolfs/MissionControl/issues/641)
  - `CustomContractTypes/Accessibility/AllowCameraShake` - when set to `false` this disables the shake from the `CameraShake` Result

## ⚡ Improvements

- [Random Spawns: Redeveloped Random Spawns and pathfinding system](https://github.com/CWolfs/MissionControl/issues/746)
  - Rebuilt how Mission Control checks where units can spawn and walk, building a single map of reachable ground per contract instead of running vanilla pathfinding over and over - removing long loading stalls and spawn timeouts ([#476](https://github.com/CWolfs/MissionControl/issues/476))
  - Across all 85 vanilla maps, spawn placement is roughly **88-91% faster (8-11x)** on standard contracts and **92-97% faster (12-32x)** on heavy Bigger Drops, Extended Lances and Additional Lances contracts
  - Better support for large lances (4, 8 and 12+ units) so big drops fit together cleanly instead of failing or scattering across the map
  - Vehicles are now checked against vehicle movement limits instead of mech movement limits, so they aren't dropped onto steep terrain they can't drive off
- [Random Spawns: Keep away from enemy turrets and reinforcement triggers](https://github.com/CWolfs/MissionControl/issues/383)
  - Player and friendly lances now try to spawn well clear of enemy turrets, enemy spawn areas and ambush/reinforcement trigger zones (partially addressing [#443](https://github.com/CWolfs/MissionControl/issues/443)) - preferring clear ground for both the lance and its individual units, and only getting closer if a map is too tight
- [Random Spawns: Don't drop on top of other beacons in Target Acquisition](https://github.com/CWolfs/MissionControl/issues/292)
  - The player lance now tries to avoid Beacons 2 and 3 when spawning around Beacon 1, so you shouldn't drop straight onto the other beacons anymore
- [Dynamic Withdraw: Improved positioning of the extraction zone](https://github.com/CWolfs/MissionControl/issues/408)
  - Previously, the zone often wasn't in a great position for the player
  - Now, only enemies within range influence the position and it tries not to put the zone behind the enemy lances
  - The default min and max distances have been tweaked
- [Custom Contract Types: Region zones now show on the terrain](https://github.com/CWolfs/MissionControl/issues/369)
  - Custom regions, such as in Blackout, didn't show the boundary and hex fill like vanilla regions do
  - `NormalRegion` also supports `ShowPreviewOfRegionWhenInactive` and `ShowHexWhenActive`
- [Custom Contract Types: Multiple authors can be shown in the loading screen](https://github.com/CWolfs/MissionControl/pull/659)
- [Dialogue: BT dialogue interpolation for async dialogue](https://github.com/CWolfs/MissionControl/issues/563) and [full Mission Control dialogue support for async dialogue](https://github.com/CWolfs/MissionControl/issues/609)
  - In vanilla BT the async dialogue (the dialogue that appears on the left of the screen) doesn't interpolate its text. It now supports both vanilla interpolation and Mission Control's dynamic interpolation, dead-speaker rebinding and skip handling
- [Contract Builder: `Delay` Result supports different `SkipIf` trigger types](https://github.com/CWolfs/MissionControl/issues/585)
  - The `SkipIf` conditions can be checked from the contract start, only during the delay, or at the end of the delay
- [Contract Builder: `Delay` Result supports CompleteEarly and Cancel triggers](https://github.com/CWolfs/MissionControl/issues/597)
  - Complete the delay early and run its `Results`, or cancel it entirely and run nothing
- [Contract Builder: `SetTeamByTag` Result now supports `AbstractActor` team transfers](https://github.com/CWolfs/MissionControl/issues/729)
- Contract Builder: `TagUnitsInRegion` Result now supports tagging units (Mechs, vehicles and turrets) as well as buildings
- Contract Builder: `SetUnitsInRegionToBeTaggedObjectiveTargets` Result now supports `ExcludedTags` and clamps or auto-succeeds linked `DestroyXUnits` objectives if collateral damage leaves too few eligible buildings
- Contract Builder: Optional `RegionGuid` camera focus and highlight/beacon fallback support on `Generic`, `DestroyXUnits` and `DefendXUnits` objectives
- [Contract Builder: `EndContractRetreat` Result supports overriding good faith / bad faith](https://github.com/CWolfs/MissionControl/issues/643)
- [Contract Builder: Triggers support `TriggerOnlyOnce`](https://github.com/CWolfs/MissionControl/issues/682)
  - Triggers still only trigger once by default but can now be set to trigger multiple times
- [Contract Builder: Dialogue Activator supports `IsInterrupt`](https://github.com/CWolfs/MissionControl/issues/684)
- [Contract Builder: `SimpleLanceSpawner` Node supports Employer's Ally](https://github.com/CWolfs/MissionControl/issues/662)
- [Contract Builder: Props update the terrain mask](https://github.com/CWolfs/MissionControl/issues/660)
  - A mech walking over a custom bridge is no longer treated as standing in the water under it
- Contract Builder: Mounted turrets now collapse when the building under them is destroyed
  - Instead of being left floating in mid-air, turrets mounted on a destroyed building are destroyed and hidden cleanly
- Contract Builder: Relationship changes now refresh HUD pips, 3D highlight outlines, blips, Fog of War, visibility and phase track icons immediately
  - Changing team hostility mid-combat with `SetRelationship` or `SetAllTeamsRelationship` (and restoring it on mid-combat save reload) now updates unit colours, outlines and visibility right away instead of waiting for the next turn
- Custom Contract Types: Optimised contract type loading performance
- Contract Builder: Lance spawner units now spawn at their exact positions
- Contract Builder: `IsPrimaryObjective` is now hooked up to objectives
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

- [Contract Generation: Map requirement checks could remove contracts from later maps](https://github.com/CWolfs/MissionControl/issues/747)
- [Random Spawns: Units spawning half in the ground](https://github.com/CWolfs/MissionControl/issues/380)
  - Fixed ground height validation, spawn bailout state and vehicle ground alignment
- [Random Spawns: Rare spawns in deep water](https://github.com/CWolfs/MissionControl/issues/272)
  - Stopped spawn pathfinding bailouts from placing units onto unvalidated or deep-water hexes
- [Random Spawns: Stranded spawns on cliffs and out-of-boundary extra units](https://github.com/CWolfs/MissionControl/issues/291)
  - Fixed vanilla long-range pathfinder cliff-walking checks, Bigger Drops / Extended Lances world-vs-local spawn coordinates and unvalidated fallback bailouts
- [Random Spawns: Units could spawn on top of urban building rooftops](https://github.com/CWolfs/MissionControl/issues/742)
  - Stopped intact urban building rooftops from being treated as valid spawn points, while still allowing road bridges and destroyed building ruins
- [Random Spawns: Vehicles could spawn stuck or marooned on steep terrain](https://github.com/CWolfs/MissionControl/issues/743)
  - Vehicles now use their own slope and terrain rules instead of mech pathfinding - in testing across all 85 vanilla maps, ~22% of mech-approved spawn spots trapped or stranded vehicles, dropping to 0% with the new vehicle checks
- [Random Spawns: Fixes for small maps, map edges and base spawn targets](https://github.com/CWolfs/MissionControl/issues/744)
  - Fixed base spawn targets that sat inside buildings, improved placement on tight maps where the ideal distance doesn't fit, and worked around a vanilla bug with multi-part map boundaries
- [Random Spawns: Enemy lances spawning too close to the player or on top of other lances](https://github.com/CWolfs/MissionControl/issues/745)
  - Enemy lances now try to keep at least 250m away from the player lance (150m on tight maps) and lances try to space out instead of overlapping each other
- [Random Spawns: `SpawnObjectsAroundTarget` spawner sometimes threw errors](https://github.com/CWolfs/MissionControl/issues/477) (plus search-widening, missing-target, multi-plot and proximity-check fixes in [#722](https://github.com/CWolfs/MissionControl/issues/722), [#736](https://github.com/CWolfs/MissionControl/issues/736) and [#738](https://github.com/CWolfs/MissionControl/issues/738))
- [Bigger Drops: Second player lance occasionally spawned isolated](https://github.com/CWolfs/MissionControl/issues/386)
  - Fixed dead search-widening attempts in `SpawnLanceAroundTarget`, tightened lance clustering and preferred near-target fallback for the second player lance
- [Blackout: Mission autofailed on turn 1 if dropping with only 1 mech](https://github.com/CWolfs/MissionControl/issues/376)
  - `OccupyRegionObjective` unit counts are now clamped down to the deployed player unit count once opening spawns settle
- [Blackout: Mid-activation team-swap soft lock](https://github.com/CWolfs/MissionControl/issues/711)
- [Solo Duel: Life Lesson - Player pilot death prevention was broken](https://github.com/CWolfs/MissionControl/issues/650)
- [Dynamic Dialogue: Mod-loaded PNG and DDS portraits showed black](https://github.com/CWolfs/MissionControl/issues/705)
  - Dynamic pilot casts now resolve portraits through `PilotDef.GetPortraitSprite`, BattleTech's `DataManager` and ModTek manifest entries (with PNG, JPG and DXT1/DXT5 DDS support) instead of only checking loose PNGs in `StreamingAssets`
- [Dynamic Dialogue: Race condition with the CustomUnits DEPLOY actor caused an infinite loop](https://github.com/CWolfs/MissionControl/issues/708)
  - When CustomUnits has manual deployment enabled it adds a temporary fake actor to the player lance. This shifted all the pilots by one so the wrong pilots were bound to the dialogue
- [Dynamic Dialogue: Infinite loop when all lance pilots were dead during rebinding](https://github.com/CWolfs/MissionControl/issues/709)
- [Dynamic Dialogue: Dead pilot name was still shown in other speakers' text](https://github.com/CWolfs/MissionControl/issues/712)
- [Dynamic Dialogue: Fixed interpolation groups, target faction lookup, dead commander rebinding and null lance slots](https://github.com/CWolfs/MissionControl/issues/732)
- [Additional Lances: `ShowObjectiveOnLanceDetected` showed enemy AL objectives when any enemy lance was spotted](https://github.com/CWolfs/MissionControl/issues/537)
  - Now matches the exact lance GUID and respects allied vision sharing
- [Dynamic Withdraw & Hot Drop Protection: `IncludeContractTypes` and `ExcludeContractTypes` were ignored](https://github.com/CWolfs/MissionControl/issues/730)
- [Extended Boundaries: Contract override `IncreaseBoundarySizeByPercentage` was read as an integer](https://github.com/CWolfs/MissionControl/issues/723)
- [Follow Player AI: Fixed `Alternative` pathfinding, sprint logic, hardcoded timeout and null guards](https://github.com/CWolfs/MissionControl/issues/731) (and [#739](https://github.com/CWolfs/MissionControl/issues/739))
- [Version Check: Non-JSON responses could reset `Main.Settings` and prerelease version tags crashed the main menu](https://github.com/CWolfs/MissionControl/issues/734)
- [Settings Override: Missing settings, unsorted boundary overrides and float truncation](https://github.com/CWolfs/MissionControl/issues/733)
- [Save Support: Fixed `DialogueActivator` re-triggering, stale `EncounterRules` and wiped `objectiveList` on mid-combat save reload](https://github.com/CWolfs/MissionControl/issues/726) (and [#727](https://github.com/CWolfs/MissionControl/issues/727))
- [Custom Data: Duplicate contract type build key crashed deferred loading](https://github.com/CWolfs/MissionControl/issues/725)
- Custom Contract Types: Units spawned in front of the player at the start of a contract are now visible
- [Contract Builder: `SetTeamByLanceSpawnerGuid` Result could crash](https://github.com/CWolfs/MissionControl/issues/587)
  - This could happen if the result was inside a `Delay` Result
- [Contract Builder: `Delay` Result triggered by round or phase was off by 1](https://github.com/CWolfs/MissionControl/issues/677)
- [Contract Builder: `SetStatusAtRandom` Result could infinitely loop](https://github.com/CWolfs/MissionControl/issues/694) (and stop instead of retrying missing GUIDs in [#721](https://github.com/CWolfs/MissionControl/issues/721))
- [Contract Builder: `ObjectiveStatuses` Conditional broke if watching for only failure states](https://github.com/CWolfs/MissionControl/issues/698) (plus fixes for `NotInContractObjectivesAreSuccesses` and stale status checks in [#720](https://github.com/CWolfs/MissionControl/issues/720))
- [Contract Builder: `ContractEdit` Node ignored its `Guid`](https://github.com/CWolfs/MissionControl/issues/718)
  - An `ExecuteGameLogic` Result could never find the node by `EncounterGuid`
- [Contract Builder: Fixed `EncounterObjectStateChangeMessage` double-publishing, `SetTeamByLanceSpawnerGuid`, `SetTeamByTag`, `TriggerResultAtRandom` and objective target result bugs](https://github.com/CWolfs/MissionControl/issues/728) (and [#724](https://github.com/CWolfs/MissionControl/issues/724), [#735](https://github.com/CWolfs/MissionControl/issues/735))
- Contract Builder: Regions in chunks that are set to inactive are now also set to inactive
- [Contract Builder: Building and destructible lookups missed Urban Warfare objects under `OBJECTS`](https://github.com/CWolfs/MissionControl/issues/741)
  - Affects `DestroyXDestructibles`, `DestroyBuildingsAtLanceSpawns`, `TagUnitsInRegion` and `SetUnitsInRegionToBeTaggedObjectiveTargets` on Urban Warfare maps
- Contract Builder: Stability fixes across props, custom buildings, dropships, artillery, decision dialogue, `SwapTeams` and `DestroyXDestructibles` objectives
- [UI & Stability: Fixed contract type credits panel NREs and missing null guards across overrides, portraits and building destruction](https://github.com/CWolfs/MissionControl/issues/737) (and [#740](https://github.com/CWolfs/MissionControl/issues/740))
- [Vanilla: `ContractObjectiveOverride`'s `isPrimary` was never applied to the objective](https://github.com/CWolfs/MissionControl/issues/680)
- [Vanilla: Some maps have bad data with no initial `encounterObjectGuid`](https://github.com/CWolfs/MissionControl/issues/570)
  - The vanilla game has code to fix this but it runs too late. Mission Control now fixes it when it's detected
- [`GetRandom` could go out of bounds on an empty list](https://github.com/CWolfs/MissionControl/issues/669)

## 📝 Documentation / Website

- The website has been completely rebuilt. Mission Control and the [Designer](/designer/) now share the same website
- All the old documentation and release posts have been moved over and the old links redirect to the new pages
- Added Designer and [MC Prop Studio](/designer/prop-studio/overview/) documentation, plus guides for Props & Buildings and JSON-defined custom items in Designer

## 🆙 Upgrade Instructions

This is a big update so replacing the whole folder is the safest approach. Make sure you are running **ModTek v3.0 or later** (v4.x recommended).

- If you're using MC without a modpack and none of your own changes, just delete the MC folder and move the new one into your `Mods` folder
- If you're using MC as part of a modpack, let the modpack authors update MC for you (using the below guide)
- If you're using MC without a modpack but you've made some of your own changes to the configs, or you're a modpack author:
  - Copy into your `Mods/MissionControl` folder:
    - `MissionControl.dll`
    - `BTAssetReader.Core.dll`
    - `BTAssetReader.Unity.dll`
    - `mod.json`

### Copy the new `props` folder

- Copy the `props` folder to your `Mods/MissionControl` folder

### Copy the new asset bundle

- Copy `bundles/common-assets-bundle` to the `bundles` folder

### Copy the bundled custom contract types and enum addendum

- Copy and overwrite `overrides/enums/ContractType.json` (required to register `HoldTheLine`, `GuerillaWarfare` and `ArtilleryAssault` - if you edited this file, merge the new entries `10003`, `10004` and `10006`)
- Copy and overwrite `contractTypeBuilds/Blackout` (re-saved with Designer - if you edited the old Blackout build files, remake your changes in the new files)
- Copy the three new custom contract types into your `Mods/MissionControl` folder:
  - `contractTypeBuilds/ArtilleryAssault`, `contractTypeBuilds/GuerillaWarfare` and `contractTypeBuilds/HoldTheLine`
  - `overrides/contracts/artilleryassault`, `overrides/contracts/guerillawarfare` and `overrides/contracts/holdtheline`
  - `overrides/encounterLayers/artilleryassault`, `overrides/encounterLayers/guerillawarfare` and `overrides/encounterLayers/holdtheline`

### Update dialogue and Solo Duel Life Lesson

- Copy and overwrite `dialogue/AllyDrop.json` (adds ally drop lines for `HoldTheLine`, `GuerillaWarfare` and `ArtilleryAssault` - merge if you customised it)
- Copy and overwrite `overrides/contracts/soloduel/SoloDuel_LifeLesson.json`

### Update the settings.json

Edit `settings.json` (and/or your `settings.user.json` / `settings.modpack.json` overrides) with the following:

#### Under `AdditionalLances` update and add:

```json
"ExcludeFromAutocomplete": ["DefendBase", "FireMission", "HoldTheLine", "GuerillaWarfare", "ArtilleryAssault"],
"FactionOverrides": {},
"LanceSizeOverrides": {}
```

#### Under `ExtendedBoundaries` update and add:

```json
"ExcludeContractTypes": ["SoloDuel", "DuoDuel", "HoldTheLine", "GuerillaWarfare", "ArtilleryAssault"],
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
"ContractTypes": {
  "ExcludeContractTypes": []
},
"CustomContractTypes": {
  "Enable": true,
  "DeveloperMode": false,
  "Accessibility": {
    "AllowCameraShake": true
  }
},
```

- `ContractTypes.ExcludeContractTypes` accepts any procedural contract type name (vanilla or custom, e.g. `["SoloDuel", "CaptureEscort"]`) to prevent it from generating on contract boards or new travel breadcrumbs. See [Settings](/mission-control/settings/#contract-types) for details.
