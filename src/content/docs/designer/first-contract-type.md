---
title: "Your First Contract Type"
description: "Walk through creating a contract type in Designer, exporting an override and playing it in BattleTech."
sidebar:
  order: 3
---

This walkthrough takes you from an empty mod folder to playing your own custom contract type in BattleTech. Make sure you have already installed Designer and set `DataDirectory` in `user.settings.json` (see [Getting Started](/designer/getting-started/)).

## 1. Create the contract type and encounter layer

1. Launch BattleTech and click **Designer** on the main menu to open **Data Designer**.
2. Create a new **Contract Type** and give it a clear, unique name without spaces (for example `MyMod_AmbushRaid`).
   - Designer reserves a unique numeric ID for it in `mcData/contractTypeBuilds/reserved-ids.json` and writes the enum entry into `overrides/enums/ContractType.json`.
   - Save the contract type when prompted.
3. Add a new **Encounter Layer** to your contract type, give it a clear UI name (for example `MyMod_AmbushRaid_Desert`) and pick a vanilla map from the map list.
4. Save the encounter layer and click to open it in **Encounter Designer**.

Designer loads the real BattleTech map so you can place everything directly on the terrain.

## 2. Lay out the core chunks

Contract types are organised into **Chunks** — logical groups of spawners, regions, objectives, dialogues and props that can be activated, deactivated or completed together.

In the Structure panel on the left, create these four core chunks:

1. **Encounter Boundary (`EncounterBoundary` chunk):**
   - Place and size the boundary region so it encloses the whole playable area with generous margin around your lances and objectives.
2. **Player Lance (`PlayerLance` chunk):**
   - Select the `SimpleLance` spawner inside it and move the spawn points onto flat, reachable ground.
   - Tip: if you want your contract to play nicely with Bigger Drops or modpacks that drop extra player lances, make sure there is clear ground around the spawn area (or place up to 12 spawn points for story contracts).
3. **Enemy Lance (`DestroyWholeLance` or `Lance` chunk):**
   - Place an enemy `SimpleLance` spawner (Team: `Target`) well clear of the player's drop zone so units do not start nose-to-nose.
4. **Objective:**
   - Add a **Contract Objective** under Global Data (this is what appears as the primary objective in the briefing and contract resolution).
   - Link a `DestroyLance` objective node to your enemy `SimpleLance` spawner GUID and to your Contract Objective GUID, and tick **Is Primary Objective** and **Display To Player**.

:::tip[Keep GUIDs intact]
Mission Control links objectives, triggers, spawners and contract overrides together by GUID. Designer keeps references updated when you edit GUIDs through the inspector, and warns you before deleting something that another node points to.
:::

## 3. Add a trigger and a result

Triggers let your contract react to combat events (contract start, units entering a region, lances being destroyed, objectives completing, round end, and more).

As a simple first trigger:

1. Add a **Trigger** (for example `Trigger_OnStart`) and set `TriggerOn` to `OnContractStart` (or `OnObjectiveUpdated` linked to your primary objective).
2. Add a **Result** to the trigger — for example:
   - A **`Dialogue`** result pointing at a `SimpleDialogue` node so your officers or employer chime in at the start of the mission.
   - Or a **`SetStatus`** result activating a hidden reinforcement chunk (`StartingStatus: Inactive`) once the first enemy lance is destroyed (`OnLanceDestroyed`).

Browse the [Reference](/reference/triggers/) section for every available trigger message, conditional and result.

## 4. Save and export a contract override template

1. **Save** the encounter in Designer. Designer writes two files under `mcData/contractTypeBuilds/<YourContractType>/`:
   - `common.jsonc` — the shared encounter structure, chunks, logic, triggers and results.
   - `<EncounterLayerName>.jsonc` — the map-specific positional overrides (spawner coordinates, regions, boundaries, routes and dialogue hints).
2. Use **Export Contract Override** in Designer to generate a starter contract JSON file in `overrides/contracts/campaign/` (configurable under `ContractOverrideExport` in `settings.json`).
   - This pre-fills the `encounterLayerGUID`, contract type name, player and enemy lance slots, objective GUIDs and optional example dialogue entries so you do not have to copy GUIDs by hand.
3. Open the exported contract override JSON in a text editor and fill in your contract title, briefing text, lance unit/tag definitions and any dialogue lines.

## 5. Test your contract in game

1. **Disable Designer** (set `"Enabled": false` in `Mods/Designer/mod.json` or temporarily move it out of `Mods/`) so you can launch a normal BattleTech session.
2. Make sure your mod folder is inside `BATTLETECH/Mods/` (or deployed there) with a valid `mod.json` — see [Shipping Your Contract Types](/designer/shipping/) for the minimal `mod.json`.
3. Turn on Mission Control's **`DeveloperMode`** while testing by creating `BATTLETECH/Mods/MissionControl/settings.user.json`:

```json
{
  "CustomContractTypes": {
    "DeveloperMode": true
  }
}
```

With `DeveloperMode` enabled, Mission Control pops up clear in-game warnings if a custom contract type build has a missing GUID or logic error instead of silently logging it.

4. Launch BattleTech, load a career or skirmish test save and play your contract. Check `BATTLETECH/Mods/.modtek/battletech_log.txt` and `BATTLETECH/Mods/MissionControl/output.log` if anything behaves unexpectedly.
5. When you want to tweak positions, triggers or props, re-enable Designer, make your edits, save, and test again.

## Next steps

- Learn how to package and share your mod in [Shipping Your Contract Types](/designer/shipping/).
- Dress your map with vanilla or custom 3D props using [Props & Buildings](/designer/guides/props-and-buildings/) and [MC Prop Studio](/designer/prop-studio/overview/).
- Explore all nodes, triggers, results and conditionals in the [Reference](/reference/contract-type-builds/overview/).
