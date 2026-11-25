---
title: "Getting Started"
description: "Install Designer and point it at your own mod."
sidebar:
  order: 1
---

:::caution[Being written]
This page is part of the new Designer documentation and is still being written.
:::

Designer is an editor that runs inside BattleTech. It writes contract type builds that Mission Control loads at runtime.

## Install

1. Install [ModTek](https://github.com/BattletechModders/ModTek/releases) and [Mission Control](/download/#player).
2. Download the [creator download](/download/#creator) and unzip Designer into `BATTLETECH/Mods/`.

## Point Designer at your mod

Designer saves everything into a mod folder of your choosing. Copy `user.settings.json.example` to `user.settings.json` in the Designer folder and set `DataDirectory`:

```jsonc
{
  // Point to your mod's data directory
  "DataDirectory": "E:/Modding/BattleTech/YourModName"
}
```

`user.settings.json` is never shipped with Designer, so updates won't overwrite it. Only include the settings you want to change - nested objects are merged with `settings.json`.

Designer writes into these folders inside `DataDirectory`:

| Setting | Default | What goes there |
| --- | --- | --- |
| `ContractTypeBuilds` | `mcData/contractTypeBuilds` | Contract type builds that Mission Control loads |
| `EncounterLayerPath` | `overrides/encounterLayers` | Encounter layers |
| `ContractTypeEnumPath` | `overrides/enums/ContractType.json` | New contract type enum entries |

## Open Designer

TODO: how to open Designer in game, and what you see first.
