---
title: "Region Occupy Status Conditional"
sidebar:
  label: "Region Occupy Status"
audit: checked
---

The `RegionOccupyStatus` conditional (using vanilla BattleTech's `RegionOccupyStatusConditional`) evaluates whether all, some or none of the matching units (selected by `LanceSpawnerGuid` and/or `UnitTags`) are currently inside a specific `Region`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `RegionOccupyStatus` | Conditional type identifier. |
| `RegionGuid` | false | `null` | Encounter GUID of the `Region` to check. |
| `LanceSpawnerGuid` | false | `null` | Optional encounter GUID of a `SimpleLance` spawner whose units must be checked. |
| `UnitTags` | false | `[]` | Optional encounter tags filtering which units are evaluated. |
| `EvaluationType` | true | `""` | Occupancy condition: `AllOccupy` (every matching unit is inside), `SomeOccupy` (at least one matching unit is inside) or `NoneOccupy` (no matching unit is inside). |

## Example

```json
"Conditionals": [
  {
    "Type": "RegionOccupyStatus",
    "RegionGuid": "11223344-5566-4777-8888-9999aaaabbbb",
    "UnitTags": [
      "player_lance"
    ],
    "EvaluationType": "SomeOccupy"
  }
]
```
