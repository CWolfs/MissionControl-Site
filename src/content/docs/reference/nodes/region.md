---
title: "Region"
audit: checked
---
The `Region` node creates regions on the map - either the encounter's playable `Boundary` or hexagonal `Normal` regions used for triggers, objectives, artillery targets, AI bounds and unit/building queries.

## Boundary

Defines the encounter's playable boundary inside BattleTech's `2048 × 2048` map grid.

| Property   | Required | Default    | Details                                                    |
| ---------- | -------- | ---------- | ---------------------------------------------------------- |
| `Name`     | true     | -          | Name of the node used for the Unity game object.           |
| `Type`     | true     | `Region`   | Type of node.                                              |
| `SubType`  | true     | `Boundary` | Subtype of node.                                           |
| `Position` | false    | -          | World or local position of the centre of the boundary.     |
| `Width`    | false    | `800`      | Width of the playable area (maximum around `2000`).        |
| `Length`   | false    | `800`      | Length of the playable area (maximum around `2000`).       |

```json
{
  "Name": "EncounterBoundaryRect",
  "Type": "Region",
  "SubType": "Boundary",
  "Position": {
    "Type": "World",
    "Value": { "x": 0, "y": 0, "z": 0 }
  },
  "Width": 1024,
  "Length": 1024
}
```

## Normal

Defines a hexagonal gameplay region on the terrain (such as an occupation zone, target zone, evac zone, danger zone or trigger area).

| Property                          | Required | Default                | Details                                                                                                                                                                                                                                         |
| --------------------------------- | -------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                            | true     | -                      | Name of the node used for the Unity game object.                                                                                                                                                                                                |
| `Type`                            | true     | `Region`               | Type of node.                                                                                                                                                                                                                                   |
| `SubType`                         | true     | `Normal`               | Subtype of node.                                                                                                                                                                                                                                |
| `Guid`                            | true     | -                      | [UUIDv4](https://www.uuidgenerator.net/) used to reference this region from objectives, triggers, conditionals, results and contract overrides.                                                                                                 |
| `Position`                        | false    | -                      | World or local position of the centre of the region (usually stored in the per-map override `.jsonc`).                                                                                                                                          |
| `Radius`                          | false    | `70`                   | Radius of the hexagonal region in metres (falls back to `70.71` if `<= 0`).                                                                                                                                                                     |
| `RegionDefId`                     | false    | `regionDef_TargetZone` | Controls the terrain highlight colour and hover label. Supported values: `regionDef_Positive`, `regionDef_Negative`, `regionDef_HostileDropZone`, `regionDef_EvacZone`, `regionDef_DangerZone`, `regionDef_CaptureZone`, `regionDef_TargetZone`, `regionDef_EscortZone`, `regionDef_DenialZone`. |
| `ShowHexWhenActive`               | false    | `true`                 | When `true`, displays the terrain hex fill whenever the region is active and linked to a visible, incomplete objective (or when `AlwaysShowRegionWhenActive` is `true`).                                                                        |
| `AlwaysShowRegionWhenActive`      | false    | `false`                | When `true`, keeps the region visible while active even without an active linked objective.                                                                                                                                                     |
| `ShowPreviewOfRegionWhenInactive` | false    | `false`                | When `true`, shows the inactive region preview hint UI (for example "Future Target") before the region becomes active.                                                                                                                          |

:::note
Legacy `Rotation` and `ObjectiveGuid` fields may still appear in older build files, but `RegionBuilder` currently ignores `Rotation` and links regions via the Objective node's `RegionGuid` property instead.
:::

```json
{
  "Name": "Region_Investigate_Blackout",
  "Type": "Region",
  "SubType": "Normal",
  "Guid": "e7e9f35b-7ed8-404e-9dae-69be61de2dd3",
  "RegionDefId": "regionDef_TargetZone",
  "Position": {
    "Type": "World",
    "Value": { "x": -320, "y": 0, "z": 260 }
  },
  "Radius": 160,
  "ShowHexWhenActive": true,
  "AlwaysShowRegionWhenActive": false,
  "ShowPreviewOfRegionWhenInactive": false
}
```
