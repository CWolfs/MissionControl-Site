---
title: "Saving, Validation, File Layout & CLI"
description: "Understand the mcData/props file layout, Save As variants, mod validation, automatic texture optimisation and headless CLI batch commands."
sidebar:
  order: 5
---

When you press **Save to mod (`Ctrl+S`)**, MC Prop Studio writes standard Mission Control prop files straight into your target mod's `mcData/props/` folder - ready to load immediately in Designer and BattleTech.

## Mod File Layout

Prop Studio writes the standard Mission Control two-file prop layout (a reusable **model** definition plus a **Building**, **Structure** or **Destructible** prop definition):

```text
<YourMod>/
├── overrides/
│   └── buildings/
│       └── buildingdef_MyMod_GuardTower.json   # Optional custom BuildingDef created via Identity → New…
└── mcData/
    └── props/
        ├── models/
        │   └── Military/
        │       └── GuardTower/
        │           ├── model.json              # Model transform, materials, collider, lights, destruction
        │           ├── GuardTower.glb          # Model (including LOD1/LOD2/COL/Glass/Shell if packed)
        │           └── textures/               # Loose local:textures/... images (WebP converted to PNG)
        ├── buildings/
        │   └── Military/
        │       ├── GuardTower.json             # Building prop referencing models/Military/GuardTower
        │       └── GuardTower.png              # Auto-rendered 256×256 Designer preview thumbnail
        ├── structures/
        │   └── Custom/
        │       └── ...
        ├── destructibles/
        │   └── Custom/
        │       └── ...
        └── decals/
            └── Custom/
                └── Decl_MySignage.json         # Reusable PropDecalDef JSONs created via Details
```

### Automatic Texture Optimisation & Thumbnails

On every save, Prop Studio automatically handles the common Unity 2018.4 pitfalls for you:

- **WebP → PNG conversion**: BattleTech's Unity 2018.4 runtime cannot decode WebP textures (very common in Sketchfab `.glb` downloads). Prop Studio converts every embedded and loose `.webp` texture to `.png` automatically on save.
- **Max texture size cap**: set a resolution ceiling in **Settings** (`Off`, `512`, `1024` or `2048 px`) to downscale oversized 4K/8K downloaded textures automatically while saving.
- **Preview thumbnail**: renders a crisp 256×256 PNG thumbnail alongside the prop JSON so Designer's prop browser displays a real preview of your custom prop.
- **Performance readout**: the bottom-left readout tracks bounding size, BattleTech hex footprint, triangle count, peak texture resolution, estimated VRAM and collider complexity, warning you before heavy props enter your mod.

## Save As & Variants

Click **Save as…** (`Ctrl+Shift+S`) or right-click a prop in the library and choose **Duplicate** to create variants cleanly:

- **Share model** - writes a new prop JSON pointing to the same `models/<Category>/<ModelKey>/` folder (ideal for creating different HP, decal, flimsy or height variants without duplicating megabytes of `.glb` data).
- **Clone model** - copies the model folder under a new key so you can modify materials, LODs or parts independently.

Deleting a prop from the library (right-click **Delete** or press `Delete`) moves the prop JSON, its preview PNG and its model folder safely to the Windows Recycle Bin - and automatically keeps the model folder intact if another prop shares it.

## Validate Mod

Click **Validate mod** in the app bar at any time to run a full integrity scan across your entire target mod's `mcData/props/` directory. Validation checks for:

- Missing model files, broken `model.json` references or unreadable meshes
- Missing or invalid `BuildingDefID` references (against both `BattleTech_Data` and your mod)
- Missing vanilla or `local:textures/...` texture files, and unconverted `.webp` textures
- High-poly `Mesh` colliders that may impact in-game raycast performance
- Missing `PropDecalDef` keys or broken attached `Destructibles` references on Buildings

Any issues roll up as coloured dots on the affected props and collapsed category folders in the left-hand **Prop Library**, and you can filter the library to **Issues only** to fix them one by one.

## Headless CLI Mode (Batch & CI)

MC Prop Studio ships with a non-interactive command-line mode for batch asset imports, kitbash pack splitting, automated mod validation in CI and headless thumbnail generation.

Use the console executable (`Designer-Prop-Studio_console.exe` or `Godot_v4.7.2-stable_mono_win64_console.exe --path <repo>`) with `--` separating Godot flags from Prop Studio commands:

```powershell
# Show all commands and flags
Designer-Prop-Studio_console.exe --headless -- help
```

### `validate` - Check a Mod Props Folder

Scans every model, prop, material, texture, `BuildingDef` and decal. Exits `0` if clean, `1` if validation issues are found, or `2` on usage/path errors.

```powershell
Designer-Prop-Studio_console.exe --headless -- validate "E:/Mods/MyMod/mcData/props" --bt-data "D:/Steam/.../BATTLETECH/BattleTech_Data"
```

### `import` - Convert a Model or Zip into a Mod Prop

Imports a `.glb`, `.gltf`, `.obj` or `.zip` directly into `mcData/props/` with normalisation, texture capping, WebP conversion and optional QEM Auto-LODs:

```powershell
Designer-Prop-Studio_console.exe --headless -- import "C:/Assets/guard_tower.glb" `
  --out "E:/Mods/MyMod/mcData/props" `
  --key GuardTower `
  --name "Guard Tower" `
  --type Building `
  --category Military `
  --height 16 `
  --pivot Bottom `
  --collider Box `
  --max-tex 1024 `
  --auto-lod
```

| Flag | Default | Description |
| --- | --- | --- |
| `--out <dir>` | Required | Target mod's `mcData/props` directory |
| `--key <Key>` | Sanitised filename | Prop and model key |
| `--name <Name>` | Spaced filename | Friendly display name |
| `--type` | `Building` | `Building`, `Structure` or `Destructible` |
| `--category` | `Custom` | Category subfolder |
| `--height <metres>` | Auto / keep | Target height in metres (`0` keeps original model size) |
| `--pivot` | `Bottom` | `Bottom`, `Center` or `Original` |
| `--collider` | `Mesh` | `Mesh`, `Box` or `Convex` |
| `--max-tex <px>` | From settings | Cap textures (`0`, `512`, `1024`, `2048`) |
| `--auto-lod` | Off | Generate `LOD1` (40%) and `LOD2` (15%) into a consolidated `.glb` |

### `split` - Batch Split a Kitbash Pack

Extracts every named part (or a comma-separated subset via `--parts`) from a multi-object pack into separate mod props, each with its own trimmed `.glb`, `model.json` and prop JSON:

```powershell
Designer-Prop-Studio_console.exe --headless -- split "C:/Assets/scifi_crates_pack.glb" `
  --out "E:/Mods/MyMod/mcData/props" `
  --prefix SciFi_ `
  --type Destructible `
  --category Industrial `
  --max-tex 1024 `
  --auto-lod
```

### `render-thumb` - Render Preview Thumbnails

Renders 256×256 PNG thumbnails for a single prop JSON or every prop in a mod folder. Run **without** `--headless` so the GPU renderer is active:

```powershell
Designer-Prop-Studio_console.exe -- render-thumb "E:/Mods/MyMod/mcData/props" --bt-data "D:/Steam/.../BATTLETECH/BattleTech_Data" --size 256
```
