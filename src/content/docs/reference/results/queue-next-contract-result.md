---
title: "Queue Next Contract Result"
sidebar:
  label: "Queue Next Contract"
audit: checked
---

The `QueueNextContract` result queues a follow-up `ContractOverride` to launch immediately in the current star system once the active contract finishes. It runs only in SimGame (skipped in Skirmish or simulated contracts).

When paired with `ImmediateConsecutiveDrop: true` and a [`CarryOverLanceState`](/reference/nodes/combat-state/#carryoverlancestate) node on the follow-up contract, Mission Control skips the Argo ship view, suppresses between-mission repair and training popups, and deploys the surviving lance directly into the next mission with its ending combat state intact (including BiggerDrops / CustomUnits >4-unit lances).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `QueueNextContract` | Result type identifier. |
| `ContractOverrideId` | true | `""` | ID of the follow-up `ContractOverride` JSON to launch next (for example `DeadClaim_Story_2B_Time_To_Run`). |
| `ImmediateConsecutiveDrop` | false | `true` | When `true`, suppresses between-stage repair/training popups and skips Lance Configuration when a surviving same-day lance is available, deploying straight into the follow-up contract. |
| `OnlyOnVictory` | false | `true` | When `true`, only launches the follow-up contract if the current contract ends in Victory. Set to `false` to launch after a defeat or withdrawal as well. |
| `IgnoreBiomes` | false | `true` | When `true`, allows the follow-up contract's map to load even if its biome is not listed in the current star system's `SupportedBiomes`. |
| `InheritDifficulty` | false | `true` | When `true`, derives the follow-up contract's base difficulty from the current contract's final difficulty instead of the follow-up override's static difficulty. |
| `DifficultyOffset` | false | `0` | Half-skull offset added to the follow-up contract's base difficulty (clamped to at least `1`). For example, `-1` makes a battered-lance escape slightly lighter than the first stage. |
| `TargetFaction` | false | `""` | Optional Target faction name (e.g. `Liao`, `Kurita`). Leave blank to inherit the current contract's Target faction. |
| `EmployerFaction` | false | `""` | Optional Employer faction name (e.g. `Marik`, `Davion`). Leave blank to inherit the current contract's Employer faction. |
| `TargetAllyFaction` | false | `""` | Optional Target Ally faction name. Leave blank to inherit the current contract's Target Ally faction. |
| `EmployerAllyFaction` | false | `""` | Optional Employer Ally faction name. Leave blank to inherit the current contract's Employer Ally faction. |
| `NeutralToAllFaction` | false | `""` | Optional Neutral-to-All faction name. Leave blank to inherit the current contract's Neutral-to-All faction. |
| `HostileToAllFaction` | false | `""` | Optional Hostile-to-All faction name. Leave blank to inherit the current contract's Hostile-to-All faction. |

## Example

```json
{
  "Type": "QueueNextContract",
  "ContractOverrideId": "DeadClaim_Story_2B_Time_To_Run",
  "ImmediateConsecutiveDrop": true,
  "OnlyOnVictory": true,
  "IgnoreBiomes": true,
  "InheritDifficulty": true,
  "DifficultyOffset": -1,
  "TargetFaction": "",
  "EmployerFaction": ""
}
```
