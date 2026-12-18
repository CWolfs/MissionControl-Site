---
title: "Shipping Your Contract Types"
description: "Package custom contract type builds, encounter layers and props in your own BattleTech mod."
sidebar:
  order: 10
---

Since Mission Control v1.6.0, players no longer need to copy anything into the `MissionControl` folder. Your contract type builds, encounter layers, overrides, portraits and custom props live inside **your own mod folder**, and Mission Control automatically discovers your [`mcData` folder](/mission-control/features/custom-data/) at startup.

## Mod folder layout

A typical mod shipping custom contract types looks like this:

```text
MyMod/
├── mod.json
├── mcData/
│   ├── contractTypeBuilds/
│   │   ├── reserved-ids.json
│   │   └── MyMod_AmbushRaid/
│   │       ├── common.jsonc
│   │       └── MyMod_AmbushRaid_Desert.jsonc
│   ├── props/                         # Optional: custom props from MC Prop Studio or AssetBundles
│   │   ├── models/
│   │   ├── buildings/
│   │   ├── structures/
│   │   ├── destructibles/
│   │   ├── dropships/
│   │   └── decals/
│   └── config/                        # Optional: per-contract MC setting overrides
│       ├── Contracts/
│       └── Flashpoints/
├── overrides/
│   ├── enums/
│   │   └── ContractType.json          # Custom contract type enum entries
│   ├── encounterLayers/
│   │   └── mymod_ambushraid/
│   │       └── encounterLayer_*.json
│   ├── contracts/                     # Your ContractOverride JSON files
│   └── cast/                          # Optional: custom combat dialogue CastDefs
└── sprites/
    └── Portraits/                     # Optional: custom combat dialogue portraits
```

## Required `mod.json` entries

Declare Mission Control in `DependsOn`, register your contract type enum via `DataAddendumEntries`, and include your encounter layers and overrides in `Manifest`:

```json
{
  "Name": "MyMod",
  "Enabled": true,
  "Version": "1.0.0",
  "Description": "Custom contract types built with Designer.",
  "Author": "YourName",

  "DependsOn": ["Mission Control"],

  "DataAddendumEntries": [
    {
      "name": "BattleTech.ContractTypeEnumeration",
      "path": "overrides/enums/ContractType.json"
    }
  ],

  "Manifest": [
    { "Type": "EncounterLayer", "Path": "overrides/encounterLayers" },
    { "Type": "ContractOverride", "Path": "overrides/contracts" },
    { "Type": "CastDef", "Path": "overrides/cast" }
  ]
}
```

:::note[Why you do not need `CustomResourceTypes`]
Mission Control already declares `"CustomResourceTypes": ["EncounterLayer"]`. Because your mod lists `"Mission Control"` in `DependsOn`, ModTek loads Mission Control first and indexes your `EncounterLayer` manifest entries automatically.
:::

## Reserved contract type IDs

When you create contract types in Designer, it writes `mcData/contractTypeBuilds/reserved-ids.json`. **Always ship this file with your mod.**

At startup, Mission Control reads every mod's `reserved-ids.json` and warns the player if two different mods accidentally reuse the same numeric contract type ID, making conflicts easy to spot and resolve.

## Custom portraits and props

- **Custom combat dialogue portraits:** put 512×512 PNG/DDS files in your mod (for example `sprites/Portraits/guiTxrPort_MyMod_Speaker_utr.png`) and reference that relative path from your `CastDef`. Mission Control resolves paths against any mod that has an `mcData` folder, with no extra C# code needed.
- **Custom 3D props:** anything saved by [MC Prop Studio](/designer/prop-studio/overview/) into `mcData/props/` (including `models/`, `buildings/`, `structures/`, `destructibles/` and any `local:textures/...` images) is loaded by Mission Control automatically. You can run Prop Studio's **Validate mod** check before packaging to catch missing textures or invalid `BuildingDefID`s.

## What not to ship

Keep your release zip clean by leaving out:

- **Designer itself** — players only need Mission Control, never Designer.
- **Autosave backups** or temporary test contract types / showcase builds.
- **`user.settings.json`** or machine-specific local paths.
- Debug flags turned on in any config file you ship.

## Clean-install test checklist

Before uploading your release:

1. Test on a clean **BATTLETECH 1.9.1** install with only **ModTek** (v3.0+, v4.x recommended), **Mission Control v1.6.0+** and your packaged zip (no Designer installed).
2. Confirm no reserved-ID clash popup appears on the main menu and no errors appear in `Mods/.modtek/battletech_log.txt` or `Mods/MissionControl/output.log`.
3. Play each custom contract type through to completion to verify objectives, spawns, triggers, dialogue and rewards work end to end.
4. State clearly on your mod page that players need **ModTek v3.0+ (v4.x recommended)** and **Mission Control v1.6.0 or later**.
