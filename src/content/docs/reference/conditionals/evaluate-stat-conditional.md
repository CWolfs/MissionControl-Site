---
title: "Evaluate Stat Conditional"
sidebar:
  label: "Evaluate Stat"
audit: checked
---

The `EvaluateStat` conditional reads a statistic from a BattleTech or Mission Control stat collection and compares it against an expected value.

- For `String` and `Boolean` stats, only `Equals` and `NotEquals` are supported.
- For `Integer` and `Float` stats, all six comparison operators are supported (`Float` values are parsed using invariant culture, `.` as decimal separator).
- If the requested `Scope` is unavailable (for example `Company` or `Flashpoint` in Skirmish), the conditional returns `false`.
- If the stat `Key` does not exist yet in the collection, `Equals` with `Value: ""` returns `true`, and `NotEquals` with a non-empty `Value` returns `true`; all other checks return `false`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `EvaluateStat` | Conditional type identifier. |
| `Scope` | true | `""` | Stat scope to query: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter` (Mission Control's per-contract stat store, persisted in mid-combat saves). |
| `Key` | true | `""` | Name of the statistic to evaluate. |
| `DataType` | true | `""` | Type of the statistic: `Integer`, `Float`, `String` or `Boolean`. |
| `Operation` | true | `""` | Comparison operator: `Equals`, `NotEquals`, `LessThan`, `GreaterThan`, `LessThanOrEqualsTo` or `GreaterThanOrEqualsTo`. |
| `Value` | true | `""` | Target value to compare against (supplied as a string and parsed according to `DataType`). |

## Example

```json
"Conditionals": [
  {
    "Type": "EvaluateStat",
    "Scope": "Encounter",
    "Key": "dc_generators_destroyed",
    "DataType": "Integer",
    "Operation": "GreaterThanOrEqualsTo",
    "Value": "2"
  }
]
```
