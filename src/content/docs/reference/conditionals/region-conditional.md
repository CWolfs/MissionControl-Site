---
title: "Region Conditional"
sidebar:
  label: "Region"
audit: checked
---

The `Region` conditional (using vanilla BattleTech's `RegionConditional`) checks whether a unit entered or exited a region matching `RegionGuid` and/or `RegionTags`, optionally restricted to units carrying `UnitTags`.

Pair it with region triggers such as `OnRegionEntered` or `OnRegionExited`. To check whether a group of units currently occupies a region on any trigger, see [`RegionOccupyStatus`](/reference/conditionals/region-occupy-status-conditional/).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `Region` | Conditional type identifier. |
| `RegionGuid` | false | `null` | Encounter GUID of an exact `Region` node to match. Omit to match by `RegionTags` instead. |
| `MovementType` | true | `""` | Movement event to match: `Entered`, `Exited` or `Both`. |
| `RegionTags` | false | `[]` | Optional encounter tags required on the region. |
| `UnitTags` | false | `[]` | Optional encounter tags required on the unit entering or exiting the region. |

## Example

```json
"Conditionals": [
  {
    "Type": "Region",
    "RegionGuid": "11223344-5566-4777-8888-9999aaaabbbb",
    "MovementType": "Entered",
    "UnitTags": [
      "player_lance"
    ]
  }
]
```
