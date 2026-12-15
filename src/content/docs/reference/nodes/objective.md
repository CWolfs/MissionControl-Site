---
title: "Objective"
audit: pending
---
The `Objective` node allows for creation of any objective game logic.

There are various types of objectives and each suit a certain usecase.

## DefendXUnits

This node creates an objective that allows you to create a defend objective for tagged buildings or units.

| Property              | Required | Default                  | Details                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------- | -------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                  | true     | -                        | Name of the Node that will be used for the Unity game object                                                                                                                                                                                                                                                                                                                            |
| Type                  | true     | `Objective`              | Type of node                                                                                                                                                                                                                                                                                                                                                                            |
| SubType               | true     | `DefendXUnits`           | Subtype of node                                                                                                                                                                                                                                                                                                                                                                         |
| Guid                  | true     | -                        | A [UUIDv4](https://www.uuidgenerator.net/) that you then use in the contract json                                                                                                                                                                                                                                                                                                       |
| ContractObjectiveGuid | true     | -                        | The UUIDv4 that you've specified for the contract objective (this is currently set in the contract json but in future versions of the contract type builder you'll be able to specify it in the contract build file)                                                                                                                                                                    |
| Title                 | true     | -                        | The default title for the objective. This is always overriden by the contract json for contract specific titles                                                                                                                                                                                                                                                                         |
| Priority              | true     | -                        | Specifies the priority, which is the order in the objective list it appears (higher or lower)                                                                                                                                                                                                                                                                                           |
| DisplayToUser         | false    | `true`                   | Controls if this objective should be displayed to the player or not. Useful for hidden objectives                                                                                                                                                                                                                                                                                       |
| IsPrimaryObjective    | true     | -                        | Controls if the objective should be a primary or secondary objective                                                                                                                                                                                                                                                                                                                    |
| RequiredTagsOnUnit    | true     | -                        | Specifies the tags of any building or unit that should be defended                                                                                                                                                                                                                                                                                                                      |
| NumberOfUnitsToDefend | false    | `1`                      | Specifies the number of units that should be defended. Be aware, if you specify too many units and you don't have enough tagged units to satisfy the objective - it will autofail                                                                                                                                                                                                       |
| DurationToDefend      | false    | `0`, which means forever | Controls how long to defend the objective for. Duration type is specified by `DurationType`                                                                                                                                                                                                                                                                                             |
| DurationType          | false    | `Rounds`                 | Specifies the type of duration to use if a `DurationToDefend` is set. <br /><br />Usable: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete`                                                                                                                                                                                                                                            |
| ProgressFormat        | false    | -                        | The progress format has access to certain variables of the objective and can be set out in a title. <br /><br /> Usable: `[numberOfUnitsToDefend]`, `[numberOfUnitsToDefendRemaining]`, `[durationRemaining]`, `[durationToOccupy]`, `[percentageComplete]`, `[pluralDurationType]`<br /><br />Example: `[numberOfUnitsToDefend] Must Survive, [numberOfUnitsToDefendRemaining] Remain` |
| RegionGuid            | false    | `""`                     | Optional `Region` GUID used as a camera focus and beacon fallback when clicking the objective in the HUD |
| Description           | true     | -                        | Development description helpful for debugging but not displayed to the player                                                                                                                                                                                                                                                                                                           |

#### Example

```json
{
  "Name": "Objective_DefendBuildings",
  "Type": "Objective",
  "SubType": "DefendXUnits",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699", // Must match the objective guid in the contract .json
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd", // Must match the contract guid in the contract .json
  "Title": "Defend buildings",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RequiredTagsOnUnit": ["defend_building_3b"],
  "ProgressFormat": "[numberOfUnitsToDefend] Must Survive, [numberOfUnitsToDefendRemaining] Remain",
  "Description": "The objective for the player to defend the buildings"
}
```

## DestroyLance

This node creates an objective that allows you to specify a lance that should be destroyed.

| Property              | Required | Default        | Details                                                                                                                                                                                                              |
| --------------------- | -------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                  | true     | -              | Name of the Node that will be used for the Unity game object                                                                                                                                                         |
| Type                  | true     | `Objective`    | Type of node                                                                                                                                                                                                         |
| SubType               | true     | `DestroyLance` | Subtype of node                                                                                                                                                                                                      |
| Guid                  | true     | -              | A [UUIDv4](https://www.uuidgenerator.net/) that you then use in the contract json                                                                                                                                    |
| ContractObjectiveGuid | true     | -              | The UUIDv4 that you've specified for the contract objective (this is currently set in the contract json but in future versions of the contract type builder you'll be able to specify it in the contract build file) |
| Title                 | true     | -              | The default title for the objective. This is always overriden by the contract json for contract specific titles                                                                                                      |
| Priority              | true     | -              | Specifies the priority, which is the order in the objective list it appears (higher or lower)                                                                                                                        |
| DisplayToUser         | false    | `true`         | Controls if this objective should be displayed to the player or not. Useful for hidden objectives                                                                                                                    |
| IsPrimaryObjective    | true     | -              | Controls if the objective should be a primary or secondary objective                                                                                                                                                 |
| LanceToDestroyGuid    | true     | -              | UUIDv4 of the enemy lance spawner that you wish to link this objective to                                                                                                                                            |

#### Example

```json
{
  "Name": "Objective_DestroyLance",
  "Type": "Objective",
  "SubType": "DestroyLance",
  "Guid": "a96a7b04-85cf-4052-8ceb-1063b273c87f", // Must match the objective guid in the contract .json
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd", // Must match the contract guid in the contract .json
  "Title": "Destroy the turret lance", // This would almost always be overridden by the contract override (json)
  "Priority": 1,
  "IsPrimaryObjective": true,
  "LanceToDestroyGuid": "223fd528-c333-4367-883c-a817acf24360" // UUIDv4 of the enemy lance spawner
}
```

## OccupyRegion

This node creates an objective requiring tagged units to enter and optionally hold a region for a specified duration.

| Property                  | Required | Default               | Details                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------- | -------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                      | true     | -                     | Name of the Node that will be used for the Unity game object                                                                                                                                                                                                                                                                                                     |
| Type                      | true     | `Objective`           | Type of node                                                                                                                                                                                                                                                                                                                                                     |
| SubType                   | true     | `OccupyRegion`        | Subtype of node                                                                                                                                                                                                                                                                                                                                                  |
| Guid                      | true     | -                     | A [UUIDv4](https://www.uuidgenerator.net/) that you then use in the contract json                                                                                                                                                                                                                                                                                |
| ContractObjectiveGuid     | true     | -                     | The UUIDv4 that you've specified for the contract objective (this is currently set in the contract json but in future versions of the contract type builder you'll be able to specify it in the contract build file)                                                                                                                                             |
| Title                     | true     | -                     | The default title for the objective. This is always overriden by the contract json for contract specific titles                                                                                                                                                                                                                                                  |
| Priority                  | true     | -                     | Specifies the priority, which is the order in the objective list it appears (higher or lower)                                                                                                                                                                                                                                                                    |
| DisplayToUser             | false    | `true`                | Controls if this objective should be displayed to the player or not. Useful for hidden objectives                                                                                                                                                                                                                                                                |
| IsPrimaryObjective        | true     | -                     | Controls if the objective should be a primary or secondary objective                                                                                                                                                                                                                                                                                             |
| RegionGuid                | true     | -                     | The UUIDv4 of the region that has been created with a `Region` node                                                                                                                                                                                                                                                                                              |
| LanceToUseRegionGuid      | true     | -                     | Lance spawner UUIDv4 of the lance you wish to track with this object heading to the region                                                                                                                                                                                                                                                                       |
| ProgressFormat            | false    | -                     | The progress format has access to certain variables of the objective and can be set out in a title. <br /><br /> Usable: `[occupyUnitsRemaining]`, `[unitsOccupyingSoFar]`, `[numberOfUnitsToOccupy]`, `[opposingUnitsInRegion]`, `[durationRemaining]`, `[pluralDurationType]`<br /><br />Example: `with [unitsOccupyingSoFar]/[numberOfUnitsToOccupy] unit(s)` |
| Description               | true     | -                     | Development description helpful for debugging but not displayed to the player                                                                                                                                                                                                                                                                                    |
| RequiredTagsOnUnit        | true     | -                     | The tags required on the units that trigger this region and occupy objective                                                                                                                                                                                                                                                                                     |
| RequiredTagsOnOpposingUnits | false    | -                     | The tags used to select who is classified as `OpposingUnits`. The older names `RequiredTagsOpposingUnits` and `RequiredTagsOnOpposingUnit` are still read                                                                                                                                                                                                        |
| NumberOfUnitsToOccupy     | true     | -                     | The number of units to occupy this region to satisfy the objective. This either instantly completes the objective or starts the duration countdown                                                                                                                                                                                                               |
| DurationToOccupy          | false    | `0`, which is forever | Specifies how long the units should remain in the region for                                                                                                                                                                                                                                                                                                     |
| DurationType              | false    | `Rounds`              | Specifies the type of duration to use if a `DurationToOccupy` is set. <br /><br />Usable: `Rounds`, `Phases`, `Instant`, `AfterMoveComplete`                                                                                                                                                                                                                     |
| UseDropship               | false    | `false`               | If set to `true`, once the occupy duration is over the Leopard dropship will appear                                                                                                                                                                                                                                                                              |

#### Example

```json
{
  "Name": "Objective_Investigate_Region",
  "Type": "Objective",
  "SubType": "OccupyRegion",
  "Guid": "786166e2-22ea-45c1-9786-68df31958bd8", // Must match the objective guid in the contract .json
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd", // Must match the contract guid in the contract .json
  "Title": "Investigate the Blackout",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RegionGuid": "e7e9f35b-7ed8-404e-9dae-69be61de2dd3",
  "LanceToUseRegionGuid": "76b654a6-4f2c-4a6f-86e6-d4cf868335fe", // Player lance GUID
  "ProgressFormat": "with [unitsOccupyingSoFar]/[numberOfUnitsToOccupy] unit(s)",
  "Description": "The objective for the player to investigate the blackout",
  "RequiredTagsOnUnit": ["Player 1"],
  "NumberOfUnitsToOccupy": 2,
  "DurationToOccupy": 1,
  "DurationType": "AfterMoveComplete"
}
```

## DestroyXUnits

This node creates an objective that allows you to create a destroy objective for tagged buildings or units.

| Property               | Required | Default        | Details                                                                                                                                                                                                                                                                                                                                    |
| ---------------------- | -------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Name                   | true     | -              | Name of the Node that will be used for the Unity game object                                                                                                                                                                                                                                                                               |
| Type                   | true     | `Objective`    | Type of node                                                                                                                                                                                                                                                                                                                               |
| SubType                | true     | `DestroyXUnits` | Subtype of node                                                                                                                                                                                                                                                                                                                            |
| Guid                   | true     | -              | A [UUIDv4](https://www.uuidgenerator.net/) that you then use in the contract json                                                                                                                                                                                                                                                          |
| ContractObjectiveGuid  | true     | -              | The UUIDv4 that you've specified for the contract objective (this is currently set in the contract json but in future versions of the contract type builder you'll be able to specify it in the contract build file)                                                                                                                       |
| Title                  | true     | -              | The default title for the objective. This is always overriden by the contract json for contract specific titles                                                                                                                                                                                                                            |
| Priority               | true     | -              | Specifies the priority, which is the order in the objective list it appears (higher or lower)                                                                                                                                                                                                                                              |
| DisplayToUser          | false    | `true`         | Controls if this objective should be displayed to the player or not. Useful for hidden objectives                                                                                                                                                                                                                                          |
| IsPrimaryObjective     | true     | -              | Controls if the objective should be a primary or secondary objective                                                                                                                                                                                                                                                                       |
| RequiredTagsOnUnit     | true     | -              | Specifies the tags of any building or unit that should be destroyed                                                                                                                                                                                                                                                                        |
| NumberOfUnitsToDestroy | false    | `1`            | Specifies the number of units that should be destroyed. Be aware, if you specify too many units and you don't have enough tagged units to satisfy the objective - it will autofail                                                                                                                                                         |
| ProgressFormat         | false    | -              | The progress format has access to certain variables of the objective and can be set out in a title.<br /><br /> Usable: `[killedUnitsSoFar]`, `[numberOfUnitsToKill]`, `[percentageComplete]`, `[unitsStillNeededToMeetThreshold]`<br /><br />Example: `Destroy [numberOfUnitsToKill] Buildings, [unitsStillNeededToMeetThreshold] Remain` |
| RegionGuid             | false    | `""`           | Optional `Region` GUID used as a camera focus and beacon fallback when clicking the objective in the HUD |
| Description            | true     | -              | Development description helpful for debugging but not displayed to the player                                                                                                                                                                                                                                                              |

#### Example

```json
{
  "Name": "Objective_DestroyBuildings",
  "Type": "Objective",
  "SubType": "DestroyXUnits",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699", // Must match the objective guid in the contract .json
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd", // Must match the contract guid in the contract .json
  "Title": "Destroy buildings",
  "Priority": 1,
  "IsPrimaryObjective": true,
  "RequiredTagsOnUnit": ["destroy_building_1a"],
  "ProgressFormat": "Destroy [numberOfUnitsToKill] Buildings, [unitsStillNeededToMeetThreshold] Remain",
  "Description": "The objective for the player to destroy the buildings"
}
```

## DestroyXDestructibles

This node creates an objective that allows you to create a destroy objective for destructibles within a region.

| Property                      | Required | Default                 | Details                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------- | -------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                          | true     | -                       | Name of the Node that will be used for the Unity game object                                                                                                                                                                                                                                                                                    |
| Type                          | true     | `Objective`             | Type of node                                                                                                                                                                                                                                                                                                                                    |
| SubType                       | true     | `DestroyXDestructibles` | Subtype of node                                                                                                                                                                                                                                                                                                                                 |
| Guid                          | true     | -                       | A [UUIDv4](https://www.uuidgenerator.net/) that you then use in the contract json                                                                                                                                                                                                                                                               |
| ContractObjectiveGuid         | true     | -                       | The UUIDv4 that you've specified for the contract objective (this is currently set in the contract json but in future versions of the contract type builder you'll be able to specify it in the contract build file)                                                                                                                            |
| Title                         | true     | -                       | The default title for the objective. This is always overriden by the contract json for contract specific titles                                                                                                                                                                                                                                 |
| Priority                      | true     | -                       | Specifies the priority, which is the order in the objective list it appears (higher or lower)                                                                                                                                                                                                                                                   |
| DisplayToUser                 | false    | `true`                  | Controls if this objective should be displayed to the player or not. Useful for hidden objectives                                                                                                                                                                                                                                               |
| IsPrimaryObjective            | true     | -                       | Controls if the objective should be a primary or secondary objective                                                                                                                                                                                                                                                                            |
| RegionGuid                    | true     | -                       | Specifies the region the destructibles are in                                                                                                                                                                                                                                                                                                   |
| CountType                     | false    | `Number`                | Specifices the value type for this objective.<br /><br /> Usable: `Number` or `Percentage`                                                                                                                                                                                                                                                      |
| ValueOfDestructiblesToDestroy | false    | `1`                     | Specifices the number, or percentage, of destructibles to be destroyed in the region.<br /><br />Percentage values are from 1-100.                                                                                                                                                                                                              |
| ProgressFormat                | false    | -                       | The progress format has access to certain variables of the objective and can be set out in a title.<br /><br /> Usable: `[destroyedDestructiblesSoFar]`, `[numberOfDestructiblesToDestroy]`, `[percentageComplete]`, `[destructiblesStillNeededToMeetThreshold]`<br /><br />Example: `Destroy [percentageComplete] of the Local Infrastructure` |
| Description                   | true     | -                       | Development description helpful for debugging but not displayed to the player                                                                                                                                                                                                                                                                   |

#### Example

```json
{
  "Name": "Objective_DestroyDestructibles",
  "Type": "Objective",
  "SubType": "DestroyXDestructibles",
  "Guid": "67b973aa-d770-4be7-bfee-36b516bc4699", // Must match the objective guid in the contract .json
  "ContractObjectiveGuid": "73275787-720a-4c33-9f20-953b1bbf48bd", // Must match the contract guid in the contract .json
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

## Generic

This node creates an empty (`EmptyObjectiveObjective`) objective whose completion or failure is driven entirely by triggers and results (such as `CompleteObjective` or `SetStatus`).

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Name` | true | - | Name of the node used for the Unity game object |
| `Type` | true | `Objective` | Type of node |
| `SubType` | true | `Generic` | Subtype of node |
| `Guid` | true | - | A [UUIDv4](https://www.uuidgenerator.net/) matching the objective GUID in the contract JSON |
| `ContractObjectiveGuid` | true | - | The contract objective UUIDv4 |
| `Title` | true | - | Default display title for the objective |
| `Priority` | true | - | Order in the HUD objective list |
| `DisplayToUser` | false | `true` | Controls whether the objective is visible to the player |
| `IsPrimaryObjective` | true | - | Controls whether the objective is a primary or secondary objective |
| `RegionGuid` | false | `""` | Optional `Region` GUID to link for camera focus and region highlighting when the player clicks the objective in the HUD |
| `Description` | false | `Title` | Development description helpful for debugging, not displayed to the player |
