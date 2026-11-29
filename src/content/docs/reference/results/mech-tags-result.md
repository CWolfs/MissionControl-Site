---
title: "Mech Tags Result"
sidebar:
  label: "Mech Tags"
audit: checked
---

The `MechTags` result adds or removes one or more Mech tags (`MechTags`) on Mechs selected by the triggering event, a Region, unit encounter tags, a Team, or a specific `MechDef` ID. Vehicles, turrets and buildings are skipped.

Changes applied to player-owned Mechs update both the active combat Mech and the matching `MechDef` in the SimGame mech bay so tags persist after the contract. Non-player Mechs are isolated with a shallow `MechDef` clone before editing so shared stock definitions are never mutated.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `MechTags` | Result type identifier. |
| `TargetType` | false | `EncounterTags` | How Mechs are selected: `TriggeringUnit`, `Region`, `EncounterTags`, `Team`, or `MechDefId`. If omitted, inferred as `MechDefId` when `MechDefId` is set (and `TargetTags` is empty), or `Region` when `RegionGuid` is set (and `TargetTags` is empty). |
| `EventUnitRole` | false | `AffectedUnit` | Used when `TargetType` is `TriggeringUnit`. `AffectedUnit` targets the unit the event happened to (victim, target, ejected unit); `ActingUnit` targets the unit that caused the event (killer, attacker, spotter). Single-actor events (region entry/exit, move end, pilot damage) always resolve that actor. |
| `RegionGuid` | Conditional | `""` | Required when `TargetType` is `Region`. GUID of the `Region` to check for Mechs. |
| `Team` | false | `Player1` | Used when `TargetType` is `Region` or `Team`. Team name (`Player1`, `Player2`, `Target`, `TargetAlly`, `Employer`, `EmployerAlly`, `NeutralToAll`, etc.) or `Any` (or blank) to match every team. |
| `TargetTags` | Conditional | `[]` | Required when `TargetType` is `EncounterTags`. List of unit encounter tags - a Mech must have **all** listed tags to be updated. |
| `MechDefId` | Conditional | `""` | Required when `TargetType` is `MechDefId`. Specific `MechDef` ID (for example, `mechdef_atlas_AS7-D`). Updates matching Mechs in combat as well as active Mechs in the SimGame mech bay. |
| `AliveOnly` | false | `true` | Used when `TargetType` is `Region`, `EncounterTags`, or `Team`. When `true`, dead Mechs are skipped. |
| `Operation` | false | `Add` | `Add` adds each tag to the Mech's `MechTags`; `Remove` removes them (matched case-insensitively). |
| `Tags` | true | `[]` | One or more Mech tags to add or remove. Blank entries are ignored and duplicates are deduplicated case-insensitively. |

:::note[Legacy `Tag` property]
Older contract builds using a single `"Tag": "my_tag"` string are still supported - Mission Control merges `"Tag"` into `"Tags"`, and Designer automatically migrates it to `"Tags"` when opened and saved.
:::

## Examples

### Tag the Mech that entered a region

```json
{
  "Type": "MechTags",
  "TargetType": "TriggeringUnit",
  "EventUnitRole": "AffectedUnit",
  "Operation": "Add",
  "Tags": [
    "mech_custom_salvage_mark",
    "mech_story_veteran"
  ]
}
```

### Add tags to surviving player Mechs inside a Region

```json
{
  "Type": "MechTags",
  "TargetType": "Region",
  "RegionGuid": "21a03616-c88b-4edd-a9a9-b4dd54b46d6c",
  "Team": "Player1",
  "AliveOnly": true,
  "Operation": "Add",
  "Tags": [
    "mech_extracted_cleanly"
  ]
}
```

### Remove a tag from a specific `MechDef` ID

```json
{
  "Type": "MechTags",
  "TargetType": "MechDefId",
  "MechDefId": "mechdef_atlas_AS7-D",
  "Operation": "Remove",
  "Tags": [
    "mech_damaged_reactor"
  ]
}
```
