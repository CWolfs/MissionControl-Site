---
title: "Set Units in Region to be Tagged Objective Targets Result"
sidebar:
  label: "Set Units In Region To Be Tagged Objective Targets"
audit: checked
---
The `SetUnitsInRegionToBeTaggedObjectiveTargets` result is a helper result. It's an optimised combination of:

- `TagUnitsInRegion` result
- `SetTeamByTag` result
- `SetIsObjectiveTargetByTag` result

This selects a specified number of units within a `Region` to be tagged, set to a specified `Team` and have the `IsObjectiveTarget` flag set on them. If collateral damage leaves fewer eligible buildings than a linked `DestroyXUnits` objective requires, Mission Control clamps the objective's kill count (or auto-succeeds it if zero remain) to prevent soft-locks.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetUnitsInRegionToBeTaggedObjectiveTargets` | Result type identifier. |
| `RegionGuid` | true | - | GUID of the `Region`. |
| `UnitType` | true | - | Type of unit to tag. Currently supports: `Building`. |
| `NumberOfUnits` | false | `0` | Number of units to tag, set team and set `IsObjectiveTarget` on (`0` tags all eligible buildings in the region). |
| `Team` | true | - | Team to change units to. Supported teams: `Player1`, `Player2`, `Employer`, `EmployersAlly`, `Target`, `TargetAlly`, `NeutralToAll`, `HostileToAll`, `World`. |
| `IsObjectiveTarget` | false | `true` | Marks the matched units as objective targets (`true` or `false`). |
| `Tags` | true | - | Tags to apply to the matched buildings. |
| `ExcludedTags` | false | `[]` | Optional encounter tags that disqualify a building in the region from being selected (useful when multiple objectives share or overlap an area). |

## Example

```json
{
  "Name": "Trigger_Tag_Buildings_3b",
  "TriggerOn": "OnEncounterStateChanged",
  "Description": "Tag buildings on chunk active for 3b",
  "Conditionals": [
    {
      "Type": "EncounterObjectMatchesStateConditional",
      "Guid": "df31d9e4-762f-4556-bc49-ce8dc1659c0a",
      "Status": "Active"
    }
  ],
  "Results": [
    {
      "Type": "SetUnitsInRegionToBeTaggedObjectiveTargets",
      "RegionGuid": "21a03616-c88b-4edd-a9a9-b4dd54b46d6c",
      "UnitType": "Building",
      "NumberOfUnits": 4,
      "Team": "Employer",
      "IsObjectiveTarget": true,
      "Tags": ["defend_building_3b"],
      "ExcludedTags": ["already_targeted"]
    }
  ]
}
```
