---
title: "Can Units See Target Units Conditional"
sidebar:
  label: "Can Units See Target Units"
audit: checked
---

The `CanUnitsSeeTargetUnits` conditional (using vanilla BattleTech's `CanUnitsSeeTargetUnitsConditional`) checks whether any unit carrying all `SpotterTags` currently has visibility to any unit carrying all `TargetTags`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `CanUnitsSeeTargetUnits` | Conditional type identifier. |
| `SpotterTags` | false | `[]` | Encounter tags identifying the spotting units. |
| `TargetTags` | false | `[]` | Encounter tags identifying the target units to be spotted. |

## Example

```json
"Conditionals": [
  {
    "Type": "CanUnitsSeeTargetUnits",
    "SpotterTags": [
      "garrison_patrol"
    ],
    "TargetTags": [
      "player_lance"
    ]
  }
]
```
