---
title: "Materials, Shaders & Textures"
description: "Configure BattleTech Standard materials, swap to vanilla game materials, assign loose custom textures and control special glass and destruction materials."
sidebar:
  order: 3
---

The **Materials** tab maps every material slot on your model to BattleTech's runtime shader system. By default, embedded `.glb` / `.obj` PBR textures are automatically translated into `BattleTech Standard` materials so imported models look right straight away - and you can override any slot with a vanilla BattleTech material, a custom shader setup or loose image files.

![Materials tab showing an expanded BattleTech Standard material slot with tint, metallic, smoothness, normal strength, UV tiling and texture map controls](/img/prop-studio/materials-editor.png)

## Material Slot Modes

Each submesh material slot offers three modes:

| Mode | What it does |
| --- | --- |
| **From model** | Keeps the embedded PBR textures from your `.glb` / `.obj` while still letting you fine-tune shader parameters, colour tint, smoothness, metallic, emission, UV tiling and texture map overrides. |
| **Vanilla** | Replaces the slot with any existing material read from `BattleTech_Data` (for example, `envMatStct_concrete_generic` or `envMatStct_metal_paintedRed`). |
| **Custom** | Builds a full `PropMaterialDef` with a chosen BattleTech shader, custom scalar/colour properties, shader keywords and game or local texture maps. |

Use **Reset all to model** at the top-right of the slot list to revert every slot back to its embedded model material in one click.

## Progressive-Disclosure Material Controls

Expanding **Configure shader & surface** on any slot reveals controls grouped from everyday adjustments down to advanced shader properties:

- **Shader** - defaults to `BattleTech Standard` (`Choose` opens a searchable browser of curated BattleTech prop shaders plus every non-hidden shader indexed from `BattleTech_Data`).
- **Surface** - **Tint** colour, **Alpha** mode (`Opaque`, `Cutout`, `Transparent`), **Metallic**, **Smoothness**, **Normal** scale, **Emission** glow toggle and colour, and **UV tiling** (`X × Y`).
- **BattleTech Standard extras** - exposes BattleTech-specific material features such as damage, snow and weathering parameters supported by `BattleTech Standard`.
- **Texture maps (game or local)** - assign or override **Albedo (`_MainTex`)**, **Normal (`_BumpMap`)**, **Metallic / Smoothness (`_MetallicGlossMap`)**, **Occlusion (`_OcclusionMap`)** and **Emission (`_EmissionMap`)** slots.
- **Advanced properties** - inspect or edit raw shader properties and `shaderwords` keywords written directly into `model.json`'s `MaterialProperties` block.

### Texture Mapping (`Flip texture V`)

Some `.obj` or older 3D exports store UV coordinates with an inverted vertical axis, causing textures to appear upside down. Tick **Flip texture V (fix upside-down textures)** at the top of the **Materials** tab to flip UV `V` coordinates consistently across both the studio preview and Mission Control's runtime loader.

## Vanilla Material Browser & Customising Copies

Clicking **Vanilla** (or **Pick**) opens the categorised vanilla material browser backed directly by `BattleTech_Data`:

- Filter by category (`All`, `Structures`, `Concrete & Stone`, `Metal`, `Decals & Glass`, `Terrain`, `Natural`, etc.) or search by material name.
- Select any vanilla material to preview it live on your prop and inspect its decoded shader, shader keywords and texture maps.
- Click **Customise copy** to clone a vanilla material's shader, textures and properties into an editable **Custom** slot so you can re-tint or adjust smoothness without starting from scratch.

## Loose Custom Textures (`local:textures/...`)

In addition to embedded `.glb` textures and vanilla `BattleTech_Data` textures, every texture map slot lets you browse for any **loose local image file** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.tga`):

1. Expand **Texture maps (game or local)** on a material slot and click **Pick** on the map you want to assign (Albedo, Normal, Metallic/Smoothness, Occlusion or Emission).
2. Choose **Local image…** (or pick a vanilla game texture from the game texture browser).
3. Prop Studio previews the image immediately in the 3D viewport and stores a portable `local:textures/<filename>` reference in `model.json`.
4. When you **Save to mod**, Prop Studio copies the image into `models/<Category>/<Key>/textures/`, automatically converts `.webp` images to `.png` (since BattleTech's Unity 2018.4 runtime cannot decode WebP), and caps resolution if **Max texture size** is enabled in Settings.

:::note
At runtime in Mission Control and Designer, `local:` texture paths are loaded directly from the prop's model folder (with automatic DXT5nm normal-map repacking and linear/sRGB colour-space handling) and scoped per model so identically named textures like `albedo.png` across two different props never collide.
:::

## Special Materials

When your prop uses companion geometry or destruction, additional material cards appear automatically:

- **Glass material** (shown on **Materials** whenever the prop has a `Glass` mesh) - defaults to BattleTech's `envMatStct_glassA_decals_generic`, or click it to choose any vanilla or custom transparent material.
- **Cut interior** and **Ruin / shell** materials (shown on **Destruction**) - override the interior cross-section material painted onto fractured chunks and the material applied to procedural ruin stumps.
