---
title: "Tags On Unit Defs Conditional"
sidebar:
  label: "Tags On Unit Defs"
audit: checked
---

The `TagsOnUnitDefs` conditional selects units in combat - either by a Lance Spawner or by encounter tags - and checks their static unit definition tags (`MechTags` on `MechDef`, `VehicleTags` on `VehicleDef`, or `TurretTags` on `TurretDef`).

If `UnitDefTags` is empty or no units match the selector, the conditional returns `false`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `TagsOnUnitDefs` | Conditional type identifier. |
| `TargetType` | false | `Tags` | How units are selected: `LanceSpawner` selects units belonging to a chosen Lance Spawner; `Tags` selects units matching all specified encounter tags. If omitted, inferred as `LanceSpawner` when `LanceSpawnerGuid` is set and `Tags` is empty. |
| `LanceSpawnerGuid` | Conditional | `""` | Required when `TargetType` is `LanceSpawner`. GUID of the Lance Spawner whose units are checked. |
| `Tags` | Conditional | `[]` | Required when `TargetType` is `Tags`. Encounter tags used to select units - a unit must have **all** listed tags. |
| `OnlyAliveUnits` | false | `true` | When `true`, dead units are skipped. |
| `MatchMode` | false | `All` | How `UnitDefTags` are checked on each unit: `All` requires a unit's definition to contain every tag in `UnitDefTags`; `Any` requires at least one. |
| `RequireAllUnitsToMatch` | false | `false` | When `false`, the conditional passes if at least one selected unit matches. When `true`, every selected unit must match (and at least one unit must be selected). |
| `UnitDefTags` | true | `[]` | Static unit definition tags (`MechTags`, `VehicleTags`, or `TurretTags`) to check on the selected units, matched case-insensitively. |

## Examples

### Check if any unit in a Lance Spawner has a MechDef tag

```json
"Conditionals": [
  {
    "Type": "TagsOnUnitDefs",
    "TargetType": "LanceSpawner",
    "LanceSpawnerGuid": "a4f3b982-47d1-4a92-9234-90f32461487c",
    "OnlyAliveUnits": true,
    "MatchMode": "Any",
    "RequireAllUnitsToMatch": false,
    "UnitDefTags": [
      "unit_assault",
      "unit_heavy"
    ]
  }
]
```

### Require every surviving unit with an encounter tag to have all specified definition tags

```json
"Conditionals": [
  {
    "Type": "TagsOnUnitDefs",
    "TargetType": "Tags",
    "Tags": [
      "unit_boss_lance"
    ],
    "OnlyAliveUnits": true,
    "MatchMode": "All",
    "RequireAllUnitsToMatch": true,
    "UnitDefTags": [
      "unit_mech",
      "unit_hero"
    ]
  }
]
```
