---
title: "Spawner"
audit: checked
---
The `Spawner` node creates lance spawners on the map for player lances, enemy/allied 'Mechs, vehicles and turrets.

## SimpleLance

Spawns a lance of units (Mechs, vehicles or turrets) for a specified team. Designer writes `"SubType": "SimpleLance"`; legacy builds using `"SubType": "SimpleSpawner"` are still accepted identically.

| Property                | Required | Default       | Details                                                                                                                                                                                                                                                                          |
| ----------------------- | -------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Name`                  | true     | -             | Name of the node used for the Unity game object.                                                                                                                                                                                                                                 |
| `Type`                  | true     | `Spawner`     | Type of node.                                                                                                                                                                                                                                                                    |
| `SubType`               | true     | `SimpleLance` | Subtype of node (`SimpleLance` preferred; legacy `SimpleSpawner` also accepted).                                                                                                                                                                                                 |
| `Position`              | false    | -             | World or local position of the lance spawner.                                                                                                                                                                                                                                    |
| `Rotation`              | false    | -             | World or local Euler rotation of the lance spawner.                                                                                                                                                                                                                              |
| `Team`                  | true     | -             | Team key. Supported values: `Player1`, `Target`, `TargetAlly`, `Employer`, `EmployersAlly`, `NeutralToAll`, `HostileToAll`.                                                                                                                                                      |
| `Guid`                  | true     | -             | [UUIDv4](https://www.uuidgenerator.net/) matching `lanceSpawner.EncounterObjectGuid` in the contract override JSON. For `Player1`, must be the hardcoded BattleTech GUID `76b654a6-4f2c-4a6f-86e6-d4cf868335fe`.                                                                 |
| `SpawnPointGuids`       | true     | -             | Array of [UUIDv4](https://www.uuidgenerator.net/)s - one per unit spawn point in the lance. Determines the number of units and matches `unitSpawnPointOverrideList` in the contract override JSON.                                                                               |
| `SpawnPointPositions`   | false    | -             | Object mapping each `SpawnPointGuid` to a Position object (`Type` + `Value` `{ x, y, z }`).                                                                                                                                                                                      |
| `SpawnPointRotations`   | false    | -             | Object mapping each `SpawnPointGuid` to a Rotation object (`Type` + `Value` `{ x, y, z }`).                                                                                                                                                                                      |
| `MountOn`               | false    | -             | Object mapping a unit's `SpawnPointGuid` to a Unity scene object path in the map. Places the unit on top of that object's collider (useful for turret towers or rooftop units).                                                                                                  |
| `PreciseSpawnPoints`    | false    | `false`       | When `false` (default), unit spawn points snap to the nearest hex grid point on the ground (preserving local `y` offsets). When `true`, uses exact XYZ coordinates with **no** hex snapping and **no** terrain height adjustment - you must supply the exact `y` height.         |
| `SpawnType`             | true     | `Leopard`     | Spawn animation method: `Leopard`, `DropPod`, or `Instant`.                                                                                                                                                                                                                      |
| `AI`                    | false    | `[]`          | Array of [AI Orders](/reference/ai-orders/) applied when the lance spawns (ignored for `Player1`). Any `SetBehaviourTree` order sets the spawner's default behaviour tree directly.                                                                                              |
| `AlertLanceOnSpawn`     | false    | `false`       | Sets whether the lance starts alerted on spawn (ignored for `Player1`). Needed for combat/hunting AI behaviours when spawning out of sight.                                                                                                                                      |
| `DefaultDetectionRange` | false    | `200`         | Default detection range on the spawner.                                                                                                                                                                                                                                          |
| `Tags`                  | false    | `[]`          | Encounter tags applied to the lance spawner and its units for use in triggers, conditionals, results and AI orders.                                                                                                                                                              |

:::note
The legacy `SpawnPoints` integer field is no longer read - the unit count comes solely from `SpawnPointGuids`. `SpawnUnitTypeHint` written by Designer is editor-only metadata ignored by Mission Control at runtime.
:::

### Example

```json
{
  "Name": "Lance_Enemy_OpposingForce",
  "Type": "Spawner",
  "SubType": "SimpleLance",
  "Position": {
    "Type": "World",
    "Value": { "x": 0, "y": 0, "z": 0 }
  },
  "Rotation": {
    "Type": "World",
    "Value": { "x": 0, "y": 0, "z": 0 }
  },
  "Team": "Target",
  "Guid": "f426f0dc-969d-477d-81a9-d02f9e1eff79",
  "SpawnPointGuids": [
    "6cd3107e-0f9d-4809-ab8c-fb30faf4cd80",
    "14c58a13-96a6-4f91-a1e5-47b5d02b81d1",
    "92ea4a9a-0ea5-4445-b8ba-89a167e478de",
    "0cf6442f-d67d-41e3-a658-c5e9f564cf9e"
  ],
  "SpawnType": "Leopard",
  "AI": [
    {
      "Type": "StayInsideRegion",
      "RegionGuid": "21a03616-c88b-4edd-a9a9-b4dd54b46d6c"
    },
    {
      "Type": "MagicKnowledgeByTag",
      "Action": "Add",
      "Tags": ["Player 1"]
    },
    {
      "Type": "PrioritiseTaggedUnit",
      "Tags": ["defend_building_3b"],
      "Priority": 1
    }
  ],
  "AlertLanceOnSpawn": true
}
```

### `MountOn` Example

```json
"MountOn": {
  "38538181-1208-4cd1-bad9-7469f2cb9478": "PlotParent/FireMission_Turrets/PlotVariant1/envPrfFndn_turretTowerMount (1)",
  "6552d0c2-b705-49b8-a4f8-5205e537db05": "PlotParent/FireMission_Turrets/PlotVariant1/envPrfFndn_turretTowerMount (2)",
  "23e3c6ad-31e3-459b-9f0c-a7f5614e4662": "PlotParent/FireMission_Turrets/PlotVariant1/envPrfFndn_turretTowerMount (4)"
}
```
