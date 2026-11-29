---
title: "Tonnage By Tag Conditional"
sidebar:
  label: "Tonnage By Tag"
audit: checked
---

The `TonnageByTag` conditional sums the chassis tonnage of every Mech, vehicle, and turret matching all specified encounter tags, then compares that total against a threshold. Buildings have no tonnage and are skipped.

If `Tags` is empty, the conditional returns `false`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `TonnageByTag` | Conditional type identifier. |
| `Tags` | true | `[]` | Encounter tags used to select units. A unit must have **all** listed tags to be included (matched case-sensitively by BattleTech's encounter tag query). |
| `Operation` | false | `GreaterThanOrEqualTo` | Comparison against `TonnageValue`: `GreaterThanOrEqualTo` passes when total tonnage is at least `TonnageValue`; `LessThanOrEqualTo` passes when total tonnage is at most `TonnageValue`. |
| `TonnageValue` | false | `0` | Tonnage threshold (in tons) to compare the matched units against. Legacy alias: `Tonnage`. |
| `OnlyAliveUnits` | false | `true` | When `true`, dead units are excluded from the total. Legacy alias: `OnlyAlive`. |

## Example

```json
"Conditionals": [
  {
    "Type": "TonnageByTag",
    "Tags": [
      "unit_lance_convoy"
    ],
    "Operation": "GreaterThanOrEqualTo",
    "TonnageValue": 200,
    "OnlyAliveUnits": true
  }
]
```
