---
title: "Encounters & Plots"
description: "How contract type builds split shared logic and per-map overrides, plus Encounter Boundaries, Plots, Chunks and exporting templates."
sidebar:
  order: 1
---

A custom contract type in Designer can run on one map (typical for story missions) or across many maps (like procedural contract types such as `Blackout` or `HoldTheLine`). Understanding how Designer separates shared encounter logic from per-map placement keeps multi-map authoring clean and maintainable.

## Two-File Build Structure

When you click **Save** in Encounter Designer, Designer writes two `.jsonc` files under `mcData/contractTypeBuilds/<ContractTypeName>/`:

1. **`common.jsonc` (shared across all maps)** - holds `Metadata`, `GlobalData` (`ContractObjectives`), `Chunks` and their non-positional `Nodes`, and `Triggers` (with `Conditionals` and `Results`).
2. **`<EncounterLayer.UIName>.jsonc` (per-map overrides)** - holds the `Overrides` array for that specific map: active `Plots`, placed `Props`, and map-specific positions, rotations and dimensions for `SimpleLance` spawners (including `SpawnPointPositions`, `SpawnPointRotations` and `MountOn`), `Normal` regions, `Boundary` regions, `Route` waypoints and `Dialogue` gizmo hints.

*(Never name an encounter layer's `UIName` `common` - that filename is reserved for the shared file.)*

If you reorder or add chunks/nodes while editing one map, Designer's `SiblingOverrideMigrator` automatically updates sibling map override files in the same contract type folder so their indices stay in sync.

## Encounter Boundary

Every encounter needs a playable area inside BattleTech's `2048 × 2048` map grid:

1. Right-click **Chunks** -> **Create New Chunk...** -> **Encounter Boundary**.
2. Right-click the new chunk -> **Create New Node...** -> **Region** -> **Boundary**.
3. Position the boundary centre with the **Position (`R`)** handle and adjust **Width** and **Length** in the Inspector (defaults to `1000 × 1000`).

The boundary renders as a stacked rectangular fence in 3D. You can toggle its visibility anytime using the **Boundary Visibility** button in the top tools strip while working inside the map.

## Plots & Plot Variants

Many vanilla BattleTech maps include built-in **Plots** - pre-made bases, turret towers, industrial compounds or landmarks grouped into switchable **Plot Variants**.

1. Switch to the **Plots** tab on the right-hand panel.
2. Tick or untick **Active** on any Plot Variant to toggle those vanilla map structures live in the 3D viewport.
3. Whenever you change a Plot Variant, Designer displays a **Map Metadata Requires Rebuilding** banner - click **Rebuild** so BattleTech's terrain/building height grid and region gizmos recalculate against the newly enabled or hidden buildings.

Active Plot Variants are saved per map inside `<EncounterLayer.UIName>.jsonc`.

## Working with Chunks

Chunks are the organisational and activation containers for your encounter's nodes. Right-click **Chunks** -> **Create New Chunk...** to pick a subtype:

| Chunk subtype | Purpose |
| --- | --- |
| `Container` | General-purpose container for objectives, regions, dialogue, routes, generators, combat state nodes or mixed logic. |
| `PlayerLance` | Holds the `Player1` lance spawner (hardcoded GUID `76b654a6-4f2c-4a6f-86e6-d4cf868335fe`). Right-click it -> **Create From Template...** -> **Player Lance - 4 Units** (or **8 Units**). |
| `Lance` | Holds an enemy, allied or neutral lance spawner and any closely related nodes. |
| `DestroyWholeLance` | Pairs a lance spawner with a `DestroyLance` objective in one chunk. |
| `EncounterBoundary` | Holds the map's `Boundary` region node. |
| `Placement` | Holds `SwapPlacement` (`EncounterStructure`) nodes that swap `TargetGuid1` and `TargetGuid2` before the encounter begins (for example swapping player and enemy spawn areas on specific contracts). |
| `Dialogue` | Groups dialogue nodes (selectable in the Chunk Inspector's `SubType` dropdown; also created by **Create From Template... -> Default Dialogue**). |

### Key Chunk Settings

- **`StartingStatus`**:
  - `Active` (default) - active immediately when the contract starts.
  - `Inactive` - stays dormant (spawners do not drop, objectives stay hidden) until activated later by a Trigger Result such as [`SetStatus`](/reference/results/set-status-result/) or [`SetStatusAtRandom`](/reference/results/set-status-at-random-result/).
  - `Finished` - starts already completed/closed.
- **`ControlledByContract`**: Exposes the chunk to the contract override JSON's `chunkList` so individual contracts built on this contract type can switch the chunk on or off (overriding `StartingStatus`). Enabling this requires a GUID (Designer generates one automatically if blank).
- **`ConflictsWith`**: Lists other Chunk GUIDs that are mutually exclusive with this chunk. When this chunk activates, objectives inside conflicting chunks are marked non-primary so they cannot soft-lock victory.
- **`OnActiveExecute`**: Inline actions that fire once the first time the chunk transitions to `Active`:
  - **Dialogue**: Plays a dialogue node (`DialogueGUID` + `IsInterrupt`).
  - **SetChunkStateAtRandom**: Sets a random chunk from `ChunkGUIDs` (excluding self and conflicting chunks) to `Active`, `Inactive` or `Finished`.

## Validation & Exporting Contract Override Templates

When you click **Save**, Designer runs `ContractTypeValidator` and warns you if any critical rule is broken:

- A `Player1` spawner with GUID `76b654a6-4f2c-4a6f-86e6-d4cf868335fe` must exist inside a `PlayerLance` chunk.
- Every `ControlledByContract` chunk must have a GUID.
- All node GUIDs must be unique across the encounter.
- At least one **Contract Objective** must exist under **Global Data**, and every Objective node must reference a valid Global Data `ContractObjectiveGuid`.

Once your encounter is saved cleanly, click **Export Template** on the top bar. Designer writes a starter BattleTech `ContractOverride` JSON into `ExportDirectory` pre-populated with:

- `contractObjectiveList` and `objectiveList` matching your Global Data and Objective nodes
- `chunkList` entries for every `ControlledByContract` chunk
- `dialogueList` entries for every Dialogue node (with example text if `GenerateWithExampleDialogue` is enabled)
- `lanceOverrideList` entries for every team's `SimpleLance` spawners and `SpawnPointGuids`
- Optional `cameraFocusHelperList` listing transformable node names and GUIDs for easy copy-pasting into dialogue camera focus fields
