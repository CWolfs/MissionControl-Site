---
title: "Move Region To Unit Result"
sidebar:
  label: "Move Region To Unit"
audit: checked
---

The `MoveRegionToUnit` result repositions a `Region` at runtime onto a matching unit (or the centroid of matching units) selected by encounter tags or team.

When triggered, Mission Control moves the region (clamped inside the map boundary), rebuilds its hex overlay, encounter cells and dangerous terrain mask (while preserving any overlapping dangerous regions), syncs unit occupancy (`occupiedRegionIdList`), and records the new coordinates on the region's encounter tags so the position survives mid-combat save/reload.

This is particularly useful for telegraphed tracking artillery, moving hazards or dynamic objective zones.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `MoveRegionToUnit` | Result type identifier. |
| `RegionGuid` | true | `""` | Encounter GUID of the `Region` to reposition. |
| `TargetType` | false | `EncounterTags` | How candidate units are selected: `EncounterTags` or `Team`. |
| `TargetTags` | Conditional | `[]` | Required when `TargetType` is `EncounterTags`. Encounter tags used to match candidate units. |
| `MustMatchAllTags` | false | `true` | Used when `TargetType` is `EncounterTags`. When `true`, a unit must have **all** listed `TargetTags`; when `false`, any single matching tag qualifies. |
| `Team` | false | `Player1` | Used when `TargetType` is `Team`. Team name (`Player1`, `Player2`, `Target`, `TargetAlly`, `Employer`, `EmployerAlly`, `NeutralToAll`, etc.) or `Any` (or blank) to match every team. |
| `SelectionMode` | false | `Random` | How the destination is chosen from matching units: `Random`, `ClosestToRegion`, `FurthestFromRegion` or `Centroid` (average position of all matching units). |
| `AliveOnly` | false | `true` | When `true`, dead units are ignored. |
| `OffsetRadius` | false | `0.0` | Optional random horizontal scatter radius in metres around the chosen target position. Clamped to `0` or greater. |

## Examples

### Move an artillery danger zone onto a random living player unit

```json
{
  "Type": "MoveRegionToUnit",
  "RegionGuid": "b7c2d9a1-4e6f-4a8b-9c0d-1e2f3a4b5c6d",
  "TargetType": "Team",
  "Team": "Player1",
  "SelectionMode": "Random",
  "AliveOnly": true,
  "OffsetRadius": 0.0
}
```

### Move a region to the closest tagged unit with slight scatter

```json
{
  "Type": "MoveRegionToUnit",
  "RegionGuid": "b7c2d9a1-4e6f-4a8b-9c0d-1e2f3a4b5c6d",
  "TargetType": "EncounterTags",
  "TargetTags": [
    "VIP_Convoy"
  ],
  "MustMatchAllTags": true,
  "SelectionMode": "ClosestToRegion",
  "AliveOnly": true,
  "OffsetRadius": 12.0
}
```
