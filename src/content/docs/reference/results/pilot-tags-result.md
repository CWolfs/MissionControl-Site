---
title: "Pilot Tags Result"
sidebar:
  label: "Pilot Tags"
audit: checked
---

The `PilotTags` result adds or removes one or more pilot tags (`pilotTags`) on pilots selected by the triggering event, a Region, unit encounter tags, a Team, or a specific pilot definition ID.

In a SimGame campaign or career, matching player pilots are updated both in combat and on the persistent SimGame commander / pilot roster so tags survive after the contract ends.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `PilotTags` | Result type identifier. |
| `TargetType` | false | `EncounterTags` | How pilots are selected: `TriggeringUnit`, `Region`, `EncounterTags`, `Team`, or `PilotId`. If omitted, inferred as `PilotId` when `PilotId` is set (and `TargetTags` is empty), or `Region` when `RegionGuid` is set (and `TargetTags` is empty). |
| `EventUnitRole` | false | `AffectedUnit` | Used when `TargetType` is `TriggeringUnit`. `AffectedUnit` targets the unit the event happened to (victim, target, injured or ejected unit); `ActingUnit` targets the unit that caused the event (killer, attacker, spotter). Single-actor events (region entry/exit, move end, pilot damage) always resolve that actor. |
| `RegionGuid` | Conditional | `""` | Required when `TargetType` is `Region`. GUID of the `Region` to check for units. |
| `Team` | false | `Player1` | Used when `TargetType` is `Region` or `Team`. Team name (`Player1`, `Player2`, `Target`, `TargetAlly`, `Employer`, `EmployerAlly`, `NeutralToAll`, etc.) or `Any` (or blank) to match every team. |
| `TargetTags` | Conditional | `[]` | Required when `TargetType` is `EncounterTags`. List of unit encounter tags - a unit must have **all** listed tags for its pilot to be updated. |
| `PilotId` | Conditional | `""` | Required when `TargetType` is `PilotId`. Specific pilot definition ID (for example, `pilot_sim_behemoth`). Updates matching pilots in combat as well as the SimGame commander and pilot roster. |
| `AliveOnly` | false | `false` | Used when `TargetType` is `Region`, `EncounterTags`, or `Team`. When `true`, dead units are skipped. Defaults to `false` so pilots can still be tagged after ejection or destruction. |
| `Operation` | false | `Add` | `Add` adds each tag to the pilot's `pilotTags`; `Remove` removes them (matched case-insensitively). |
| `Tags` | true | `[]` | One or more pilot tags to add or remove. Blank entries are ignored and duplicates are deduplicated case-insensitively. |

:::note[Legacy `Tag` property]
Older contract builds using a single `"Tag": "my_tag"` string are still supported - Mission Control merges `"Tag"` into `"Tags"`, and Designer automatically migrates it to `"Tags"` when opened and saved.
:::

## Examples

### Tag the attacking pilot on an event

```json
{
  "Type": "PilotTags",
  "TargetType": "TriggeringUnit",
  "EventUnitRole": "ActingUnit",
  "Operation": "Add",
  "Tags": [
    "pilot_contract_ace",
    "pilot_story_flag_1"
  ]
}
```

### Add tags to all Player1 pilots (including ejected/dead units)

```json
{
  "Type": "PilotTags",
  "TargetType": "Team",
  "Team": "Player1",
  "AliveOnly": false,
  "Operation": "Add",
  "Tags": [
    "pilot_fought_at_outpost"
  ]
}
```

### Remove a tag from a specific pilot in combat and the SimGame roster

```json
{
  "Type": "PilotTags",
  "TargetType": "PilotId",
  "PilotId": "pilot_sim_behemoth",
  "Operation": "Remove",
  "Tags": [
    "pilot_temporary_debuff"
  ]
}
```
