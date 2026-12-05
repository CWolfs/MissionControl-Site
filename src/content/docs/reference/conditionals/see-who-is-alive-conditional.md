---
title: "See Who Is Alive Conditional"
sidebar:
  label: "See Who Is Alive"
audit: checked
---

The `SeeWhoIsAlive` conditional (using vanilla BattleTech's `SeeWhoIsAliveConditional`) counts how many units carrying all `UnitTags` are currently alive and compares that count against `NumberAlive`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SeeWhoIsAlive` | Conditional type identifier. |
| `UnitTags` | false | `[]` | Encounter tags selecting the units to count. |
| `Operation` | true | `Equal` | Comparison operator (`BattleTech.Operator`): `Equal`, `NotEqual`, `LessThan`, `GreaterThan`, `LessThanOrEqual` or `GreaterThanOrEqual`. |
| `NumberAlive` | true | `0` | Unit count threshold to compare the surviving tagged units against. |

## Example

```json
"Conditionals": [
  {
    "Type": "SeeWhoIsAlive",
    "UnitTags": [
      "escort_convoy"
    ],
    "Operation": "GreaterThanOrEqual",
    "NumberAlive": 2
  }
]
```
