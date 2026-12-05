---
title: "Defend X Units Status Conditional"
sidebar:
  label: "Defend X Units Status"
audit: checked
---

The `DefendXUnitsStatus` conditional (using vanilla BattleTech's `DefendXUnitsStatusConditional`) compares the number of surviving units tracked by a `DefendXUnits` objective against its target count plus `XOffset`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DefendXUnitsStatus` | Conditional type identifier. |
| `ObjectiveGuid` | true | `""` | Encounter GUID of the `DefendXUnits` objective to inspect. |
| `XOffset` | true | `0` | Relative integer offset added to the objective's required unit threshold (`relativeComparison`). |
| `Operation` | true | `Equal` | Comparison operator (`BattleTech.Operator`): `Equal`, `NotEqual`, `LessThan`, `GreaterThan`, `LessThanOrEqual` or `GreaterThanOrEqual`. |

## Example

```json
"Conditionals": [
  {
    "Type": "DefendXUnitsStatus",
    "ObjectiveGuid": "33445566-7788-4999-aaaa-bbbbccccdddd",
    "XOffset": 1,
    "Operation": "LessThanOrEqual"
  }
]
```
