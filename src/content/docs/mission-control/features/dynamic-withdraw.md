---
title: "Dynamic Withdraw"
audit: checked
---
When withdrawing from a contract, Dynamic Withdraw spawns an extraction zone on the map instead of ending the mission instantly. You must move your lance to the extraction zone to escape.

Mission Control places the zone away from nearby enemies (within `MaxDistanceForZone × 2.5`) and verifies pathfinding reachability for surviving player 'Mechs, falling back smoothly to wider search bands if the terrain is tight. Dynamic Withdraw is automatically disabled in Skirmish mode.

```json
"DynamicWithdraw": {
  "Enable": true,
  "EnableForFlashpoints": true,
  "EnableForStory": false,
  "IncludeContractTypes": [],
  "ExcludeContractTypes": ["SoloDuel", "DuoDuel"],
  "MinDistanceForZone": 200,
  "MaxDistanceForZone": 300,
  "DisorderlyWithdrawalCompatibility": false
}
```

### Settings Breakdown

| Path                                | Required? | Default (C# / `settings.json`)   | Details                                                                                                                                                                                             |
| ----------------------------------- | --------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Enable`                            | Optional  | `true`                           | Enables or disables Dynamic Withdraw.                                                                                                                                                               |
| `EnableForFlashpoints`              | Optional  | `true`                           | Enables Dynamic Withdraw for Flashpoints if `EnableFlashpointOverrides` is `true`.                                                                                                                  |
| `EnableForStory`                    | Optional  | `false`                          | Enables Dynamic Withdraw for Story contracts if `EnableStoryOverrides` is `true`.                                                                                                                   |
| `IncludeContractTypes`              | Optional  | `[]` (All contract types)        | When non-empty, limits Dynamic Withdraw to only the listed contract types and overrides `ExcludeContractTypes`.                                                                                     |
| `ExcludeContractTypes`              | Optional  | `[]` / `["SoloDuel", "DuoDuel"]` | Excludes Dynamic Withdraw on the listed contract types. Ignored if `IncludeContractTypes` is set.                                                                                                   |
| `MinDistanceForZone`                | Optional  | `50` / `200`                     | Minimum distance (in metres) from the calculated centroid of living player units when placing the extraction zone, biased away from nearby enemies.                                                 |
| `MaxDistanceForZone`                | Optional  | `400` / `300`                    | Maximum distance (in metres) from the calculated centroid of living player units when placing the extraction zone, biased away from nearby enemies.                                                 |
| `DisorderlyWithdrawalCompatibility` | Optional  | `false`                          | Attempted compatibility for the Disorderly Withdrawal mod. Allows both to coexist, though combined use provides limited benefit due to different withdrawal mechanics.                              |
