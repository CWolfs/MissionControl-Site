---
title: "Objective"
audit: checked
---
The `Objective` node creates encounter objective game logic. Every objective can be linked to a Contract Objective defined either in `GlobalData.ContractObjectives` inside the contract type build file (recommended - managed in Designer's **Global Data** section) or in `contractObjectiveList` in the contract override JSON.

If an `ObjectiveOverride` with a matching `Guid` exists in the contract override JSON, its title, description and `isPrimary` flag override the node's defaults.

## DefendXUnits

Creates a defend objective for tagged buildings or units.

| Property              | Required | Default                  | Details                                                                                                                                                                                                                                                                                                 |
| --------------------- | -------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                | true     | -                        | Name of the node used for the Unity game object.                                                                                                                                                                                                                                                        |
| `Type`                | true     | `Objective`              | Type of node.                                                                                                                                                                                                                                                                                           |
| `SubType`             | true     | `DefendXUnits`           | Subtype of node.                                                                                                                                                                                                                                                                                        |
| `Guid`                | true     | -                        | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                                                                                                                                                                          |
| `ContractObjectiveGuid` | false  | `""`                     | UUIDv4 of the parent Contract Objective in `GlobalData.ContractObjectives` (or `contractObjectiveList` in the contract JSON).                                                                                                                                                                          |
| `Title`               | true     | -                        | Default display title (overridden if an `ObjectiveOverride` with a matching `Guid` exists in the contract JSON).                                                                                                                                                                                        |
| `Priority`            | false    | `0`                      | Ordering priority in the HUD objective list.                                                                                                                                                                                                                                                            |
| `DisplayToUser`       | false    | `true`                   | Controls whether the objective is visible to the player (set `false` for hidden objectives).                                                                                                                                                                                                            |
| `IsPrimaryObjective`  | true     | -                        | Controls whether the objective is a primary or secondary objective.                                                                                                                                                                                                                                     |
| `RequiredTagsOnUnit`  | false    | `[]`                     | Encounter tags matching the buildings or units to defend.                                                                                                                                                                                                                                               |
| `NumberOfUnitsToDefend` | false  | `1`                      | Number of tagged units/buildings that must survive. Specifying more than exist will autofail.                                                                                                                                                                                                           |
| `DurationToDefend`    | false    | `0` (forever)            | How long the targets must be defended, measured in `DurationType`.                                                                                                                                                                                                                                      |
| `DurationType`        | false    | `Rounds`                 | Duration unit: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete`.                                                                                                                                                                                                                                      |
| `ProgressFormat`      | false    | `""`                     | Progress string tokens: `[numberOfUnitsToDefend]`, `[numberOfUnitsToDefendRemaining]`, `[durationRemaining]`, `[durationToOccupy]`, `[percentageComplete]`, `[pluralDurationType]`.                                                                                                                 |
| `RegionGuid`          | false    | `""`                     | Optional `Region` GUID used as a camera focus and beacon fallback when clicking the objective in the HUD.                                                                                                                                                                                               |
| `Description`         | false    | `""`                     | Developer description for debugging (not displayed to the player).                                                                                                                                                                                                                                      |

```json
{
  "Name": "Objective_DefendBuildings",
  "Type": "Objective",
  "SubType": "DefendXUnits",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Defend buildings",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RequiredTagsOnUnit": ["defend_building_3b"],
  "ProgressFormat": "[numberOfUnitsToDefend] Must Survive, [numberOfUnitsToDefendRemaining] Remain",
  "Description": "The objective for the player to defend the buildings"
}
```

## DestroyLance

Creates an objective to destroy a specific lance spawner's units.

| Property                | Required | Default        | Details                                                                                                                                                  |
| ----------------------- | -------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                  | true     | -              | Name of the node used for the Unity game object.                                                                                                         |
| `Type`                  | true     | `Objective`    | Type of node.                                                                                                                                            |
| `SubType`               | true     | `DestroyLance` | Subtype of node.                                                                                                                                         |
| `Guid`                  | true     | -              | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                           |
| `ContractObjectiveGuid` | false    | `""`           | UUIDv4 of the parent Contract Objective.                                                                                                                 |
| `Title`                 | true     | -              | Default display title (overridden if an `ObjectiveOverride` exists in the contract JSON).                                                                |
| `Priority`              | false    | `0`            | Ordering priority in the HUD objective list.                                                                                                             |
| `DisplayToUser`         | false    | `true`         | Controls whether the objective is visible to the player.                                                                                                 |
| `IsPrimaryObjective`    | true     | -              | Controls whether the objective is a primary or secondary objective.                                                                                      |
| `LanceToDestroyGuid`    | true     | -              | UUIDv4 of the enemy `SimpleLance` spawner node to destroy.                                                                                               |
| `Rewards`               | false    | `{}`           | Optional dictionary of bonus rewards granted on completion (for example `ContractBonusRewardFlat`, `ContractBonusRewardPct`, `ContractBonusEmployerReputation`, `ContractBonusTargetReputation`). |

```json
{
  "Name": "Objective_DestroyLance",
  "Type": "Objective",
  "SubType": "DestroyLance",
  "Guid": "a96a7b04-85cf-4052-8ceb-1063b273c87f",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Destroy the turret lance",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "LanceToDestroyGuid": "223fd528-c333-4367-883c-a817acf24360"
}
```

## OccupyRegion

Requires tagged units to enter and optionally hold a region for a specified duration.

| Property                      | Required | Default               | Details                                                                                                                                                                                                    |
| ----------------------------- | -------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                        | true     | -                     | Name of the node used for the Unity game object.                                                                                                                                                           |
| `Type`                        | true     | `Objective`           | Type of node.                                                                                                                                                                                              |
| `SubType`                     | true     | `OccupyRegion`        | Subtype of node.                                                                                                                                                                                           |
| `Guid`                        | true     | -                     | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                                                                             |
| `ContractObjectiveGuid`       | false    | `""`                  | UUIDv4 of the parent Contract Objective.                                                                                                                                                                   |
| `Title`                       | true     | -                     | Default display title (overridden if an `ObjectiveOverride` exists in the contract JSON).                                                                                                                  |
| `Priority`                    | false    | `0`                   | Ordering priority in the HUD objective list.                                                                                                                                                               |
| `DisplayToUser`               | false    | `true`                | Controls whether the objective is visible to the player.                                                                                                                                                   |
| `IsPrimaryObjective`          | true     | -                     | Controls whether the objective is a primary or secondary objective.                                                                                                                                        |
| `RegionGuid`                  | true     | -                     | UUIDv4 of the target `Region` node.                                                                                                                                                                        |
| `LanceToUseRegionGuid`        | true     | -                     | UUIDv4 of the lance spawner tracked heading to the region.                                                                                                                                                 |
| `RequiredTagsOnUnit`          | false    | `["player_unit"]`     | Tags required on units that count toward occupying the region.                                                                                                                                             |
| `RequiredTagsOnOpposingUnits` | false    | `["opposing_unit"]`   | Tags identifying opposing units that contest the region. Legacy aliases `RequiredTagsOpposingUnits` and `RequiredTagsOnOpposingUnit` are still read.                                                       |
| `NumberOfUnitsToOccupy`       | false    | `0`                   | Number of matching units required in the region (clamped automatically if the player drops with fewer units).                                                                                              |
| `DurationToOccupy`            | false    | `0` (instant)         | How long units must hold the region.                                                                                                                                                                       |
| `DurationType`                | false    | `Rounds`              | Duration unit: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete`.                                                                                                                                         |
| `UseDropship`                 | false    | `false`               | When `true`, spawns a vanilla Leopard dropship extraction sequence once the occupy duration completes.                                                                                                     |
| `ProgressFormat`              | false    | `""`                  | Progress string tokens: `[occupyUnitsRemaining]`, `[unitsOccupyingSoFar]`, `[numberOfUnitsToOccupy]`, `[opposingUnitsInRegion]`, `[durationRemaining]`, `[pluralDurationType]`.                          |
| `Description`                 | false    | `""`                  | Developer description for debugging (not displayed to the player).                                                                                                                                         |

```json
{
  "Name": "Objective_Investigate_Region",
  "Type": "Objective",
  "SubType": "OccupyRegion",
  "Guid": "786166e2-22ea-45c1-9786-68df31958bd8",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Investigate the Blackout",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RegionGuid": "e7e9f35b-7ed8-404e-9dae-69be61de2dd3",
  "LanceToUseRegionGuid": "76b654a6-4f2c-4a6f-86e6-d4cf868335fe",
  "ProgressFormat": "with [unitsOccupyingSoFar]/[numberOfUnitsToOccupy] unit(s)",
  "Description": "The objective for the player to investigate the blackout",
  "RequiredTagsOnUnit": ["Player 1"],
  "NumberOfUnitsToOccupy": 2,
  "DurationToOccupy": 1,
  "DurationType": "AfterMoveComplete"
}
```

## DestroyXUnits

Creates a destroy objective for tagged buildings or units.

| Property                 | Required | Default         | Details                                                                                                                                                     |
| ------------------------ | -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                   | true     | -               | Name of the node used for the Unity game object.                                                                                                            |
| `Type`                   | true     | `Objective`     | Type of node.                                                                                                                                               |
| `SubType`                | true     | `DestroyXUnits` | Subtype of node.                                                                                                                                            |
| `Guid`                   | true     | -               | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                              |
| `ContractObjectiveGuid`  | false    | `""`            | UUIDv4 of the parent Contract Objective.                                                                                                                    |
| `Title`                  | true     | -               | Default display title (overridden if an `ObjectiveOverride` exists in the contract JSON).                                                                   |
| `Priority`               | false    | `0`             | Ordering priority in the HUD objective list.                                                                                                                |
| `DisplayToUser`          | false    | `true`          | Controls whether the objective is visible to the player.                                                                                                    |
| `IsPrimaryObjective`     | true     | -               | Controls whether the objective is a primary or secondary objective.                                                                                         |
| `RequiredTagsOnUnit`        | false    | `[]`            | Encounter tags matching the buildings or units to destroy. Always specify at least one tag (especially with `AllMatchingUnits`, as an empty tag list matches every combatant and building on the map).                                                                     |
| `CountMode`                 | false    | `Fixed`         | Target count mode: `Fixed` (destroy `NumberOfUnitsToDestroy` matching targets) or `AllMatchingUnits` (dynamically requires destroying every spawned unit matching `RequiredTagsOnUnit`, updating automatically as reinforcement waves spawn).                                |
| `NumberOfUnitsToDestroy`    | false    | `1`             | Number of matching targets to destroy when `CountMode` is `Fixed`. Vanilla `DestroyXUnitsObjective` does not autofail if fewer targets exist, so specifying more than exist can leave the objective impossible to complete.                                                 |
| `RequireEncounterStatKey`   | false    | `""`            | Optional Encounter-scoped stat key that must equal `RequireEncounterStatValue` before an `AllMatchingUnits` objective can succeed. Useful for multi-wave encounters so wiping wave 1 does not complete the objective before later waves arrive.                             |
| `RequireEncounterStatValue` | false    | `1`             | Exact integer value that `RequireEncounterStatKey` must equal before an `AllMatchingUnits` objective can succeed. Defaults to `1`.                                                                                                                                          |
| `ProgressFormat`            | false    | `""`            | Progress string tokens: `[killedUnitsSoFar]`, `[numberOfUnitsToKill]`, `[percentageComplete]`, `[unitsStillNeededToMeetThreshold]`.                                                                                                                  |
| `RegionGuid`             | false    | `""`            | Optional `Region` GUID used as a camera focus and beacon fallback when clicking the objective in the HUD.                                                   |
| `Description`            | false    | `""`            | Developer description for debugging (not displayed to the player).                                                                                          |

```json
{
  "Name": "Objective_DestroyBuildings",
  "Type": "Objective",
  "SubType": "DestroyXUnits",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Destroy buildings",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RequiredTagsOnUnit": ["destroy_building_1a"],
  "ProgressFormat": "Destroy [numberOfUnitsToKill] Buildings, [unitsStillNeededToMeetThreshold] Remain",
  "Description": "The objective for the player to destroy the buildings"
}
```

## DestroyXDestructibles

Creates an objective to destroy a number or percentage of flimsy destructibles (including Urban Warfare objects under `OBJECTS` and custom prop destructibles) within a region.

| Property                        | Required | Default                 | Details                                                                                                                                                            |
| ------------------------------- | -------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Name`                          | true     | -                       | Name of the node used for the Unity game object.                                                                                                                   |
| `Type`                          | true     | `Objective`             | Type of node.                                                                                                                                                      |
| `SubType`                       | true     | `DestroyXDestructibles` | Subtype of node.                                                                                                                                                   |
| `Guid`                          | true     | -                       | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                                     |
| `ContractObjectiveGuid`         | false    | `""`                    | UUIDv4 of the parent Contract Objective.                                                                                                                           |
| `Title`                         | true     | -                       | Default display title (overridden if an `ObjectiveOverride` exists in the contract JSON).                                                                          |
| `Priority`                      | false    | `0`                     | Ordering priority in the HUD objective list.                                                                                                                       |
| `DisplayToUser`                 | false    | `true`                  | Controls whether the objective is visible to the player.                                                                                                           |
| `IsPrimaryObjective`            | true     | -                       | Controls whether the objective is a primary or secondary objective.                                                                                                |
| `RegionGuid`                    | true     | -                       | UUIDv4 of the region containing the destructibles.                                                                                                                 |
| `CountType`                     | false    | `Number`                | Threshold mode: `Number` or `Percentage`.                                                                                                                          |
| `ValueOfDestructiblesToDestroy` | false    | `1`                     | Target count (when `Number`) or percentage `1-100` (when `Percentage`).                                                                                            |
| `ProgressFormat`                | false    | `""`                    | Progress string tokens: `[destroyedDestructiblesSoFar]`, `[numberOfDestructiblesToDestroy]`, `[percentageComplete]`, `[destructiblesStillNeededToMeetThreshold]`. |
| `Description`                   | false    | `""`                    | Developer description for debugging (not displayed to the player).                                                                                                 |

```json
{
  "Name": "Objective_DestroyDestructibles",
  "Type": "Objective",
  "SubType": "DestroyXDestructibles",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Destroy local infrastructure",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RegionGuid": "51a973aa-h771-2be7-bfee-56b556bc2693",
  "CountType": "Percentage",
  "ValueOfDestructiblesToDestroy": 50,
  "ProgressFormat": "Destroy [percentageComplete] of the Local Infrastructure",
  "Description": "The objective for the player to destroy local destructibles"
}
```

## Timer

Creates a countdown objective (`TimerObjective`) that counts down in rounds or phases, can repeat, and succeeds, fails or ignores itself when the countdown completes.

| Property                | Required | Default           | Details                                                                                                                                    |
| ----------------------- | -------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `Name`                  | true     | -                 | Name of the node used for the Unity game object.                                                                                           |
| `Type`                  | true     | `Objective`       | Type of node.                                                                                                                              |
| `SubType`               | true     | `Timer`           | Subtype of node.                                                                                                                           |
| `Guid`                  | true     | -                 | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                             |
| `ContractObjectiveGuid` | false    | `""`              | UUIDv4 of the parent Contract Objective.                                                                                                   |
| `Title`                 | true     | -                 | Default display title.                                                                                                                     |
| `Priority`              | false    | `0`               | Ordering priority in the HUD objective list.                                                                                               |
| `DisplayToUser`         | false    | `true`            | Controls whether the objective is visible to the player.                                                                                   |
| `IsPrimaryObjective`    | true     | -                 | Controls whether the objective is a primary or secondary objective.                                                                        |
| `DurationType`          | false    | `Rounds`          | Countdown unit: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete` (note: vanilla `TimerObjective` ticks on `Rounds` or `Phases`).         |
| `DurationCount`         | false    | `1`               | Number of rounds or phases to count down (Mission Control adds `+1` internally so the countdown matches the configured number of rounds).  |
| `RepeatAmount`          | false    | `0`               | How many times to restart the countdown after finishing (`-1` repeats indefinitely).                                                       |
| `DurationCompleteType`  | false    | `IgnoreObjective` | Outcome when the timer finishes: `IgnoreObjective`, `FailObjective`, or `SucceedObjective`.                                                |
| `ProgressFormat`        | false    | `""`              | Progress string tokens: `[durationRemaining]`, `[pluralDurationType]`.                                                                     |
| `Description`           | false    | `""`              | Developer description for debugging (not displayed to the player).                                                                           |

```json
{
  "Name": "Objective_HoldOutTimer",
  "Type": "Objective",
  "SubType": "Timer",
  "Guid": "31b2c3d4-1234-4abc-9def-0123456789ab",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Survive the barrage",
  "Priority": 2,
  "IsPrimaryObjective": true,
  "DurationType": "Rounds",
  "DurationCount": 6,
  "RepeatAmount": 0,
  "DurationCompleteType": "SucceedObjective",
  "ProgressFormat": "[durationRemaining] [pluralDurationType] remaining"
}
```

## Artillery

Creates a timed artillery strike objective (`ArtilleryObjective`) that periodically or once fires damaging artillery shells into one or more target regions, optionally marking those regions as dangerous and playing custom VFX.

| Property                     | Required | Default            | Details                                                                                                                                                        |
| ---------------------------- | -------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                       | true     | -                  | Name of the node used for the Unity game object.                                                                                                               |
| `Type`                       | true     | `Objective`        | Type of node.                                                                                                                                                  |
| `SubType`                    | true     | `Artillery`        | Subtype of node.                                                                                                                                               |
| `Guid`                       | true     | -                  | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                                                                 |
| `ContractObjectiveGuid`      | false    | `""`               | UUIDv4 of the parent Contract Objective.                                                                                                                       |
| `Title`                      | true     | -                  | Default display title.                                                                                                                                         |
| `Priority`                   | false    | `0`                | Ordering priority in the HUD objective list.                                                                                                                   |
| `DisplayToUser`              | false    | `true`             | Controls whether the objective is visible to the player.                                                                                                       |
| `IsPrimaryObjective`         | true     | -                  | Controls whether the objective is a primary or secondary objective.                                                                                            |
| `DurationType`               | false    | `Rounds`           | Countdown unit: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete`.                                                                                            |
| `DurationCount`              | false    | `1`                | Rounds or phases between strikes (Mission Control adds `+1` internally).                                                                                       |
| `RepeatAmount`               | false    | `0`                | Number of times the artillery countdown repeats (`-1` repeats indefinitely).                                                                                   |
| `DurationCompleteType`       | false    | `SucceedObjective` | Outcome when the final countdown finishes: `IgnoreObjective`, `FailObjective`, or `SucceedObjective`.                                                          |
| `StartTimerAtRoundEnd`       | false    | `false`            | When `true`, starts the countdown at the end of the round instead of immediately.                                                                              |
| `Damage`                     | false    | `0`                | Armour/structure damage dealt to units and buildings inside the target regions.                                                                                |
| `HeatDamage`                 | false    | `0`                | Heat damage dealt on impact.                                                                                                                                   |
| `StabilityDamage`            | false    | `0`                | Stability damage dealt on impact.                                                                                                                              |
| `RegionIDs`                  | false    | `[]`               | Array of `Region` GUIDs targeted by the artillery strike.                                                                                                      |
| `VFXType`                    | false    | `None`             | Visual effect on impact: `None`, `ArtilleryShellSingle`, `ArtilleryShellBarrage`, `Explosion`, `OrbitalPPC`, `ElectricTransformerExplosion`, `CoolantExplosion`. |
| `AutomarkRegionAsDangerous`  | false    | `false`            | Automatically highlights target regions as danger zones while the strike is armed.                                                                             |
| `ForceShowRegionWhenActive`  | false    | `false`            | Forces the target regions to stay visible on the terrain while the objective is active.                                                                        |
| `ProgressFormat`             | false    | `""`               | Progress string tokens: `[durationRemaining]`, `[pluralDurationType]`.                                                                                         |
| `Description`                | false    | `""`               | Developer description for debugging (not displayed to the player).                                                                                             |

```json
{
  "Name": "Objective_EnemyArtilleryBarrage",
  "Type": "Objective",
  "SubType": "Artillery",
  "Guid": "42c3d4e5-2345-4bcd-8ef0-123456789abc",
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd",
  "Title": "Incoming artillery",
  "Priority": 3,
  "DisplayToUser": true,
  "IsPrimaryObjective": false,
  "DurationType": "Rounds",
  "DurationCount": 2,
  "RepeatAmount": -1,
  "DurationCompleteType": "SucceedObjective",
  "Damage": 60,
  "HeatDamage": 10,
  "StabilityDamage": 40,
  "RegionIDs": ["e7e9f35b-7ed8-404e-9dae-69be61de2dd3"],
  "VFXType": "ArtilleryShellBarrage",
  "AutomarkRegionAsDangerous": true,
  "ForceShowRegionWhenActive": true,
  "ProgressFormat": "Impact in [durationRemaining] [pluralDurationType]"
}
```

## Generic

Creates an empty (`EmptyObjectiveObjective`) objective whose completion or failure is driven entirely by triggers and results (such as `CompleteObjective` or `SetStatus`).

| Property                | Required | Default     | Details                                                                                                                    |
| ----------------------- | -------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| `Name`                  | true     | -           | Name of the node used for the Unity game object.                                                                           |
| `Type`                  | true     | `Objective` | Type of node.                                                                                                              |
| `SubType`               | true     | `Generic`   | Subtype of node.                                                                                                           |
| `Guid`                  | true     | -           | [UUIDv4](https://www.uuidgenerator.net/) matching the objective override in the contract JSON.                             |
| `ContractObjectiveGuid` | false    | `""`        | UUIDv4 of the parent Contract Objective.                                                                                   |
| `Title`                 | true     | -           | Default display title for the objective.                                                                                   |
| `Priority`              | false    | `0`         | Order in the HUD objective list.                                                                                           |
| `DisplayToUser`         | false    | `true`      | Controls whether the objective is visible to the player.                                                                   |
| `IsPrimaryObjective`    | true     | -           | Controls whether the objective is a primary or secondary objective.                                                        |
| `RegionGuid`            | false    | `""`        | Optional `Region` GUID to link for camera focus and region highlighting when the player clicks the objective in the HUD.   |
| `Description`           | false    | `Title`     | Developer description helpful for debugging, not displayed to the player.                                                  |
