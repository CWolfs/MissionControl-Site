---
title: "Set Relationship Result"
sidebar:
  label: "Set Relationship"
audit: checked
---

The `SetRelationship` result overrides the hostility between one or more subject teams (`Teams`) and a `TargetTeam` (or all other teams).

When triggered, Mission Control:

- Stores the relationship override in encounter game-logic data so it **survives mid-combat save/reload**.
- Immediately refreshes visibility caches, Fog of War, 3D highlight outlines, sensor blips, floating HUD pip colours and phase track icons.
- Alerts every lance in the affected subject teams so the AI re-evaluates targets cleanly.

To force *every* team in the contract into a single global hostility state (for example a temporary ceasefire), see [`SetAllTeamsRelationship`](/reference/results/set-all-teams-relationship-result/).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetRelationship` | Result type identifier. |
| `Teams` | true | `[]` | Array of subject team names whose relationship is being changed (for example `Player1`, `Player2`, `Employer`, `EmployerAlly`, `Target`, `TargetAlly`, `NeutralToAll`, `HostileToAll`). |
| `Relationship` | true | `""` | New hostility state: `FRIENDLY`, `NEUTRAL` or `ENEMY`. |
| `TargetTeam` | true | `""` | Team name the relationship applies toward, or one of two special keywords: `ALL` (all teams except each subject's own team) or `ALL_INCLUDING_OWN` (every team, including the subject's own). |

## Example

```json
{
  "Type": "SetRelationship",
  "Teams": [
    "EmployerAlly"
  ],
  "Relationship": "ENEMY",
  "TargetTeam": "Player1"
}
```
