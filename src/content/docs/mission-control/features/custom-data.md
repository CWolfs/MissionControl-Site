---
title: "Custom Data (mcData)"
description: "Ship custom contract type builds, props, per-contract overrides and portraits inside your own mod's mcData folder."
audit: checked
---

Since Mission Control v1.6.0, other mods no longer need players or modpacks to copy files into `Mods/MissionControl/`. Instead, place a **`mcData/`** folder inside your own mod directory and Mission Control discovers and loads it automatically at startup.

## Supported `mcData/` Folder Layout

```text
Mods/MyMod/
├── mod.json
├── mcData/
│   ├── contractTypeBuilds/
│   │   ├── reserved-ids.json              # Checked on startup for ContractType ID clashes
│   │   └── MyMod_CustomContract/
│   │       ├── common.jsonc               # Shared encounter build
│   │       └── MyMod_CustomContract_Map.jsonc
│   ├── props/
│   │   ├── models/                        # model.json + .glb/.obj or *-bundle + textures/
│   │   ├── buildings/
│   │   ├── structures/
│   │   ├── destructibles/
│   │   ├── dropships/
│   │   └── decals/
│   └── config/
│       ├── Contracts/                     # Per-contract MC setting overrides (*.json)
│       └── Flashpoints/                   # Per-flashpoint MC setting overrides (*.json)
└── sprites/
    └── Portraits/                         # Optional custom combat dialogue portraits (PNG/JPG/DDS)
```

### What Mission Control Loads from `mcData/`

- **`mcData/contractTypeBuilds/`** - Custom contract type builds (`common.jsonc` + per-map `.jsonc` overrides). Mission Control also reads `mcData/contractTypeBuilds/reserved-ids.json` from every mod and shows a startup warning if two mods claim the same numeric `ContractType` ID.
- **`mcData/props/`** - Custom props authored with [MC Prop Studio](/designer/prop-studio/overview/) or [Unity AssetBundles](/designer/guides/props-and-buildings/#creating-custom-props-with-unity-assetbundles) (`models/`, `buildings/`, `structures/`, `destructibles/`, `dropships/` and `decals/`). Model and prop keys must be unique across loaded mods.
- **`mcData/config/Contracts/` and `mcData/config/Flashpoints/`** - [Per-Contract Overrides](/mission-control/features/per-contract-overrides/) (`<ContractOverrideID>.json`) for tuning Mission Control features (Random Spawns, Additional Lances, Extended Lances, Extended Boundaries, Dynamic Withdraw, etc.) on individual contracts.
- **Mod-relative portraits** - Any mod containing an `mcData/` folder is automatically added to Mission Control's portrait lookup (`ResolveModFilePath`), so custom combat dialogue `CastDef`s can reference mod-relative PNG, JPG or DXT1/DXT5 DDS portrait paths (for example `sprites/Portraits/guiTxrPort_MyMod_Speaker_utr.png`) without extra C# code. Mission Control checks `Mods/MissionControl/` first, then discovered `mcData` mod folders.

## `settings.json` Configuration

Discovery is enabled by default and controlled under `CustomData` in `settings.json` (or `settings.modpack.json` / `settings.user.json`):

```json
"CustomData": {
  "Search": true,
  "SearchType": "ShallowFromModsFolder"
}
```

| Path         | Default                   | Options                                            | Details                                                                                                                                      |
| ------------ | ------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Search`     | `true`                    | `true` or `false`                                  | Enables scanning other mod folders under `Mods/` for `mcData/` directories.                                                                  |
| `SearchType` | `"ShallowFromModsFolder"` | `"ShallowFromModsFolder"` or `"DeepFromModsFolder"` | `ShallowFromModsFolder` checks direct top-level mod folders (`Mods/<Mod>/mcData`). Switch to `DeepFromModsFolder` if a modpack nests mods inside subfolders (`Mods/<Group>/<Mod>/mcData`). |

## Packaging Your Mod

For the full `mod.json` template (`DependsOn`, `DataAddendumEntries` and `Manifest`) and release checklist when shipping custom contract types, see [Shipping Your Contract Types](/designer/shipping/).
