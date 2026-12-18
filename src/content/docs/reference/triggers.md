---
title: "Triggers"
audit: checked
---
BattleTech's encounter system makes use of a `Trigger`, `Condition` and `Result` system.

- A `Trigger` listens for an event message - for example, `OnEncounterBegin`, `OnObjectiveUpdated`, `OnDialogueComplete` or `OnLanceDestroyed`.
- A `Conditional` checks criteria to decide whether the trigger's `Results` should run - for example, whether an objective's status is `Success`.
- A `Result` performs an action - for example, activating a `Chunk`, enabling an `Objective`, focusing the camera, firing artillery or changing team relationships.

If `Chunks` are the building blocks of a contract type, `Triggers` provide the logic that connects them together. Very simple contract types like `SoloDuel` and `DuoDuel` don't need `Triggers` because their chunks have built-in logic (such as `DestroyWholeLance`), whereas more complex contracts like `Blackout`, `ArtilleryAssault`, `GuerillaWarfare` and `HoldTheLine` combine chunks with triggers.

## Properties

| Property          | Required | Default                    | Details                                                                                                                                                                                                                                   |
| ----------------- | -------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`            | true     | -                          | Human-readable name to identify the trigger in logs and Designer.                                                                                                                                                                         |
| `Type`            | false    | `"Generic"`                | Trigger builder type (defaults to `"Generic"`).                                                                                                                                                                                           |
| `TriggerOn`       | true     | -                          | Message name from BattleTech's `MessageCenterMessageType` enum or Mission Control's custom `MessageTypes` enum (see below).                                                                                                              |
| `Description`     | false    | `""`                       | Developer description to document what the trigger does.                                                                                                                                                                                  |
| `TriggerOnlyOnce` | false    | `true`                     | When `true` (default), the trigger fires once after its conditionals pass and then stops listening. Set to `false` for repeatable triggers.                                                                                              |
| `SucceedOn`       | false    | `"All"`                    | How multiple `Conditionals` are combined (`BattleTech.Framework.LogicEvaluation`): `"All"` (all must pass), `"Any"` (at least one must pass), or `"None"` (none may pass).                                                               |
| `Conditionals`    | false    | `[AlwaysTrueConditional]`  | Array of [Conditionals](/reference/conditionals/always-true-conditional/). Evaluated whenever `TriggerOn` fires according to `SucceedOn`. Defaults to `AlwaysTrueConditional` if omitted.                                                |
| `Results`         | true     | -                          | Array of [Results](/reference/results/set-status-result/) executed when the conditionals pass.                                                                                                                                            |

## Mission Control Custom `TriggerOn` Messages

In addition to vanilla BattleTech `MessageCenterMessageType` values (such as `OnEncounterBegin`, `OnObjectiveUpdated`, `OnActorDestroyed`, `OnDialogueComplete` and `OnRoundBegin`), Mission Control adds six custom messages (`MessageTypes`):

| Message | ID | When it fires |
| --- | --- | --- |
| `OnChunkActivated` | `10000` | When a chunk transitions to `Active`. |
| `BeforeSceneManipulation` | `10001` | Early encounter setup hook before scene manipulation runs. |
| `OnEncounterStateChanged` | `10002` | When an encounter object changes state (active, inactive, finished). |
| `OnLanceSpawned` | `10003` | When a lance finishes spawning. |
| `OnDestructibleCollapsed` | `10004` | When a destructible building or prop collapses. |
| `OnLanceDestroyed` | `10005` | When the last surviving unit in a lance (Mech, vehicle or turret) is destroyed (`actingObjectGuid` = spawner GUID, `affectedObjectGuid` = spawned lance GUID). |

## Example

This trigger listens for `OnObjectiveUpdated`. When the specified objective reaches `Success`, it finishes the linked region and runs once (`TriggerOnlyOnce: true`):

```json
{
  "Name": "Trigger_Disable_Region_1",
  "TriggerOn": "OnObjectiveUpdated",
  "Description": "Disable the first region on first objective complete",
  "TriggerOnlyOnce": true,
  "SucceedOn": "All",
  "Conditionals": [
    {
      "Type": "ObjectiveStatusConditional",
      "Guid": "786166e2-22ea-45c1-9786-68df31958bd8",
      "Status": "Success"
    }
  ],
  "Results": [
    {
      "Type": "SetStatus",
      "EncounterGuid": "e7e9f35b-7ed8-404e-9dae-69be61de2dd3",
      "Status": "Finished"
    }
  ]
}
```
