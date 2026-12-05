---
title: "Modify Unit Evasion Ticks By Tag Result"
sidebar:
  label: "Modify Unit Evasion Ticks By Tag"
audit: checked
---

The `ModifyUnitEvasionTicksByTag` result adds or subtracts evasion pips on every actor (`AbstractActor`) carrying **all** of the specified encounter tags.

The resulting evasion count is clamped so it never drops below `0`, and an `EvasiveChangedMessage` is published so the HUD updates immediately.

:::note[Replaces deprecated `ModifyLanceEvasionTicksByTag`]
`ModifyLanceEvasionTicksByTag` is still accepted for backwards compatibility (with a deprecation warning in the logs) and redirects to `ModifyUnitEvasionTicksByTag`. Use `ModifyUnitEvasionTicksByTag` in new builds.
:::

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `ModifyUnitEvasionTicksByTag` | Result type identifier. |
| `Tags` | true | `[]` | Encounter tags used to select units. A unit must carry **all** listed tags to be modified. |
| `Amount` | true | `0` | Number of evasion pips to add (positive) or remove (negative). |

## Example

```json
{
  "Type": "ModifyUnitEvasionTicksByTag",
  "Tags": [
    "lance_scout"
  ],
  "Amount": 2
}
```
