---
title: "Set All Teams Relationship Result"
sidebar:
  label: "Set All Teams Relationship"
audit: checked
---

The `SetAllTeamsRelationship` result toggles a global hostility override that forces **all** teams in the contract to treat one another with the specified `Relationship` (for example turning on a ceasefire with `NEUTRAL` or a free-for-all with `ENEMY`, then turning it off later with `Enabled: false`).

The state is persisted in encounter game-logic data so it **survives mid-combat save/reload**, and immediately refreshes HUD pips, 3D highlight outlines, blips, Fog of War, visibility and phase track icons.

For targeted changes between specific teams, see [`SetRelationship`](/reference/results/set-relationship-result/).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetAllTeamsRelationship` | Result type identifier. |
| `Enabled` | true | `false` | Set `true` to turn the global relationship override on, or `false` to disable it and restore normal hostility rules. |
| `Relationship` | true | `""` | Global hostility applied while `Enabled` is `true`: `FRIENDLY`, `NEUTRAL` or `ENEMY`. |

## Example

```json
{
  "Type": "SetAllTeamsRelationship",
  "Enabled": true,
  "Relationship": "NEUTRAL"
}
```
