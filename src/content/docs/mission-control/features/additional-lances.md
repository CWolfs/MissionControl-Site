---
title: "Additional Lances"
audit: checked
---
Additional enemy and ally lances will spawn based on contract type, biome type, faction reputation, allies/enemies, percentage chances, maximum limits and lance configs. For global `settings.json` options (such as `ExcludeFromAutocomplete`, `DisableAllies`, `DisableEnemies`, `MatchAllyLanceCountToEnemy` and `DropWeightInfluence`), see [Settings](/mission-control/settings/#additional-lances).

Additional enemy and ally lances can be spawned in all contract types based on contract type, biome type, percentage chances, maximum limits and lance configs. These are controlled by the files under `config/AdditionalLances`. There is a file for each difficulty level. A single difficulty level is the equivalent to 1/2 contract skull value so, for example, the file `Difficulty6.json` would be used if you select a 3 skull contract - if the game actually gives you a 3 skull contract. Often you get `+/- 1` difficulty level so you may get a `5` (2 and 1/2 skulls) or a `7` (3 and 1/2 skulls) difficulty contract instead without realising it.

Lances are defined using a similar configuration to how they are defined in the contract `.json` files. They can be lances with specific mechs, or make use of tags for the game to select an appropriate lance. You can find some predefined lance files used by MC under the `lances` folder. You can create your own and they will be loaded. You can create a folder structure of lances for organisational purposes and they will be loaded without issue.

- [Settings Breakdown](#settings-breakdown)
- [Faction and Lance Size Overrides](#faction-and-lance-size-overrides)
- [Lance Definition Breakdown](#lance-definition-breakdown)
- [API Access](#api-access)

## Settings Breakdown

```json
  "AdditionalLances": {
    "IncludeContractTypes": [],
    "ExcludeContractTypes": [],
    "LancePool": {
      "ALL": ["GENERIC_BATTLE_LANCE"]
    },
    "RewardsPerLance": [
      {
        "Type": "ContractBonusRewardFlat",
        "Value": "3000000"
      },
      {
        "Type": "ContractBonusRewardPct",
        "Value": "0.4"
      },
      {
        "Type": "ContractBonusEmployerReputation",
        "Value": "1"
      },
      {
        "Type": "ContractBonusTargetReputation",
        "Value": "-1"
      }
    ],
    "Enemy": {
      "Min": 0,
      "Max": 2,
      "ExcludeContractTypes": ["Rescue"],
      "ChanceToSpawn": 0.4,
      "EliteLances": {
        "Conditions": ["IsEnemy"],
        "Suffix": "_Elite",
        "Overrides": {
          "ChanceToSpawn": 0.6
        }
      },
      "FactionOverrides": {
        "ComStar": {
          "MaxMod": -1,
          "OnlyWhenExtendedLancesActive": true
        }
      },
      "LanceSizeOverrides": {
        "6": {
          "MaxMod": -1,
          "OnlyWhenLargerThanOpposingLance": true
        }
      },
      "LancePool": {
        "ALL": [
          "GENERIC_BATTLE_LANCE"
        ],
        "CONTRACT_TYPE:DestroyBase": [
          "BRAWLER_LANCE", "DEFENDING_LANCE"
        ],
        "CONTRACT_TYPE:DefendBase": [
          "HEAVY_MISSILE_LANCE", "ATTACKING_LANCE"
        ],
        "BIOME:DesertParched": [
          "BBQ_MASTERS"
        ],
        "BIOME:LowlandsSpring": [
          "IM_LIKE_A_TURRET_IN_WATER_I_RUN_SO_HOT"
        ],
        "FACTION:Davion:50:99": [
          "Heavy_Davion_Battle_Lance"
        ]
      }
    },
    "Allies": {
      "Max": 1,
      "ChanceToSpawn": 0.4,
      "EliteLances": {
        "Conditions": ["IsAlly"],
        "Overrides": {
          "Max": 2,
          "ChanceToSpawn": 0.6
        }
      },
      "LancePool": {
        "ALL": [
          "GENERIC_BATTLE_LANCE"
        ],
        "CONTRACT_TYPE:DestroyBase": [
          "HEAVY_MISSILE_LANCE", "ATTACKING_LANCE"
        ],
        "CONTRACT_TYPE:DefendBase": [
          "BRAWLER_LANCE", "DEFENDING_LANCE"
        ]
      }
    }
  }
```

| Path                   | Required? | Default                                                | Example                                                                                                                                                                                    | Details                                                                                                                                                                                                                                                                 |
| ---------------------- | --------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `IncludeContractTypes` | Optional  | All available contract types                           | `["Rescue", "DestroyBase"]` would limit lances to these two contract types <br /><br /> `[]` falls back to default                                                                         | When set, it overrides `ExcludeContractTypes` for this level                                                                                                                                                                                                            |
| `ExcludeContractTypes` | Optional  | No contract types                                      | `["Assassinate", "CaptureBase"]` would exclude Additional Lances on these two contract types <br /><br /> `[]` falls back to default                                                       | Allows you to explicitly exclude additional lance spawns for all teams for the specified contract types. Not used if `IncludeContractTypes` is set                                                                                                                      |
| `LancePool`            | Optional  | `ALL` uses `Generic_Light_Battle_Lance`                | See the above code as a full example. <br /> Can match `ALL`, `CONTRACT_TYPE:{key}`, `BIOME:{key}`, `FACTION:{factionKey}:{startRepRange}:{endRepRange}`, `MRB_LEVEL:{mrbLevel}` and `MRB_RATING:{minRep}:{maxRep}` | All matched conditions are added to one list of lance pool keys. One key per lance spawn is selected at random for the specific lance. These lance keys reference the lances in the `/lances` folder. See [Lance Definition Breakdown](#lance-definition-breakdown) |
| `RewardsPerLance`      | Optional  | `[{"Type": "ContractBonusRewardPct", "Value": "0.75"}]` | -                                                                                                                                                                                          | Specifies which rewards to provide for every enemy lance that the player destroys. Max 4.                                                                                                                                                                               |
| `Enemy`                | Optional  | Children defaults                                      | -                                                                                                                                                                                          | Controls enemy/target specific lance details                                                                                                                                                                                                                            |
| `Allies`               | Optional  | Children defaults                                      | -                                                                                                                                                                                          | Controls allies/employer specific lance details                                                                                                                                                                                                                         |

**RewardsPerLance**

| Path    | Required? | Default | Example                                                                                                                 | Details     |
| ------- | --------- | ------- | ----------------------------------------------------------------------------------------------------------------------- | ----------- |
| `Type`  | Optional  | N/A     | `ContractBonusRewardFlat`, `ContractBonusRewardPct`, `ContractBonusEmployerReputation`, `ContractBonusTargetReputation` | Reward type |
| `Value` | Optional  | N/A     | Value for the appropriate type                                                                                          |             |

**Enemy or Allies**

| Path                   | Required? | Default           | Example                                                                   | Details                                                                                                                                                            |
| ---------------------- | --------- | ----------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Min`                  | Optional  | `0`               | `1`                                                                       | Minimum number of lances guaranteed to spawn (clamped to `Max`). Each lance above `Min` rolls against `ChanceToSpawn`                                              |
| `Max`                  | Optional  | `0`               | `3`                                                                       | Maximum number of lances to attempt to spawn                                                                                                                       |
| `ExcludeContractTypes` | Optional  | No contract types | Same as parent `ExcludeContractTypes`                                     | Allows you to specifically exclude additional lances for a team based on contract type                                                                             |
| `ChanceToSpawn`        | Optional  | `0`               | `0.3`                                                                     | Float number from `0` to `1` to represent percentage. `1` being 100%                                                                                               |
| `EliteLances`          | Optional  | None              | -                                                                         | Specifies if elite lances should spawn based on set conditions                                                                                                     |
| `FactionOverrides`     | Optional  | Empty             | See [Faction and Lance Size Overrides](#faction-and-lance-size-overrides) | Optional per-difficulty overrides keyed by faction ID. Replaces any global `FactionOverrides` / `LanceSizeOverrides` for that faction on this difficulty           |
| `LanceSizeOverrides`   | Optional  | Empty             | See [Faction and Lance Size Overrides](#faction-and-lance-size-overrides) | Optional per-difficulty overrides keyed by resolved Extended Lance size (e.g. `"6"`). Replaces global `LanceSizeOverrides` for that size on this difficulty        |
| `LancePool`            | Optional  | Empty             | Same as parent `LancePool` example                                        | Additive process. Adds to the parent `LancePool`                                                                                                                   |

**EliteLances**

| Path         | Required? | Default    | Example      | Details                                                                                                                                                                                               |
| ------------ | --------- | ---------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Conditions` | Optional  | None       | `["IsAlly"]` | Checks if the player merc company is an ally or enemy to the faction. If this check is true then the settings specified in this object override the general settings. Can match `IsAlly` or `IsEnemy` |
| `Suffix`     | Optional  | `"_ELITE"` | `"_Elite"`   | Suffix appended to selected lance keys when elite conditions match (falls back to the base lance key if no suffixed lance exists)                                                                     |
| `Overrides`  | Optional  | None       | -            | Specifies the overrides to use if the `Conditions` return true                                                                                                                                        |

**EliteLances - Overrides**

| Path            | Required? | Default   | Example | Details                                                                                                             |
| --------------- | --------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| `Min`           | Optional  | Inherited | `1`     | Overrides the generic `Min` setting. Minimum number of lances guaranteed to spawn                                   |
| `Max`           | Optional  | Inherited | `3`     | Overrides the generic `Max` setting. Maximum number of lances to attempt to spawn                                   |
| `ChanceToSpawn` | Optional  | Inherited | `0.3`   | Overrides the generic `ChanceToSpawn` setting. Float number from `0` to `1` to represent percentage. `1` being 100% |

## Faction and Lance Size Overrides

You can adjust Additional Lance `Min` and `Max` counts per faction or per resolved [Extended Lances](/mission-control/features/extended-lances/) lance size. This is useful both for rebalancing factions that drop larger lances (for example reducing 6-unit ComStar or Word of Blake Level IIs by 1 support lance so they do not flood the map with 12 extra units) and for general faction flavour (for example capping Pirates or guaranteeing a support lance for a major faction).

The simplest place to configure these is globally under `AdditionalLances` in `settings.json` (or `settings.modpack.json` / `settings.user.json`), so you do not need to duplicate the same rules across every `DifficultyX.json` file:

```json
"AdditionalLances": {
  "FactionOverrides": {
    "ComStar": {
      "MaxMod": -1,
      "OnlyWhenExtendedLancesActive": true
    },
    "WordOfBlake": {
      "Max": 1
    },
    "AuriganPirates": {
      "Enemy": { "Max": 1 },
      "Allies": { "Max": 0 }
    },
    "ClanWolf": {
      "Min": 1,
      "Max": 1
    }
  },
  "LanceSizeOverrides": {
    "6": {
      "MaxMod": -1,
      "OnlyWhenLargerThanOpposingLance": true
    }
  }
}
```

Faction keys match the `Name` property from `Faction.json` (the same faction IDs listed under [Extended Lances - Faction Ids](/mission-control/features/extended-lances/#faction-ids)), matched case-insensitively. `LanceSizeOverrides` keys are the resolved Extended Lance size as a string (such as `"5"` or `"6"`), so any faction configured in `ExtendedLances.LanceSizes["6"]` or given a per-contract `ExtendedLances` size override of `6` is matched automatically without repeating every faction name.

### Override Properties

| Property                          | Required? | Default   | Example        | Details                                                                                                                                                                                                                                     |
| --------------------------------- | --------- | --------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Min`                             | Optional  | Inherited | `1`            | Sets the minimum number of additional lances guaranteed to spawn (clamped to the resolved `Max`). Any lances between `Min` and `Max` still roll against `ChanceToSpawn`                                                                     |
| `Max`                             | Optional  | Inherited | `1`            | Overrides the resolved `Max` (applied after `EliteLances.Overrides["Max"]`)                                                                                                                                                                 |
| `MaxMod`                          | Optional  | None      | `-1`           | Adds a relative adjustment to the resolved `Max` (e.g. `-1` turns `Max: 2` into `1` and `Max: 1` into `0`). Applied after `Max` if both are specified, and clamped to at least `0`                                                          |
| `OnlyWhenExtendedLancesActive`    | Optional  | `false`   | `true`         | Only applies the override when Extended Lances is active for this team (resolved lance size `> 4`). Automatically skips if Extended Lances is disabled or overridden to `4` for the contract                                                |
| `OnlyWhenLargerThanOpposingLance` | Optional  | `false`   | `true`         | Only applies the override when this team's resolved Extended Lance size is strictly larger than the opposing team's resolved Extended Lance size (e.g. ComStar `6` vs Davion `4`, but not ComStar `6` vs Word of Blake `6`)                |
| `OnlyWhenLargerThanPlayerDrop`    | Optional  | `false`   | `true`         | Only applies the override when this team's resolved Extended Lance size is strictly larger than the player's total deployed unit count. Note: in Bigger Drops modpacks where players drop 6-8+ units, prefer `OnlyWhenExtendedLancesActive` or `OnlyWhenLargerThanOpposingLance` |
| `Enemy`                           | Optional  | None      | `{ "Max": 1 }` | Global `settings.json` only. Team-specific settings for enemy (`targetTeam`) additional lances. Any omitted fields inherit from the parent entry                                                                                            |
| `Allies`                          | Optional  | None      | `{ "Max": 0 }` | Global `settings.json` only. Team-specific settings for ally (`employerTeam`) additional lances. Any omitted fields inherit from the parent entry                                                                                           |

### Precedence and Edge Cases

- **Resolution order (highest priority first):**
  1. API overrides (`MissionControl.Instance.API.SetOverriddenAdditionalLances`)
  2. Per-contract overrides (`AdditionalLances.EnemyLanceCount` / `AllyLanceCount`)
  3. Debug override (`Debug.AdditionalLancesEnemyLanceCount`)
  4. Per-difficulty `FactionOverrides` (in `DifficultyX.json` / `General.json`)
  5. Global `FactionOverrides` (in `settings.json`)
  6. Per-difficulty `LanceSizeOverrides` (in `DifficultyX.json` / `General.json`)
  7. Global `LanceSizeOverrides` (in `settings.json`)
  8. `EliteLances.Overrides` (`Min` / `Max`)
  9. Base `DifficultyX.json` / `General.json` `Min` / `Max`
- **Difficulty profiles with `Max: 0`:** Global overrides in `settings.json` will not enable spawns on difficulty profiles where the team's `Max` (after `EliteLances` overrides) is `0` (such as `Enemy` in `Difficulty1.json` and `Difficulty2.json`). To opt in on a `Max: 0` difficulty profile, define the override directly in that difficulty file's `FactionOverrides` or `LanceSizeOverrides`.
- **Cancelling a global override on a specific difficulty:** Adding an empty entry such as `"ComStar": {}` inside a difficulty file's `FactionOverrides` (or `"6": {}` in `LanceSizeOverrides`) suppresses lower-priority overrides for that difficulty.
- **Interaction with `MatchAllyLanceCountToEnemy`:** When `MatchAllyLanceCountToEnemy` is `true`, allies match the enemy count exactly if no ally faction or lance size override applies. If an ally override does apply, the matched count is clamped to the ally's resolved `[Min, Max]` bounds.
- **`settings.modpack.json` and `settings.user.json`:** Following the same behaviour as `ExtendedLances.LanceSizes`, specifying `AdditionalLances.FactionOverrides` or `AdditionalLances.LanceSizeOverrides` in a settings override file replaces that entire dictionary rather than merging individual keys.

## Lance Definition Breakdown

Lance definitions are defined in the `MissionControl/lances` folder. Each `.json` file should be its own Mission Control lance. You can specify exact lances, or use tagged lances for the game to select an appropriate lance.

```json
{
  "lanceKey": "GENERIC_BATTLE_LANCE",
  "lanceDefId": "Tagged",
  "lanceTagSet": {
    "items": ["lance_type_battle"]
  },
  "lanceExcludedTagSet": {
    "items": []
  },
  "spawnEffectTags": {
    "items": []
  },
  "lanceDifficultyAdjustment": 0,
  "unitSpawnPointOverrideList": [
    {
      "unitType": "Mech",
      "unitDefId": "UseLance",
      "unitExcludedTagSet": {
        "items": []
      },
      "spawnEffectTags": {
        "items": ["spawn_poorly_maintained_50"]
      },
      "pilotDefId": "pilotDef_InheritLance",
      "pilotTagSet": {
        "items": []
      },
      "pilotExcludedTagSet": {
        "items": []
      }
    },
    {
      "unitType": "Mech"
    },
    {
      "unitType": "Vehicle",
      "unitTagSet": {
        "items": ["unit_vehicle_carrier"]
      }
    },
    {
      "unitType": "Mech"
    }
  ]
}
```

| Path                         | Required? | Default            | Example                                                               | Details                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------- | --------- | ------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lanceKey`                   | Required  | N/A                | `GENERIC_BATTLE_LANCE`                                                | Key must be unique. It is used by the mod in the `settings.json` LancePools to specify the lance selection                                                                                                                                                                                                                                                                           |
| `lanceDefId`                 | Optional  | `Tagged`           | `Tagged`, `Manual` or lance def id (e.g. `lancedef_arena_light_fire`) | This specifies what type of lance this definition is. `Tagged` uses the lance tags to select an appropriate lance and `Manual` allows you to manually create a specific lance. If a specific lance def id is used then it ignores the units specified below and uses the full lance definition. `lanceTagSet` and `lanceExcludedTagSet` are ignored if a specific def id is set. |
| `supportAutofill`            | Optional  | `true`             | -                                                                     | When set to `false`, if MC has `Autofill` set to `true` in `ExtendedLances` config, this specific lance config will **not** autofill to the specified `EL` lance size                                                                                                                                                                                                              |
| `lanceTagSet`                | Optional  | Empty              | `"items": ["lance_type_battle", "lance_type_notallvehicles"]`         | Allows the lance definition to specify what type of lance to select by tags (used when `lanceDefId` is `Tagged`)                                                                                                                                                                                                                                                                     |
| `lanceExcludedTagSet`        | Optional  | None               |                                                                       | Allows the lance definition to exclude specific tags when selecting by tag                                                                                                                                                                                                                                                                                                           |
| `spawnEffectTags`            | Optional  | None               | `"items": ["spawn_poorly_maintained_25"]`                             | Allows the lance definition to specify spawn specific tags that apply to the entire lance                                                                                                                                                                                                                                                                                            |
| `lanceDifficultyAdjustment`  | Optional  | `0`                | `1`                                                                   | +/- this amount for the lance difficulty                                                                                                                                                                                                                                                                                                                                             |
| `unitSpawnPointOverrideList` | Optional  | 4 `UseLance` slots | Array of lance members                                                | Per-unit overrides for the lance. If omitted or empty, defaults to 4 `UseLance` slots                                                                                                                                                                                                                                                                                                |

**unitSpawnPointOverrideList**

| Path                  | Required? | Default                 | Example                                                                                                                                                                                          | Details                                                                                                                     |
| --------------------- | --------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `unitType`            | Optional  | `Mech`                  | `Mech`, `Vehicle` or `Turret`                                                                                                                                                                    | Type of lance member                                                                                                        |
| `unitDefId`           | Optional  | `UseLance`              | `mechDef_None`, `mechDef_InheritLance`, `vehicleDef_None`, `vehicleDef_InheritLance`, `turretDef_None`, `turretDef_InheritLance`, `Tagged` or a specific mech def id (e.g `mechdef_orion_ON1-K`) | Determines how the unit is selected. `unitTagSet` is ignored if a specific mech def id is set                               |
| `unitTagSet`          | Optional  | None                    | `"items": ["unit_vehicle_carrier"]`                                                                                                                                                              | Tags for selecting the unit if `Tagged` is selected                                                                         |
| `unitExcludedTagSet`  | Optional  | None                    |                                                                                                                                                                                                  | Allows the unit definition to exclude specific tags when selecting by tag                                                   |
| `spawnEffectTags`     | Optional  | None                    | `"items": ["spawn_poorly_maintained_25"]`                                                                                                                                                        | Allows the unit definition to specify spawn specific tags that apply to the specific lance member                           |
| `pilotDefId`          | Optional  | `pilotDef_InheritLance` | `pilotDef_InheritLance`, `UseLance`, `Tagged`, `pilot_default`, `pilot_commander` or a specific pilot def id (e.g. `pilot_d7_defender`)                                                          | Allows for selection system for pilots. `pilotTagSet` and `pilotExcludedTagSet` are ignored if a specific pilot def id is set |
| `pilotTagSet`         | Optional  | None                    | `"items": ["pilot_npc_outrider"]`                                                                                                                                                                | Tags for selecting the pilot if `Tagged` is selected                                                                        |
| `pilotExcludedTagSet` | Optional  | None                    |                                                                                                                                                                                                  | Allows the pilot definition to exclude specific tags when selecting by tag                                                  |

## API Access

The Additional Lances feature can be accessed and controlled by other mods via the Mission Control API. `teamType` must be either `enemy` or `allies` to represent target or employer respectively. API overrides are ignored for Flashpoint and Story contracts.

Using `MissionControl.Instance.API.` you get the following AL methods.

| Path                                         | Params                                                                                                                                                | Details                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HasOverriddenAdditionalLances`              | `teamType` - `allies` or `enemy`                                                                                                                      | Returns `true` or `false` if the AL lances for the team have been overridden with the API                                                                                                                                                                                                                                                                               |
| `GetOverriddenAdditionalLanceCount`          | `teamType` - `allies` or `enemy`                                                                                                                      | Returns the count of lances to be created as part of the overridden ALs                                                                                                                                                                                                                                                                                                 |
| `SetOverriddenAdditionalLances`              | `teamType` - `allies` or `enemy`<br /><br />`count` - number of AL lances to set                                                                      | Used to override the number of AL lances while allowing Mission Control to generate the lances with the usual AL rules                                                                                                                                                                                                                                                  |
| `SetOverriddenAdditionalLances`              | `teamType` - `allies` or `enemy`<br /><br />`lanceOverrides` - list of MC `MLanceOverride`s<br /><br />`objectiveNames` - list of enemy objective names | Used to provide a list of MC `MLanceOverride`s to use for Additional Lances.<br /><br />If objective names are provided they will override the default AL enemy objective names, if `teamType` is `enemy`. They are used in order and fewer can be provided if the modder only wants to override a single objective name, for example.                                  |
| `SetOverriddenAdditionalLances`              | `teamType` - `allies` or `enemy`<br /><br />`lanceOverrides` - list of `LanceOverride`s<br /><br />`objectiveNames` - list of enemy objective names     | Used to provide a list of `LanceOverride`s to use for Additional Lances. Converted to `MLanceOverride`s internally.<br /><br />If objective names are provided they will override the default AL enemy objective names, if `teamType` is `enemy`. They are used in order and fewer can be provided if the modder only wants to override a single objective name, for example. |
| `GetOverriddenAdditionalLances`              | `teamType` - `allies` or `enemy`                                                                                                                      | Used to get the list of `MLanceOverride`s, whether set using the `MLanceOverride` or `LanceOverride` API method                                                                                                                                                                                                                                                         |
| `SetOverriddenAdditionalLancesObjectiveNames` | `teamType` - `allies` or `enemy`<br /><br />`objectiveNames` - list of objective names                                                               | Overrides the objective names used for the team's Additional Lances independently of the lance list                                                                                                                                                                                                                                                                     |
| `GetOverriddenAdditionalLancesObjectiveNames` | `teamType` - `allies` or `enemy`                                                                                                                     | Returns the overridden Additional Lance objective names for the team                                                                                                                                                                                                                                                                                                    |

See the [GitHub feature page](https://github.com/CWolfs/MissionControl/issues/513#issuecomment-1257807830) for more in-depth discussion.
