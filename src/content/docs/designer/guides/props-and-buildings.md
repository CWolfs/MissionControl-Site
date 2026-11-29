---
title: "Props & Buildings"
description: "How custom and vanilla Props, Buildings, Structures and Destructibles work in Mission Control and Designer."
sidebar:
  order: 5
---

Mission Control and Designer include a prop system that lets you place vanilla BattleTech buildings, custom 3D models (`.glb`, `.gltf`, `.obj`) and Unity AssetBundle prefabs directly onto any contract map - complete with collision, destruction, ruin shells, lights, decals and attached flimsies.

To author or convert custom 3D models for your mod, use the standalone **[MC Prop Studio](/designer/prop-studio/overview/)** desktop app. This guide covers how props are organised, how they load at runtime, and how to place and iterate on them inside Designer.

## Prop Types

Mission Control divides props into four categories under `mcData/props/`:

| Prop type | Folder | Behaviour in combat |
| --- | --- | --- |
| **Buildings** | `mcData/props/buildings/` | Targetable, destructible buildings linked to a BattleTech `BuildingDef` (Structure HP and LoS opacity). Support fracture chunks, ruin shells, glass meshes, lights, surface decals and attached flimsies. |
| **Structures** | `mcData/props/structures/` | Static, indestructible scenery, landmarks, walls, gantries and vehicles. Support custom materials, LODs, colliders and lights. |
| **Destructibles** | `mcData/props/destructibles/` | Lightweight flimsy props (barrels, crates, fences, antennae, log piles) that shatter or scatter on mech contact or weapons fire. Can be placed standalone or attached onto Buildings. |
| **Dropships** | `mcData/props/dropships/` | Specialised dropship props used for scripted landings, extracts and set pieces. |

## Three Asset Sources

Every prop model (`mcData/props/models/<Category>/<Key>/model.json`) comes from one of three asset sources - all handled identically once placed in a contract:

1. **Custom 3D Model Files (`.glb`, `.gltf`, `.obj`) - Recommended for new props**
   Prepared with **[MC Prop Studio](/designer/prop-studio/overview/)** without needing Unity. Mission Control loads the geometry, embedded PBR or vanilla BattleTech materials, loose custom textures (`local:textures/...`), `LOD1` / `LOD2` / `COL` / `Glass` / `Shell` meshes, `BTLight` sources and procedural fracture pieces directly at runtime via `BTAssetReader`.
2. **Vanilla `GameData` Props**
   Reads original HBS BattleTech meshes, prefabs, materials and destruction setups straight out of `BattleTech_Data` via `BTAssetReader` - no bundle extraction or redistribution required.
3. **Unity AssetBundles (`*-bundle`)**
   Optional legacy/advanced path built with `Designer-Prop-Bundler` (Unity 2018.4.36f1) - only needed if a prop requires custom Unity shaders, animations or bespoke particle VFX that cannot be represented in `.glb` + `model.json`.

## Placing Props in Designer

1. Open your contract type in Designer and switch to the **Props** panel.
2. Filter the prop list by **Category**, **Search** or **Source** (`All`, `GameData`, `File`, `Bundle`) to find vanilla or mod props quickly.
3. Select a prop and place it onto the map, then use Designer's in-game gizmo and Inspector fields to adjust **Position**, **Rotation**, **Scale** and prop-specific properties (such as Building tags or objective targets).
4. Save your contract type build - Mission Control spawns every placed prop automatically when the contract loads.

:::tip[Fast iteration with MC Prop Studio]
You do not need to restart BattleTech while tuning a custom prop. Keep Designer open on one screen and **[MC Prop Studio](/designer/prop-studio/overview/)** open on the other: adjust height, materials, LODs, lights or decals in Prop Studio, press **`Ctrl+S` (Save to mod)**, and click **Reload Props** in Designer's Props panel. Designer refreshes meshes, materials and thumbnails in place.
:::

## Authoring Custom Props with MC Prop Studio

If you are importing your own 3D models or customising existing props, work through the dedicated **MC Prop Studio** section:

- **[Overview & Quickstart](/designer/prop-studio/overview/)** - download, point at `BattleTech_Data` and your mod, workspace tour and five-minute workflow.
- **[Identity, Fit, Parts, Glass & LODs](/designer/prop-studio/identity-and-fit/)** - `BuildingDef` setup, real BattleTech combat scale presets, colliders, multi-part kitbash splitting, interactive 3D Glass picking, QEM Auto-LODs and the side-by-side LOD / Wireframe viewer.
- **[Materials, Shaders & Textures](/designer/prop-studio/materials-and-textures/)** - `BattleTech Standard` materials, vanilla material browser with Customise Copy, loose `local:textures/...` custom images and special Glass / Destruction materials.
- **[Destruction, Lights & Building Details](/designer/prop-studio/destruction-lights-details/)** - procedural fracturing, Auto-Stump ruin shells, live Exploded and Test Destroy physics previews, `BTLight` placement, surface-snapped Decals and Attached Flimsies.
- **[Saving, Validation, File Layout & CLI](/designer/prop-studio/saving-validation-and-cli/)** - `mcData/props/` directory structure, automatic WebP-to-PNG and texture-cap optimisation, mod validation and headless CLI batch commands.
