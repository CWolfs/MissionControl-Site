---
title: "End Combat Retreat Result"
sidebar:
  label: "End Combat Retreat"
audit: checked
---

The `EndCombatRetreat` result immediately ends the contract as a player withdrawal by publishing a `MissionRetreatMessage`, with an optional override for whether the retreat counts as a Good Faith or Bad Faith withdrawal.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `EndCombatRetreat` | Result type identifier. |
| `EffortOverride` | true | - (pass `"None"` for vanilla) | Controls withdrawal resolution: `None` (use BattleTech's normal `IsGoodFaithEffort` check), `GoodFaith` (force a Good Faith withdrawal) or `BadFaith` (force a Bad Faith withdrawal). Must be specified explicitly in JSON. |

## Example

```json
{
  "Type": "EndCombatRetreat",
  "EffortOverride": "GoodFaith"
}
```
