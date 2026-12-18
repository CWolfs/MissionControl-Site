---
title: "Lances & Spawners"
description: "Place player, enemy, allied, vehicle and turret lances, wire SpawnPointGuids to contract overrides, and assign AI Orders and Patrol Routes."
sidebar:
  order: 2
---

Every unit group in Designer - player lances, enemy reinforcements, allied drops, vehicles and turrets - uses the same **`Spawner` -> `Simple Lance`** (`SimpleLance`) node.

## Player Lance Setup

BattleTech requires the player lance spawner to live inside a `PlayerLance` chunk and carry the hardcoded GUID `76b654a6-4f2c-4a6f-86e6-d4cf868335fe`.

The quickest way to create one:

1. Right-click **Chunks** -> **Create New Chunk...** -> **Player Lance**.
2. Right-click the new chunk -> **Create From Template...** -> **Player Lance - 4 Units** (or **Player Lance - 8 Units** if designing for Bigger Drops).
3. Position the lance spawner and fine-tune each individual `UnitSpawn` gizmo on the terrain.

## Creating Enemy, Ally, Vehicle & Turret Lances

1. Select or create a `Lance`, `DestroyWholeLance` or `Container` chunk (set its `StartingStatus` to `Inactive` if the lance should arrive later as reinforcements).
2. Right-click the chunk -> **Create New Node...** -> **Spawner...** -> **Simple Lance**.
3. Right-click the new spawner -> **Create New Spawn** for each unit slot (`UnitSpawn1`, `UnitSpawn2`, ...). Drag-reordering `UnitSpawn` children in **Structure** reorders their `SpawnPointGuids`.
4. Configure the spawner in the **Inspector**:

| Field | What it controls |
| --- | --- |
| `Team` | Which side owns the lance. Mission Control supports `Player1`, `Target`, `TargetAlly`, `Employer`, `EmployersAlly`, `NeutralToAll` and `HostileToAll` (note: `Player2` and `World` appear in the dropdown but are not supported by Mission Control). Gizmos are colour-coded by team in 3D. |
| `SpawnUnitTypeHint` | Designer-only hint (`Mech`, `Vehicle`, `Turret`, `Structure`, `Effect`). Updates the 3D gizmo model and sets the default tags/unit types when you click **Export Template** (for example `lance_type_turret` + `unitType: "Turret"` for turrets). Ignored by Mission Control at runtime. |
| `SpawnType` | How the lance enters combat: `Leopard` (dropship), `DropPod`, or `Instant` (spawns directly at each spawn point). |
| `PreciseSpawnPoints` | Off (`false`, default): unit spawns snap to the nearest BattleTech hex point on the ground. On (`true`): spawns at exact XYZ coordinates with **no** hex snapping or terrain height correction - useful for turrets mounted on specific structures. |
| `AlertLanceOnSpawn` | Puts an AI lance into alert state immediately on spawn so combat/hunting behaviours run right away (ignored for `Player1`). |
| `Tags` | Encounter tags copied onto the lance and every spawned unit - essential for targeting units from Triggers, Conditionals, Results and AI Orders. |

### Mounting Units on Buildings or Turret Towers (`MountOn`)

Select an individual `UnitSpawn` child in **Structure** to set its `Position`, `Rotation` or **`MountOn`** field:

- Enter a full Unity scene path to a map object (for example a vanilla turret tower mount) and press **`Enter`** to apply.
- Mission Control places that unit directly on top of the target object's collider at runtime. (In v1.6.0, turrets mounted on a custom destructible building also collapse cleanly if that building is destroyed.)

## Linking Spawners to Your Contract Override JSON

When you click **Export Template**, Designer matches every `SimpleLance` spawner into the corresponding team's `lanceOverrideList` (`player1Team`, `employerTeam`, `employersAllyTeam`, `targetTeam`, `targetsAllyTeam`, `neutralToAllTeam`, `hostileToAllTeam`):

- `lanceSpawner.EncounterObjectGuid` matches the spawner node's `Guid`.
- Each entry in `unitSpawnPointOverrideList` matches its corresponding `UnitSpawn` `Guid` from `SpawnPointGuids`.
- The player lance exports as `"Manual"` with `"mechDef_None"` / `"pilot_default"` so the player picks their own lance. Non-player lances default to `"Tagged"` using tags based on `SpawnUnitTypeHint` - edit the exported contract JSON to choose specific `LanceDef`s, `MechDef`s, pilots or tags.

## Patrol Routes & AI Orders

### Building a Patrol Route

1. Right-click any Chunk -> **Create New Node...** -> **Navigation...** -> **Route**.
2. Right-click the `Route` node -> **Create New Route Point** to add waypoints (`RoutePoint1`, `RoutePoint2`, ...), move them along the map with `R`, and drag-reorder them in **Structure** to adjust the path order.
3. Choose **`TransitType`** (`OneWay`, `Circuit`, or `PingPong`) and toggle **Visualise Route Path** to see the green path line in the viewport.

### Assigning AI Orders on Spawn

In any non-player `SimpleLance` Inspector, add **AI Orders** to control how the lance behaves from the moment it spawns:

- **`SetBehaviourTree`** - assigns a behaviour tree (for example `CoreAITree`, Mission Control's [`BreakthroughAITree`](/mission-control/features/ai-behaviours/#breakthrough-ai-breakthroughaitree) for advancing columns, `FollowRouteAITree`, `FollowRouteOppFireAITree`, `PatrolAndShootAITree`, `FleeAITree` or `DoNothingTree`).
- **`SetPatrolRoute`** - links a `Route` node by GUID, with `FollowForward`, `ShouldSprint` and `StartAtClosestPoint`.
- **`StayInsideRegion`** - keeps the lance inside a `Normal` Region node.
- **`PrioritiseTaggedUnit`** - raises targeting priority on units or buildings matching `Tags` (`Priority > 0` is required for AI units to attack buildings).
- **`MagicKnowledgeByTag`** - adds or removes automatic sensor/LOS knowledge of tagged units or buildings.

You can also change a lance's behaviour tree or patrol route dynamically mid-combat using the [`SetAIBehaviourTree`](/reference/results/set-ai-behaviour-tree-result/) and [`SetAIPatrolRoute`](/reference/results/set-ai-patrol-route-result/) Trigger Results. See the full [AI Orders reference](/reference/ai-orders/) for every property.
