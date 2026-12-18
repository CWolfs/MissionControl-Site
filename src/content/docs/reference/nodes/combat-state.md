---
title: "Combat State"
audit: checked
---
The `CombatState` node allows for modifications and checks for specific combat state related logic.

## DisablePilotDeath

This node ensures that no player pilots can die and optionally not be injured. This is useful, for example, if some contract story doesn't make sense for the pilot to be killed (e.g. a practice fight or training).

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Name` | true | - | Name of the Node that will be used for the Unity game object |
| `Type` | true | `CombatState` | Type of node |
| `SubType` | true | `DisablePilotDeath` | Subtype of node |
| `DisableInjuries` | false | `false` | Should the pilots be immune to injury too? `true` makes them not take injury. `false` is the vanilla behaviour. |

```json
{
  "Name": "Chunk_DisablePilotDeath",
  "Type": "Chunk",
  "SubType": "Container",
  "ControlledByContract": true,
  "Guid": "953a5930-06d0-4a2d-9840-e9a70c2a63ea",
  "Children": [
    {
      "Name": "CombatState_DisablePilotDeath",
      "Type": "CombatState",
      "SubType": "DisablePilotDeath",
      "DisableInjuries": false
    }
  ]
}
```

## Autocomplete

This node watches one or more Objectives and automatically completes the remaining (or specifically chosen) Objectives once every watched Objective reaches `TriggerOnStatus`. It is backed by BattleTech's `AutoCompleteGameLogic` (extended by Mission Control to also evaluate immediately when its parent Chunk activates, cover `InProgress`/`NotInProgress` transitions, and guard against duplicate firing or missing dialogue destinations).

If `WatchedObjectiveGuids` is empty or any configured watched GUID cannot be resolved, Mission Control removes the node at build time and logs an error so the contract cannot autocomplete early.

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Name` | true | - | Name of the node used for the Unity game object and logs. |
| `Type` | true | `CombatState` | Type of node. |
| `SubType` | true | `Autocomplete` | Subtype of node. |
| `Guid` | false | Generated UUIDv4 | Unique identifier for this node (used by triggers listening to `OnAutoComplete`). |
| `WatchedObjectiveGuids` | true | `[]` | List of Objective GUIDs that must **all** meet `TriggerOnStatus` before Autocomplete fires. Ignored objectives are skipped automatically by BattleTech. |
| `TriggerOnStatus` | false | `Success` | Objective status every watched Objective must meet: `InProgress`, `Complete`, `Success`, `Failed`, or `NotInProgress`. |
| `CompleteAllOtherObjectives` | false | `true` | When `true`, automatically completes every other Objective in the encounter (excluding those in `WatchedObjectiveGuids`). When `false`, only completes `ObjectivesToCompleteGuids`. |
| `ObjectivesToCompleteGuids` | Conditional | `[]` | Used when `CompleteAllOtherObjectives` is `false`. Specific Objective GUIDs to complete when Autocomplete fires. |
| `CompleteObjectiveType` | false | `Succeed` | Status to force on the auto-completed Objectives: `Succeed` or `Failed`. |
| `CompleteSilently` | false | `true` | When `true`, auto-completed Objectives complete without showing individual completion popups. |
| `OverrideDialogueWhenAutoComplete` | false | `false` | When `true` (and the encounter has a standard mission success dialogue), overrides the mission end dialogue when Autocomplete fires. |
| `OverrideDialogueGuid` | false | `""` | Used when `OverrideDialogueWhenAutoComplete` is `true`. GUID of a `Simple` Dialogue node (or a `DialogBucketDef` ID) to play on autocomplete. Leave empty to fall back to BattleTech's default autocomplete dialogue bucket (`DialogBucketDef_Universal_AutoCompleteEscape`). |
| `OverwriteMissionCompleteDialogue` | false | `true` | Used when `OverrideDialogueWhenAutoComplete` is `true`. When `true`, replaces the mission success dialogue; when `false`, inserts the override dialogue before it. |

```json
{
  "Name": "Chunk_Autocomplete",
  "Type": "Chunk",
  "SubType": "Container",
  "ControlledByContract": false,
  "Guid": "c5d41099-93c9-4e92-b79a-14e552d4b0f3",
  "Children": [
    {
      "Name": "CombatState_Autocomplete",
      "Type": "CombatState",
      "SubType": "Autocomplete",
      "Guid": "68a8de23-4193-4e0e-bf9e-091f7b05f5a1",
      "WatchedObjectiveGuids": [
        "786166e2-22ea-45c1-9786-68df31958bd8"
      ],
      "TriggerOnStatus": "Success",
      "CompleteAllOtherObjectives": true,
      "ObjectivesToCompleteGuids": [],
      "CompleteObjectiveType": "Succeed",
      "CompleteSilently": true,
      "OverrideDialogueWhenAutoComplete": false,
      "OverrideDialogueGuid": "",
      "OverwriteMissionCompleteDialogue": true
    }
  ]
}
```

## CarryOverLanceState

This node carries over the player lance's ending combat state from the previous SimGame contract into the current encounter - including front/rear armour, internal structure, blown-off limbs (collapsed visuals, attachments, headlights, jumpjets, leg-limp animations and stability penalties), component damage, box and internal ammunition, heat and non-lethal pilot injuries.

Pair this node on a follow-up contract with the [`QueueNextContract`](/reference/results/queue-next-contract-result/) result on the preceding contract for seamless multi-stage missions. Mission Control also supports a scoped [`"MissionControl"` object](/mission-control/features/contract-json-data/) directly inside a vanilla `ContractOverride` JSON (without subclassing `ContractOverride`, keeping BTA/RT/BEX compatibility intact):

```json
"MissionControl": {
  "Tags": [],
  "ImmediateConsecutiveDrop": true,
  "CarryOverLanceState": true
}
```

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Name` | true | - | Name of the node used for the Unity game object and logs. |
| `Type` | true | `CombatState` | Type of node. |
| `SubType` | true | `CarryOverLanceState` | Subtype of node. |
| `Guid` | false | Generated UUIDv4 | Unique identifier for this node. |
| `KeepArmour` | false | `true` | Spawns each returning player 'Mech with its exact remaining front and rear armour from the previous contract (`0` on destroyed locations). |
| `KeepStructureAndLimbs` | false | `true` | Keeps remaining internal structure and blown-off limbs (including collapsed meshes, hidden hardpoints, leg-limp animations and stability penalties). When `false`, internal structure is restored to full. |
| `KeepComponentDamage` | false | `true` | Retains each component's combat damage level (`Penalized`, `NonFunctional`, `Destroyed`). Components in destroyed locations are always disabled. |
| `KeepAmmo` | false | `true` | Retains remaining rounds in ammunition boxes and internally fed weapons. |
| `KeepHeat` | false | `false` | Starts 'Mechs with their ending heat level from the previous contract (clamped below overheat shutdown). |
| `KeepPilotInjuries` | false | `true` | Retains non-lethal combat injuries on returning MechWarriors (matched by pilot ID so swapping pilots never transfers wounds). |
| `OnlyIfSameDay` | false | `true` | Only applies the stored snapshot if the follow-up contract launches on the same SimGame day as the previous contract. Set to `false` to carry over state even if days passed in between. |

```json
{
  "Name": "Chunk_CarryOverLanceState",
  "Type": "Chunk",
  "SubType": "Container",
  "ControlledByContract": false,
  "Guid": "b1f4c70e-8d1a-4b4e-9c52-2a4e8d71f3b2",
  "Children": [
    {
      "Name": "CombatState_CarryOverLanceState",
      "Type": "CombatState",
      "SubType": "CarryOverLanceState",
      "Guid": "7c2a91e4-5f3b-4c8d-a10e-6d4b3a8e9c11",
      "KeepArmour": true,
      "KeepStructureAndLimbs": true,
      "KeepComponentDamage": true,
      "KeepAmmo": true,
      "KeepHeat": false,
      "KeepPilotInjuries": true,
      "OnlyIfSameDay": true
    }
  ]
}
```
