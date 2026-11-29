---
title: "Identity, Fit, Parts, Glass & LODs"
description: "Configure prop identity, BattleTech BuildingDefs, scale, pivots, colliders, multi-part splitting, interactive Glass picking and automatic QEM LODs."
sidebar:
  order: 2
---

The first two inspector tabs - **Identity** and **Fit** - define what your prop is in BattleTech, how large and heavy it is, how its collision and parts behave, and which optimisation meshes (LOD1, LOD2, Glass, Collider and Ruin Shell) are packed into its `.glb`.

## Identity Step

The **Identity** tab configures the prop's metadata and game-side type:

- **Key** - unique internal identifier used in `model.json`, prop JSON filenames and contract type builds (sanitised automatically to safe identifier characters).
- **Name** - human-readable display name shown in Designer's prop browser and in-game targeting UI.
- **Type** - switches between **Building**, **Structure** and **Destructible**. Changing type updates which later tabs apply (for example, **Mass** appears for Destructibles; **BuildingDef** and the **Details** tab appear for Buildings).
- **Category** - organises your prop into a subfolder under `mcData/props/` and inside Designer's category tree (for example, `Military`, `Industrial`, `Urban`, `Custom`).

### Building Definitions (`BuildingDef`)

Every **Building** prop references a BattleTech `BuildingDef` ID that controls its Structure HP, destructibility and Line-of-Sight opacity.

- Prop Studio reads every `BuildingDef` directly from `BattleTech_Data` and your active mod, displaying its live **Structure HP**, **Opacity (LoS)** and description right inside the Identity tab.
- Click **Browse** to open the searchable `BuildingDef` catalogue and pick a vanilla or mod definition.
- Click **New…** (or **Edit** on a mod-owned def) to author a custom `BuildingDef` JSON straight into your mod's `overrides/buildings/` folder without leaving Prop Studio.

## Fit Step

The **Fit** tab controls orientation, BattleTech combat scale, pivot alignment, collision geometry, multi-part filtering and companion mesh slots.

![Fit tab showing rotation, BattleTech height presets, pivot alignment, collider selector and LOD/mesh slots on a multi-part model](/img/prop-studio/fit-and-lods.png)

### Orientation, Height & Pivot

- **Rotation & Position** - use the `X / Y / Z` fields, quick `−90°` / `+90°` nudges, or drag the 3D transform gizmo (`W` Move, `E` Rotate, `R` Scale) directly in the viewport. Hold `Ctrl` for coarse snapping or `Shift` for fine snapping, or pick a fixed increment from the viewport **Snap** dropdown.
- **Size (`Keep model size` vs `Fit to height`)** - BattleTech mechs run at 1.25× raw prefab scale in combat (`TEST_MechScaleMultiplier`), so Prop Studio provides one-click height presets calibrated to real combat scale:
  - `Small bldg 10 m`
  - `Locust 12 m`
  - `Medium 19 m`
  - `Atlas 24 m`
  You can compare your prop against any BattleTech mech across all four weight classes (plus vanilla small, medium and large buildings) using the **Scale** dropdown in the top-right of the viewport, in either **Hologram** or **Real** material mode (configurable in Settings).
- **Pivot (`Ground`, `Centre`, `From model`)** - `Ground` places the pivot flush at the bottom centre (`Y = 0`) so props sit cleanly on terrain in Designer. Use `Floor flush`, `Centre` or `Sink 0.5 m` snap helpers (sinking slightly into terrain prevents floating corners on sloped BattleTech maps).

### Colliders

BattleTech supports three collider modes on custom file props:

| Mode | Behaviour in BattleTech | When to use |
| --- | --- | --- |
| **Mesh** | Uses the full `LOD0` geometry as a `MeshCollider` | Low-to-medium poly concave buildings (courtyards, arches, overhangs) |
| **Box** | Automatically generates a lightweight bounding-box collider | Most high-poly props, vehicles and rectangular buildings |
| **Convex** | Uses a convex hull around `LOD0` (`MeshCollider.convex = true`) | Organic shapes or destructibles that need fast physics collision |

If you select **Mesh** on a high-poly model, Prop Studio displays a warning card with one-click **Switch to Box** and **Switch to Convex** buttons, and you can inspect the exact collider bounds in 3D via **Overlays → Collider**.

If you import a dedicated low-poly collision mesh into the **Collider mesh** slot below, Mission Control uses that custom `_COL` mesh directly instead of generating one from `Mesh / Box / Convex`. When no custom mesh is imported, the slot reads `auto (Box)`, `auto (Convex)` or `auto (LOD0 mesh)` so it is always clear which collider is active.

## Model Parts & Kitbash Pack Splitter

Many `.glb`, `.gltf` and `.obj` downloads contain multiple named sub-objects (such as Sketchfab kitbash packs or multi-part vehicles). When a model has more than one part, the **Model parts** panel appears at the top of the **Fit** tab:

- **Hover** any part in the list to highlight its bounding box in the 3D viewport.
- **Toggle checkboxes** to hide unwanted parts (such as ground planes, backdrops or extra props bundled in a pack), or click **Solo** to keep only one part and re-centre it on the pivot.
- **Pick parts in 3D**: toggle interactive picking to click parts directly in the viewport to hide them (`Shift+click` to solo, `Esc` to finish).
- **Strip hidden parts on save**: when parts are hidden, tick this option to export a clean, trimmed `.glb` containing only the kept geometry (reducing file size and draw calls).
- **Split into props…**: batch-export an entire multi-object kitbash pack into separate mod props (each with its own `model.json`, trimmed `.glb`, prop JSON and preview thumbnail) in one dialog.

## Interactive Glass Mesh Picking

BattleTech Buildings support a separate **Glass** mesh renderer (`PropMesh_glass`) that uses BattleTech's transparent glass material independently from opaque `LOD0` surfaces and does not get mixed into opaque rubble chunks during destruction.

Instead of splitting windows out in Blender, you can assign glass directly inside Prop Studio:

- **3D Pick (`Pick` button on the `Glass` slot)**: click **Pick** to enter glass-pick mode (hover highlights meshes in cyan, click moves them out of `LOD0` into `Glass`, `Esc` or **Done** exits). On multi-part models it picks by **part**; on single-part multi-material models it automatically picks by **material submesh**.
- **Per-part `Glass` toggle**: in the **Model parts** list, click the **Glass** button on any row to move that part into or out of the `Glass` slot by name.
- **Non-destructive until save**: clicking **Glass** again (or clicking `×` on the `Glass` slot) restores those meshes straight back into `LOD0`. Once any mesh is in `Glass`, the **Glass material** picker unlocks in the **Materials** tab, and **Save to mod** packs both `PropMesh_LOD0` and `PropMesh_glass` into the `.glb`.

## Automatic LODs, Companion Slots & LOD View Mode

The **LODs & mesh slots** section lets you pack optional companion meshes directly into a single consolidated `.glb` that Mission Control loads natively:

| Slot | Node packed in `.glb` | Purpose |
| --- | --- | --- |
| **LOD1** | `PropMesh_LOD1` | Mid-distance simplified mesh (~40% triangles) |
| **LOD2** | `PropMesh_LOD2` | Far-distance simplified mesh (~15% triangles) |
| **Collider mesh** | `PropMesh_COL` | Custom low-poly physics/raycast collision mesh (overrides `Mesh / Box / Convex`) |
| **Glass** | `PropMesh_glass` | Separate transparent glass mesh |
| **Ruin shell** | `PropMesh_shell` | Custom destroyed-state ruin mesh (used when Destruction Ruin mode is set to `From model`) |

### Auto-Generate LODs

Click **Auto-generate LODs** to run Prop Studio's built-in **Garland-Heckbert Quadric Error Metric (QEM)** mesh decimator in a single progressive background pass (`LOD0 → LOD1 at 40% → LOD2 at 15%`).

- Preserves material submesh boundaries, open silhouettes and UV seams cleanly.
- Automatically relaxes seam pinning in a second QEM pass on heavy UV-split / CAD models so target triangle counts are still met cleanly.
- Fast even on dense assets: a 272,000-triangle, 31-submesh model generates both LOD1 and LOD2 in roughly 1 second.

### LOD View Bar & Side-by-Side Compare

Whenever a prop has `LOD1` or `LOD2`, a floating **LOD** toolbar appears in the top-right of the 3D viewport (synced with the **Preview** selector in **Fit**):

- **`LOD0` | `LOD1` | `LOD2`** - swaps the active LOD in-place without moving the camera so you can spot silhouette or shading pop immediately. The bottom-left readout updates to show the displayed LOD's exact triangle count and percentage.
- **`Compare`** - lines up all available LODs side by side with floating 3D labels showing triangle counts and reduction percentages, hiding gizmos and overlays for a clean comparison.

![LOD Compare mode lining up LOD0, LOD1 and LOD2 side by side with live triangle counts and reduction percentages](/img/prop-studio/lod-compare.png)

- **`Wire`** (also available anytime via **Overlays → Wireframe**) - toggles native GPU wireframe rendering so you can inspect triangle density across every LOD at full framerate.

![LOD Compare mode with GPU Wireframe enabled to inspect QEM mesh simplification density across LOD0, LOD1 and LOD2](/img/prop-studio/lod-wireframe.png)
