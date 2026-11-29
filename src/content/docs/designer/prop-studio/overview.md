---
title: "Overview & Quickstart"
description: "Prepare custom 3D models into ready-to-use BattleTech Buildings, Structures and Destructibles with MC Prop Studio."
sidebar:
  order: 1
---

**MC Prop Studio** is a standalone Windows desktop application for turning custom 3D models (`.glb`, `.gltf`, `.obj` or `.zip` archives) - as well as existing vanilla `GameData` and Unity AssetBundle props - into ready-to-use BattleTech props for Mission Control and Designer.

You do not need Unity 2018.4, DinoFracture or hand-written JSON files. Prop Studio shares the exact same `BTAssetReader.Core` geometry, normalisation and fracturing engine used by Mission Control and Designer at runtime, so what you preview in the viewport matches what loads in BattleTech.

![MC Prop Studio workspace showing a custom Building prop alongside an Orion scale reference and the Identity inspector](/img/prop-studio/overview-workspace.png)

## What You Can Build

Prop Studio authors all three placeable prop types supported by Mission Control and Designer:

- **Buildings** (`mcData/props/buildings/`) - destructible structures linked to a BattleTech `BuildingDef` (Structure HP, LoS opacity), supporting fracture chunks, ruin shells, glass meshes, lights, surface decals and attached flimsies.
- **Structures** (`mcData/props/structures/`) - indestructible static architecture, vehicles, landmarks and set-dressing props with full material, LOD, collider and light support.
- **Destructibles** (`mcData/props/destructibles/`) - lightweight flimsy props (barrels, crates, fences, log piles, rooftop units) that shatter or scatter on mech contact, and can also be attached directly onto Buildings.

## Download & First-Time Setup

1. Download the latest Windows x64 zip from the [Designer-Prop-Studio releases page](https://github.com/CWolfs/Designer-Prop-Studio/releases) and extract it anywhere on your machine.
2. Run `Designer-Prop-Studio.exe`.
3. Click the **Settings** gear icon in the top-right of the app bar and set two paths:
   - **BattleTech_Data folder** - your BattleTech install's `BattleTech_Data` directory (for example, `D:/Program Files (x86)/Steam/steamapps/common/BATTLETECH/BattleTech_Data`). Prop Studio indexes vanilla meshes, shaders, materials, textures, `BuildingDef`s and real BattleTech mechs directly from it in the background.
   - **Target mod props folder** - your mod's `mcData/props` directory (for example, `.../BATTLETECH/Mods/MyMod/mcData/props`). If the folder does not exist yet, Prop Studio creates it automatically when you save your first prop.

:::tip
You can switch between different mods at any time using the **mod selector dropdown** in the top-left of the app bar. Prop Studio rescans the target mod folder automatically whenever the window regains focus.
:::

## Workspace Tour

The studio is laid out around a central 3D viewport and a six-step inspector workflow:

| Area | What it does |
| --- | --- |
| **App Bar** (top) | Switch target mod, see the open prop path and unsaved indicator, **Undo / Redo** (`Ctrl+Z` / `Ctrl+Y`), **Validate mod**, **Close prop** (`Ctrl+W`), **Save as…**, **Save to mod** (`Ctrl+S`) and **Settings**. |
| **Prop Library** (left) | Browse every Building, Structure and Destructible in your mod grouped by category. Search with `Ctrl+F`, filter to props with validation issues, right-click to **Duplicate** or **Delete** (moves files safely to the Recycle Bin), or drag and drop a model file onto the window to import it. |
| **3D Viewport** (centre) | Real-time preview with BattleTech 24 m hex rings, selectable vanilla biome ground textures, real BattleTech mech and building scale references (Hologram or Real), lighting presets (`Daylight`, `Studio`, `Desert`, `Martian`, `Night`), Unity-style **Move / Rotate / Scale** gizmos (`W` / `E` / `R`), **LOD view bar**, and a live bottom-left size, triangle and VRAM budget readout. |
| **6-Step Inspector** (right) | Guided tabs in authoring order: **Identity → Fit → Materials → Destruction → Lights → Details**, with `Back` / `Next` buttons at the bottom. |

### Viewport Controls & Shortcuts

| Action | Input |
| --- | --- |
| Orbit camera | Left-click drag |
| Pan camera | Middle-click drag |
| Zoom | Mouse wheel |
| Free-fly camera | Hold Right-click + `WASD`, `Q`, `E` (`Shift` to fly faster) |
| Camera presets | `Persp`, `Front`, `Side`, `Top`, `Game` (approximates BattleTech's tactical camera), or `F` to frame the prop |
| Transform gizmo | `W` Move, `E` Rotate, `R` Scale (`Ctrl` snaps coarsely, `Shift` snaps finely, `Esc` cancels a drag or hides the gizmo) |
| Undo / Redo | `Ctrl+Z` / `Ctrl+Y` (or `Ctrl+Shift+Z`) |
| Save / Save As | `Ctrl+S` / `Ctrl+Shift+S` |
| Search library | `Ctrl+F` |

## Five-Minute Quickstart

1. **Import a model**: Click **+ Import model** (or drag and drop a `.glb`, `.gltf`, `.obj` or Sketchfab `.zip` archive straight into the viewport). If the model was exported in centimetres or millimetres, Prop Studio detects the extreme scale and offers sensible sizing automatically.
2. **Identity**: Give the prop a unique **Key**, a **Friendly Name**, choose **Building**, **Structure** or **Destructible**, and pick a **Category** (plus a `BuildingDef` if it is a Building).
3. **Fit**: Rotate the model upright (`±90°` nudges or `E`), set its real BattleTech height (for example, `Small bldg 10 m` or `Medium 19 m`), keep the pivot on **Ground**, pick a **Collider** (`Box`, `Convex` or `Mesh`), and optionally click **Auto-generate LODs**.
4. **Materials**: Inspect the embedded textures or swap slots to vanilla BattleTech materials, custom shaders or loose custom textures.
5. **Destruction, Lights & Details**: For Buildings and Destructibles, preview fracture chunks and ruin shells; add `BTLight` sources and inspect them in **Night** lighting; attach decals or flimsies on Buildings.
6. **Save to mod (`Ctrl+S`)**: Prop Studio writes the two-file `mcData/props/` structure (`models/` + `buildings|structures|destructibles/`), converts any WebP textures to PNG, caps oversized textures if enabled, and renders a 256×256 preview thumbnail for Designer.
7. **Use it in Designer**: If BattleTech is already open in Designer, click **Reload Props** in Designer's Props panel - your new prop appears immediately without restarting the game.

See [Props & Buildings in Designer](/designer/guides/props-and-buildings/) for placing your saved props inside contracts.
