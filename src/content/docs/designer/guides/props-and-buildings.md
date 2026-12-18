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
   Full support for custom props built as Unity 2018.4 AssetBundles (meshes, LODs, colliders, custom materials, shaders, textures, ruin shells, pre-fractured split prefabs and decals). Useful when you already work in Unity or need custom Unity shaders, animations or pre-fractured prefabs that go beyond `.glb` + `model.json` - see [Creating Custom Props with Unity AssetBundles](#creating-custom-props-with-unity-assetbundles) below.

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

## Creating Custom Props with Unity AssetBundles

You can also author custom props directly as Unity AssetBundles instead of (or alongside) `.glb`/`.obj` files. Mission Control loads bundled meshes, materials, shaders, textures, custom ruin shells, pre-fractured split prefabs and decals automatically from your mod's `mcData/props/` folder.

### 1. Build the AssetBundle in Unity 2018.4

BattleTech runs on Unity 2018.4, so build your bundle with **Unity 2018.4** (for example, `2018.4.36f1`) targeting **Standalone Windows 64-bit** (`BuildTarget.StandaloneWindows64`).

- **Bundle filename**: the output bundle filename **must end in `-bundle`** (for example, `prop-model-my-tower-bundle`). Mission Control auto-discovers any `*-bundle` file sitting in the model's folder.
- **Mesh import settings**: enable **Read/Write Enabled** on every mesh you want to use for a `MeshCollider`, pivot adjustment (`PivotMode`), Fit transforms (`TargetHeight`, `RotationOffset`, `PositionOffset`) or procedural destruction fracturing. If a collider mesh is not readable, Mission Control falls back to a bounding `BoxCollider`.
- **Asset names inside the bundle**: pick a base name (which goes in `"Mesh"` in `model.json`) and name the assets inside your AssetBundle using these suffixes:

| Asset in bundle | Type | Required? | Purpose |
| --- | --- | --- | --- |
| `<Mesh>_LOD0` | `Mesh` | Yes (or single-mesh `<Mesh>`) | Primary visible mesh |
| `<Mesh>_COL` | `Mesh` | Optional | Collision and selection raycast mesh (falls back to `<Mesh>_LOD0` if omitted) |
| `<Mesh>_LOD1`, `<Mesh>_LOD2` | `Mesh` | Optional | Lower-detail distance LOD meshes (`LOD2` requires `LOD1`) |
| `<Mesh>` | `Mesh` | Alternative | Single-mesh shorthand for simple or flimsy props when neither `_LOD0` nor `_COL` exists |
| `<Mesh>_glass` | `Mesh` | Optional | Separate glass mesh for Buildings |
| `<Mesh>_shell` / `<Mesh>_shell_COL` | `Mesh` | When `"HasCustomShell": true` | Custom destroyed ruin shell mesh and optional shell collider |
| `<Mesh>_generic_static_destruct_split` | `GameObject` prefab | When `"HasCustomSplits": true` | Pre-fractured split prefab whose child meshes become physics debris on destruction |

### 2. Place the Bundle and `model.json` in Your Mod

Put the `*-bundle` file and a `model.json` together under `mcData/props/models/<Category>/<ModelKey>/`:

```text
<YourMod>/mcData/props/
├── models/
│   └── Military/
│       └── MyCustomTower/
│           ├── model.json
│           └── prop-model-my-custom-tower-bundle
└── buildings/                       # or structures/ or destructibles/
    └── Military/
        ├── MyCustomTower.json
        └── MyCustomTower.png        # Optional 256×256 thumbnail for Designer
```

Example `model.json`:

```json
{
  "Key": "MyCustomTower",
  "AssetSource": "Bundle",
  "IsMeshInBundle": true,
  "Mesh": "myCustomTower",
  "Materials": [
    {
      "Name": "myBundledMetalMaterial"
    },
    {
      "Name": "envMatStct_concrete_generic"
    }
  ],
  "PivotMode": "Bottom",
  "DestructibleSize": "large",
  "DestructibleMaterial": "metal",
  "FlimsyDestructibleType": "largeMetal"
}
```

- **Sharing one bundle across multiple models**: set `"BundleOverride": "my-shared-props-bundle"` in `model.json` instead of duplicating the bundle file; Mission Control searches all subfolders under `models/` for that filename.
- **Materials, shaders and textures**: each entry in `"Materials"` maps in order to a submesh on `<Mesh>_LOD0`. Mission Control checks your prop's AssetBundle first for a bundled `Material` matching `"Name"`, then falls back to vanilla BattleTech materials (so you can freely mix custom bundled materials with vanilla ones like `envMatStct_concrete_generic`). You can also build a material dynamically by setting `"Shader"` and `"MaterialProperties"` (`<prop>.texture`, `<prop>.color`, `<prop>.float`, `<prop>.int`, `<prop>.vector`, `<prop>.texturescale`, `<prop>.textureoffset`, `shaderwords`) - bundled `Shader` and `Texture` assets are resolved first before checking game data.
- **Custom splits and ruin shells**: omit `HasCustomSplits` / `HasCustomShell` to let Mission Control generate procedural destruction chunks and rubble automatically, or set `"HasCustomSplits": true` and/or `"HasCustomShell": true` to use your bundled split prefab and shell meshes.

### 3. Add the Prop Definition JSON

Create the matching prop JSON referencing `"MainModel"` under `buildings/`, `structures/` or `destructibles/`.

For a destructible **Building** (`mcData/props/buildings/Military/MyCustomTower.json`):

```json
{
  "Key": "MyCustomTower",
  "BuildingDefID": "buildingdef_GenericMediumBuilding",
  "MainModel": "MyCustomTower"
}
```

For an indestructible **Structure** (`mcData/props/structures/Military/MyCustomTower.json`), omit `BuildingDefID`:

```json
{
  "Key": "MyCustomTower",
  "MainModel": "MyCustomTower"
}
```

For a **Destructible** (`mcData/props/destructibles/Military/MyCustomCrate.json`), add `"Mass"` (and optional `"IsLargePiece"`):

```json
{
  "Key": "MyCustomCrate",
  "MainModel": "MyCustomCrate",
  "Mass": 1000
}
```

:::note[Bundled Decals]
Custom decals work the same way: place a `*-bundle` containing your decal material, shader or texture next to your decal definition JSON under `mcData/props/decals/<Category>/` and reference its asset names in the decal's `"Material"` block.
:::
