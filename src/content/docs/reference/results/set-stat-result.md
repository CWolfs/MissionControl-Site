---
title: "Set Stat Result"
sidebar:
  label: "Set Stat"
audit: checked
---

The `SetStat` result sets, removes or increments a statistic inside a BattleTech or Mission Control stat collection.

- For `String` and `Boolean` stats, `Set` and `Remove` are supported.
- For `Integer` and `Float` stats, `Set`, `Remove` and `Modify` (additive delta) are supported (`Float` values are parsed with invariant culture, `.` as decimal separator).
- Stats stored in the `Encounter` scope are persisted in mid-combat saves and cleared automatically between contracts.
- If the requested `Scope` is unavailable (for example `Company` or `Flashpoint` in Skirmish), the result safely does nothing.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetStat` | Result type identifier. |
| `Scope` | true | `""` | Target stat scope: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter`. |
| `Key` | true | `""` | Name of the statistic to create, update or remove. |
| `DataType` | true | `""` | Type of the statistic: `Integer`, `Float`, `String` or `Boolean`. |
| `Operation` | true | `""` | Action to perform: `Set` (assign value), `Modify` (add numeric delta for `Integer`/`Float`) or `Remove` (delete the statistic). |
| `Value` | Conditional | `""` | Value (or numeric delta for `Modify`) supplied as a string. Not needed when `Operation` is `Remove`. |

## Example

```json
{
  "Type": "SetStat",
  "Scope": "Encounter",
  "Key": "dc_generators_destroyed",
  "DataType": "Integer",
  "Operation": "Modify",
  "Value": "1"
}
```
