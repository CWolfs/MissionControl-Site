---
title: "Set Team By Tag Result"
sidebar:
  label: "Set Team By Tag"
audit: checked
---
The `SetTeamByTag` result transfers any matching **living units** (`AbstractActor` - 'Mechs, vehicles and turrets) and **buildings** matching all specified encounter tags onto a new team.

When transferring living `AbstractActor` units, Mission Control updates encounter tags, handles mid-turn activation safely, moves the actors into a new lance on the target team, assigns `CoreAITree` if moving away from `Player1`, refreshes `Player1` HUD portraits if needed, updates in-world UI when transferring to or from `NeutralToAll`, rebuilds visibility caches and Fog of War, alerts affected lances when `AlertLance` is `true`, and publishes `CombatantSwitchedTeams`. Dead units are skipped.

## Properties

| Property     | Required | Default        | Details                                                                                                                                                    |
| ------------ | -------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Type`       | true     | `SetTeamByTag` | Result type identifier.                                                                                                                                    |
| `Team`       | true     | -              | Target team: `Player1`, `Player2`, `Employer`, `EmployersAlly`, `Target`, `TargetAlly`, `NeutralToAll`, `HostileToAll`, `World`.                           |
| `Tags`       | true     | -              | Encounter tags to match. If multiple tags are provided, **all** must match on the unit or building.                                                        |
| `AlertLance` | false    | `true`         | Alerts the affected lance(s) after changing team so AI combat behaviours activate immediately.                                                             |
| `ApplyTags`  | false    | `[]`           | Extra encounter tags to add to matched units or buildings after changing team (also applied if an actor is already on the target team).                    |

## Example

```json
{
  "Type": "SetTeamByTag",
  "Team": "Employer",
  "Tags": ["defector_lance"],
  "AlertLance": true,
  "ApplyTags": ["joined_employer"]
}
```
