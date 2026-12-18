---
title: "Random Spawns"
audit: checked
---
Depending on the contract type, lance spawn locations change on every playthrough using contract-type-specific [Encounter Rulesets](/mission-control/features/encounter-rulesets/).

In v1.6.0, Mission Control's spawn placement and pathfinding system was rebuilt around a single per-contract reachability map - dramatically speeding up contract loading while preventing units from spawning half in the ground, on urban rooftops, in deep water, stranded on cliffs, marooned in vehicles on steep terrain, or directly inside enemy turret and ambush trigger zones.

```json
"RandomSpawns": {
  "Enable": true,
  "EnableForFlashpoints": true,
  "EnableForStory": false,
  "IncludeContractTypes": [],
  "ExcludeContractTypes": ["SoloDuel", "DuoDuel"]
}
```

### Settings Breakdown

| Path                   | Required? | Default (C# / `settings.json`)     | Details                                                                                                                                      |
| ---------------------- | --------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Enable`               | Optional  | `true`                             | Enables or disables Random Spawns.                                                                                                           |
| `EnableForFlashpoints` | Optional  | `true`                             | Enables Random Spawns for Flashpoints if `EnableFlashpointOverrides` is `true`.                                                              |
| `EnableForStory`       | Optional  | `false`                            | Enables Random Spawns for Story contracts if `EnableStoryOverrides` is `true`.                                                               |
| `IncludeContractTypes` | Optional  | `[]` (All contract types)          | When non-empty, limits Random Spawns to only the listed contract types and overrides `ExcludeContractTypes`.                                 |
| `ExcludeContractTypes` | Optional  | `[]` / `["SoloDuel", "DuoDuel"]`   | Excludes Random Spawns on the listed contract types. Ignored if `IncludeContractTypes` is set.                                               |

Random Spawns can also be toggled per contract using `RandomSpawns.Enable` in a [Per-Contract Override](/mission-control/features/per-contract-overrides/).
