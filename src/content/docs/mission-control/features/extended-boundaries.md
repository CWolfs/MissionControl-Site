---
title: "Extended Boundaries"
audit: checked
---
Extended Boundaries expands the encounter's playable boundary so contracts use far more of each map - up to the full playable area (around `1948 × 1948` inside BattleTech's `2048 × 2048` map grid).

In **Version 2** (the default in v1.6.0), boundaries expand symmetrically from the current encounter centre and clamp cleanly per edge to the map limits, allowing asymmetric expansion without overflowing the map. Any `IncreaseBoundarySizeByPercentage` value greater than `0.75` (for example `0.76` or `1`) expands directly to the maximum playable map size. Setting `Version` to `1` reverts to the legacy v1 expansion behaviour.

`MapId` and `ContractTypeName` overrides can be used together or on their own. A more specific override always wins:

```text
MapId + ContractTypeName  -->  MapId only  -->  ContractTypeName only
```

## Settings Breakdown

```json
"ExtendedBoundaries": {
  "Enable": true,
  "EnableForFlashpoints": true,
  "EnableForStory": false,
  "IncludeContractTypes": [],
  "ExcludeContractTypes": ["SoloDuel", "DuoDuel", "HoldTheLine", "GuerillaWarfare", "ArtilleryAssault"],
  "IncreaseBoundarySizeByPercentage": 0.3,
  "Version": 2,
  "Overrides": [
    {
      "MapId": "mapGeneral_fallenHills_uDeso",
      "ContractTypeName": "SimpleBattle",
      "IncreaseBoundarySizeByPercentage": 0.4
    },
    {
      "MapId": "mapGeneral_fallenHills_uDeso",
      "IncreaseBoundarySizeByPercentage": 0.6
    },
    {
      "ContractTypeName": "SimpleBattle",
      "IncreaseBoundarySizeByPercentage": 0.3
    }
  ]
}
```

| Path                               | Required? | Default (C# / `settings.json`)                                                      | Example                                   | Details                                                                                                               |
| ---------------------------------- | --------- | ----------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `Enable`                           | Optional  | `true`                                                                              | `true` or `false`                         | Enables or disables Extended Boundaries.                                                                              |
| `EnableForFlashpoints`             | Optional  | `true`                                                                              | `true` or `false`                         | Enables Extended Boundaries for Flashpoints if `EnableFlashpointOverrides` is `true`.                                 |
| `EnableForStory`                   | Optional  | `false`                                                                             | `true` or `false`                         | Enables Extended Boundaries for Story contracts if `EnableStoryOverrides` is `true`.                                  |
| `IncludeContractTypes`             | Optional  | `[]` (All contract types)                                                           | `["Rescue", "DestroyBase"]`               | When non-empty, limits boundary expansion to only the listed contract types and overrides `ExcludeContractTypes`.     |
| `ExcludeContractTypes`             | Optional  | `[]` / `["SoloDuel", "DuoDuel", "HoldTheLine", "GuerillaWarfare", "ArtilleryAssault"]` | `["Assassinate", "CaptureBase"]`       | Excludes boundary expansion on the listed contract types. Ignored if `IncludeContractTypes` is set.                   |
| `IncreaseBoundarySizeByPercentage` | Optional  | `0.2` / `0.3`                                                                       | `0.1` (10%), `0.3` (30%), `1` (max size)  | Fraction of the current boundary size to grow by. In v2, values above `0.75` expand to the full playable map area.    |
| `Version`                          | Optional  | `2`                                                                                 | `2` (default) or `1` (legacy)             | Selects boundary growth logic (`2` = improved v2 per-edge clamping; `1` = legacy v1 behaviour).                       |
| `Overrides`                        | Optional  | `[]`                                                                                | See below                                 | Map- and contract-type-specific boundary size overrides.                                                              |

### Overrides

| Path                               | Required? | Default | Details                                           |
| ---------------------------------- | --------- | ------- | ------------------------------------------------- |
| `MapId`                            | Optional  | N/A     | Map ID to match (alone or with `ContractTypeName`). |
| `ContractTypeName`                 | Optional  | N/A     | Contract type name to match (alone or with `MapId`). |
| `IncreaseBoundarySizeByPercentage` | Optional  | `0.2`   | Override for the boundary growth percentage.      |

Extended Boundaries can also be overridden per contract (`Enable`, `IncreaseBoundarySizeByPercentage` and `Version`) in a [Per-Contract Override](/mission-control/features/per-contract-overrides/).
