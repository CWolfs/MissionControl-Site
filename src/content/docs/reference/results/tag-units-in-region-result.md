---
title: "Tag Units In Region Result"
sidebar:
  label: "Tag Units In Region"
audit: checked
---
The `TagUnitsInRegion` result adds (or removes) encounter tags on living units or buildings inside a specified `Region`. Supports buildings, 'Mechs, vehicles, turrets, or any living actor.

## Properties

| Property        | Required | Default            | Details                                                                                                                                                   |
| --------------- | -------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Type`          | true     | `TagUnitsInRegion` | Result type identifier.                                                                                                                                   |
| `RegionGuid`    | true     | -                  | GUID of the `Region` to search.                                                                                                                           |
| `UnitType`      | true     | -                  | Kind of target to match (case-insensitive): `Building`, `Mech`, `Vehicle`, `Turret`, or `Unit` / `Any` / `Actor` (any living `AbstractActor`).            |
| `NumberOfUnits` | false    | `0`                | Maximum number of targets to tag. `0` (default) tags **all** matching targets in the region; values `> 0` shuffle candidates and pick up to that many.    |
| `Tags`          | true     | -                  | Encounter tags to add (or remove when `RemoveTags` is `true`).                                                                                            |
| `RemoveTags`    | false    | `false`            | When `true`, removes `Tags` from matching targets in the region instead of adding them.                                                                   |

## Example

```json
{
  "Type": "TagUnitsInRegion",
  "RegionGuid": "21a03616-c88b-4edd-a9a9-b4dd54b46d6c",
  "UnitType": "Mech",
  "NumberOfUnits": 0,
  "Tags": ["inside_killzone"],
  "RemoveTags": false
}
```
