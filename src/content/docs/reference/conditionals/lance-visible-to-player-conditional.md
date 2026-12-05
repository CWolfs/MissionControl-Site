---
title: "Lance Visible To Player Conditional"
sidebar:
  label: "Lance Visible To Player"
audit: checked
---

The `LanceVisibleToPlayer` conditional checks whether a specific lance has just become visible to the player (either directly spotted by the player team or via a friendly allied team sharing vision).

Use it on triggers listening for `OnVisibilityLevelIncreased` (which emits a `VisibilityLevelIncreasedMessage`). Mission Control checks that:

- The spotting team is friendly to the local player.
- The resulting visibility level is greater than `VisibilityLevel.None` (for example sensor blip or visual contact) and the local player team currently has visibility to the target unit.
- The target unit's lance GUID matches `TargetLanceGuid` directly or matches the lance GUID derived from a `SimpleLance` spawner GUID (`LanceSpawnerGameLogic.GetLanceGuid(TargetLanceGuid)`).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `LanceVisibleToPlayer` | Conditional type identifier. |
| `TargetLanceGuid` | true | `""` | Encounter GUID of the target lance or its lance spawner. Legacy alias: `LanceGuid`. |

## Example

```json
"Conditionals": [
  {
    "Type": "LanceVisibleToPlayer",
    "TargetLanceGuid": "4e9a1c2d-7b3f-4d8e-9a1b-2c3d4e5f6a7b"
  }
]
```
