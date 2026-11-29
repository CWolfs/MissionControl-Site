---
title: "Destruction, Lights & Building Details"
description: "Configure procedural fracture pieces, Auto-Stump ruin shells, BattleTech lights, building surface decals and attached flimsy destructibles."
sidebar:
  order: 4
---

The final three inspector tabs - **Destruction**, **Lights** and **Details** - turn static meshes into living BattleTech terrain pieces with realistic collapse physics, runtime illumination, weathering decals and attached destructible clutter.

## Destruction Step

The **Destruction** tab controls how Buildings and Destructibles break apart in combat. Because Prop Studio runs the exact same deterministic plane-slicing fracturer (`MeshFracturer`) and **Auto-Stump** shell generator as Mission Control, the chunks and ruins you preview here are 1:1 with what spawns in BattleTech.

![Destruction tab showing Exploded preview mode with fractured chunks pulled apart, Auto-Stump settings and material/game values](/img/prop-studio/destruction-exploded.png)

### Fracture & Ruin Settings

- **Material** - chooses the BattleTech destruction preset (`Stone`, `Metal`, `Mixed`, `Glass`, `Fence`, `Radio tower`, `Vehicle`, `Electronic`). This drives sound effects, debris VFX and default interior rubble materials.
- **Pieces (`Generate`, `From model`, `None`)**:
  - **Generate** - slices the intact mesh procedurally into `Count` chunks using a repeatable `Seed` (click **New seed** to try different cut patterns).
  - **From model** - uses hand-authored `*_split` sub-meshes already present inside the model or bundle.
  - **None** - disables chunk spawning on collapse.
- **Ruin (`Stump`, `Rubble`, `From model`)**:
  - **Stump** (**Auto-Stump**) - slices the lower portion of your intact building at `Stump height` (for example, `22%`) and caps the exposed top with rubble geometry so the destroyed footprint matches your custom building's exact silhouette.
  - **Rubble** - swaps to Mission Control's built-in `common-assets-bundle` rubble piles.
  - **From model** - uses a custom ruin shell mesh packed in the **Ruin shell** (`PropMesh_shell`) slot.
- **Destruction materials** - optionally override **Cut interior** (`CustomSplitMaterials`) and **Ruin / shell** (`CustomShellMaterials`) with any vanilla or custom material.
- **Game values** - sets BattleTech's **Size class** (`small`, `medium`, `large`, etc.) and **Flimsy type** used for collapse audio and impact handling.

### Live Destruction Preview Bar

When the **Destruction** tab is active, a preview bar appears at the bottom-centre of the 3D viewport (viewport-only, never saved to the prop):

- **Intact** - normal unbroken prop.
- **Exploded** - pulls fracture chunks outward along their centroids with a **Preview spread** slider so you can inspect internal cut faces and the Auto-Stump base underneath.
- **Ruin** - shows the final post-collapse ruin shell.
- **Test destroy** - runs a live physics collapse with outward blast impulses, torque and the ruined shell underneath (click **Replay** to watch it again).

## Lights Step

The **Lights** tab lets you author BattleTech `BTLight` sources attached to your prop (and automatically imports any `KHR_lights_punctual` lights embedded inside a `.glb` / `.gltf` file).

![Lights tab in Night lighting preset showing warm illumination on a building and light placement/output controls](/img/prop-studio/lights-night.png)

- Click **Add point light** or **Add spot light** (or switch any light between `Point`, `Spot`, `Linear` and `Area`).
- Click any light bulb directly in the 3D viewport (or pick it from the list) to select it and attach the transform gizmo:
  - **Move (`W`)** moves the light in 3D space (or use quick **Snap** buttons: `Roof`, `Front`, `Centre`, `Floor +2 m`).
  - **Rotate (`E`)** aims Spot, Linear and Area lights (or use `Down`, `45° out`, `Level` aim presets).
  - **Scale (`R`)** adjusts the light's **Radius** live with a wireframe range sphere preview.
- Configure **Colour**, **Intensity**, **Radius**, **Length** (for `Linear` and `Area` tube/strip lights), **Shadows**, **Specular** and **Volumetrics** (`ContributeVolumetrics`).
- Switch the viewport lighting dropdown (top-right) to **Night** to verify light falloff and mood against dark ambient lighting.

## Details Step (Buildings)

The **Details** tab is available for **Building** props and lets you compose BattleTech **Decals** and **Attached Flimsies** directly onto your building in 3D - no manual coordinate editing in JSON required.

![Details tab showing a wall decal with its Move gizmo, an attached wooden log pile flimsy and the Decals/Flimsies inspector](/img/prop-studio/details-attachments.png)

### Visual Decals

BattleTech projects decals onto building surfaces using `PropDecalDef` definitions (`mcData/props/decals/`) and sprite-sheet coordinates.

- **Add decal** places a decal referencing an existing `PropDecalDef` in your mod (or Mission Control's `Generic` decal).
- **New decal def…** opens the vanilla decal material browser (`Decals & Glass`), writes a reusable `mcData/props/decals/<Key>.json` into your mod, and immediately places and selects a decal using it on your building (or swaps the currently selected decal to it).
- **Click surface to place** enters surface-snap mode: click any wall, roof or ledge on your building and the decal snaps flush to that exact surface point and normal automatically.
- Fine-tune with the 3D transform gizmo (`W` Move, `E` Rotate, `R` Scale) or the inspector fields for **Position**, **Rotation**, **Scale**, **Sheet X / Y** (sprite-sheet tile index), **Alpha** and **Priority**.

### Attached Flimsies

Attach any **Destructible** prop from your mod or Mission Control (air conditioning units, crates, barrels, antennae, log piles) directly onto a Building (`Building.Destructibles[]`):

- Click **Add flimsy**, pick a destructible key from the catalogue (or type a custom key) and give it an optional description/name.
- Use **Click surface to place** to snap the flimsy upright onto roofs, balconies or ground around the building, then refine placement with the **Move (`W`)** and **Rotate (`E`)** gizmos.
- Prop Studio renders the real destructible mesh in the viewport whenever its model is available in your mod or `BattleTech_Data` (falling back to a clean placeholder box for external keys).
