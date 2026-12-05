---
title: "Set Unit Evasion Ticks By Tag Result"
sidebar:
  label: "Set Unit Evasion Ticks By Tag"
audit: checked
---

The `SetUnitEvasionTicksByTag` result sets an exact number of evasion pips on every actor (`AbstractActor`) carrying **all** of the specified encounter tags, and publishes an `EvasiveChangedMessage` so the HUD updates immediately.

:::note[Replaces deprecated `SetLanceEvasionTicksByTag`]
`SetLanceEvasionTicksByTag` is still accepted for backwards compatibility (with a deprecation warning in the logs) and redirects to `SetUnitEvasionTicksByTag`. Use `SetUnitEvasionTicksByTag` in new builds.
:::

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetUnitEvasionTicksByTag` | Result type identifier. |
| `Tags` | true | `[]` | Encounter tags used to select units. A unit must carry **all** listed tags to be updated. |
| `Amount` | true | `0` | Exact number of evasion pips to assign. |

## Example

```json
{
  "Type": "SetUnitEvasionTicksByTag",
  "Tags": [
    "lance_ambush"
  ],
  "Amount": 4
}
```
