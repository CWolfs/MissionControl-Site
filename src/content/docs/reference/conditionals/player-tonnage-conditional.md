---
title: "Player Tonnage Conditional"
sidebar:
  label: "Player Tonnage"
audit: checked
---

The `PlayerTonnage` conditional sums the chassis tonnage of the player's deployed Mechs and vehicles (optionally including allied teams and/or dead units) and compares that total against a threshold. Turrets have no tonnage and are skipped.

To measure tonnage for a specific tagged group of units rather than the player team, see [`TonnageByTag`](/reference/conditionals/tonnage-by-tag-conditional/).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `PlayerTonnage` | Conditional type identifier. |
| `Operation` | true | `""` | Comparison against `TonnageValue`: `GreaterThanOrEqualTo` or `LessThanOrEqualTo`. |
| `TonnageValue` | true | `0` | Tonnage threshold (in tons) to compare the player's drop tonnage against. |
| `OnlyAliveUnits` | false | `true` | When `true`, destroyed units are excluded from the total. |
| `IncludeAllies` | false | `false` | When `true`, includes units belonging to all teams allied with the local player team. |

## Example

```json
"Conditionals": [
  {
    "Type": "PlayerTonnage",
    "Operation": "LessThanOrEqualTo",
    "TonnageValue": 240,
    "OnlyAliveUnits": true,
    "IncludeAllies": false
  }
]
```
