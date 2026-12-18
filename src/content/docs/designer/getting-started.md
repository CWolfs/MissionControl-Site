---
title: "Getting Started"
description: "Install Designer, point it at your mod folder and open the editor in game."
sidebar:
  order: 1
---

Designer is an in-game editor that runs inside BattleTech. It lets you create contract types visually on real maps and writes the JSONC build files, encounter layers and contract override templates that Mission Control loads at runtime.

:::note[Use a clean modder setup]
Designer patches BattleTech's main menu and switches into its own editing scene. Keep it in a clean BattleTech install (or disable it in your mod list when you switch back to normal gameplay or large overhaul modpacks).
:::

## Requirements

- HBS **BATTLETECH 1.9.1**
- **[ModTek](https://github.com/BattletechModders/ModTek/releases)** v3.0 or later (v4.x recommended)
- **[Mission Control](/download/#player)** v1.6.0 or later

## Install Designer

1. Install ModTek and Mission Control and check that BattleTech launches cleanly.
2. Download **[Designer](/download/#creator)** and unzip it into `BATTLETECH/Mods/` so you have `BATTLETECH/Mods/Designer/`.
3. Optional: if you plan to import custom `.glb`/`.obj` 3D models as buildings, structures or destructibles, download **[MC Prop Studio](/download/#prop-studio)** as well (it is a standalone Windows app and does not go inside `Mods/`).

## Point Designer at your mod

Designer never saves into its own folder — it writes directly into whichever mod folder you point it at.

Copy `user.settings.json.example` to `user.settings.json` inside `BATTLETECH/Mods/Designer/` and set `DataDirectory` to the absolute path of your mod's folder:

```jsonc
{
  // Point to your mod's root folder (use forward slashes)
  "DataDirectory": "D:/Modding/BattleTech/MyMod"
}
```

Designer never ships a `user.settings.json`, so future Designer updates will not overwrite your paths or preferences. You only need to include keys you want to override — nested objects are merged with `settings.json`.

Inside `DataDirectory`, Designer reads and writes these folders:

| Setting | Default path inside `DataDirectory` | Purpose |
| --- | --- | --- |
| `ContractTypeBuilds` | `mcData/contractTypeBuilds` | Contract type builds (`common.jsonc`, per-map overrides and `reserved-ids.json`) that Mission Control loads automatically |
| `EncounterLayerPath` | `overrides/encounterLayers` | Encounter layer definitions indexed by ModTek |
| `ContractTypeEnumPath` | `overrides/enums/ContractType.json` | Custom contract type enum entries added via `DataAddendumEntries` |
| `ContractOverrideExport.ExportDirectory` | `overrides/contracts/campaign` | Exported contract override templates ready to edit and play |
| Custom props *(read-only in Designer)* | `mcData/props` | Custom buildings, structures and destructibles authored in [MC Prop Studio](/designer/prop-studio/overview/) |

## Open Designer in game

1. Launch BattleTech as normal.
2. On the main menu navigation bar, click **Designer** (added next to **Skirmish**).
3. Designer loads its own scene and opens in **Data Designer** mode, showing:
   - Your mod's **Contract Types** list (from `ContractType.json`)
   - The **Encounter Layers** attached to the selected contract type, with map previews
   - **Settings**, where you can inspect or change your active `DataDirectory` and editor preferences without restarting

From Data Designer, select a contract type and an encounter layer, then open the **Encounter Designer** to load the 3D map and start placing nodes.

## Essential controls

Once a map is open in Encounter Designer:

| Input | Action |
| --- | --- |
| Hold `Right-click` + Mouse | Free-look camera |
| Hold `Right-click` + `W` `A` `S` `D` | Fly the free camera |
| `Q` / `E` | Move the camera up / down |
| Hold `Right-click` + `Shift` + `W`/`A`/`S`/`D` | Fly faster |
| Hold `Right-click` + `Space` + `W`/`A`/`S`/`D` | Pan flat along X and Z without changing height |
| `Middle-click` + Drag / Scroll Wheel | Pan on screen plane / zoom in and out |
| `F` | Frame the currently selected object |
| `O` | Toggle bird's-eye top-down view |
| `R` / `T` / `V` | Move gizmo / Rotate gizmo / Vertex snapping |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` / `Ctrl+D` | Copy, cut, paste or duplicate selected items |
| `Esc` | Deselect / cancel prop placement |

See the full [Interface Tour](/designer/interface/) for all panels, context menus, autosave settings and shortcuts.

## Next steps

- Follow [Your First Contract Type](/designer/first-contract-type/) to build and test a playable contract end to end.
- Read [Props & Buildings](/designer/guides/props-and-buildings/) or the [MC Prop Studio Overview](/designer/prop-studio/overview/) when you want to dress maps with vanilla or custom 3D props.
- Check [Shipping Your Contract Types](/designer/shipping/) when you are ready to package your mod for players.
