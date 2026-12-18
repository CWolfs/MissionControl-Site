---
title: "Interface Tour"
description: "The Data Designer, Encounter Designer panels, structure tree, gizmos, autosave and keyboard shortcuts in Designer."
sidebar:
  order: 2
---

Designer has two main screens: **Data Designer** (managing contract types, encounter layers, maps and settings) and **Encounter Designer** (the live 3D map editor).

## Data Designer

Clicking **Designer** next to **Skirmish** on BattleTech's main menu opens the Data Designer. On first launch, if `DataDirectory` has not been configured yet, Designer opens **Settings** and prompts you to set your paths.

The left navigation strip switches between three areas (plus **Exit Designer** at the top to return to BattleTech's main menu):

- **Contract Types**
  - **Contract Types list**: Add new contract types (`+`), select existing ones, or delete them (deleting a contract type permanently removes its build files). Selecting an entry opens **Contract Type Info** (`ID`, `Name`, `FriendlyName`, `Version`, procedural/story/restoration flags, `Illustration`, `Icon`, `Authors`, `Contributors`, and **Save**). Changing `ID` or `Name` requires saving before navigating away.
  - **Encounter Layers list**: Appears once the contract type is saved. Add or select an encounter layer to open **Encounter Layer Info** (`UIName`, `MapID`, `Name`, `FriendlyName`, `Description`, `BattleValue`, `ContractTypeID`, `EncounterLayerGUID`, auto-derived `EncounterLayerID` and `TagSetID`, and auto-populated `Biome`). Click **Load Encounter** to save and open that map in the 3D Encounter Designer.
- **Maps**
  - Browse every released BattleTech map with its preview image and biome name. Click **Copy To Clipboard** to grab the `MapID` for an encounter layer, or **Load Map** to inspect the map in 3D **Map Viewer** mode with all plots visible (press `Esc` to return to Data Designer).
- **Settings**
  - **Paths**: `DataDirectory`, `ContractTypeEnumPath`, `ContractTypeBuilds`, `EncounterLayerPath`.
  - **Autosave**: `EnableAutoSave`, `Interval` (seconds), `MaximumSavesPerEncounter`.
  - **Export**: `ExportDirectory`, `ExportFileNameSuffix`, `GenerateWithExampleDialogue`, `GenerateCameraFocusHelperList`.
  - Changes made here write to `Mods/Designer/settings.json`; your local overrides in `user.settings.json` are merged on startup.

:::note[Testing contracts]
Designer patches the game into an editing scene and does not have an in-editor Play button. To playtest a contract, click **Save** and **Export Template**, disable Designer (`"Enabled": false` in `Mods/Designer/mod.json`), enable `CustomContractTypes.DeveloperMode` in Mission Control's `settings.user.json`, and launch BattleTech normally.
:::

## Encounter Designer Layout

Once a map loads, the Encounter Designer gives you a top bar, a tools strip and dockable left/right panels that can be resized, undocked or re-docked.

### Top Bar & Tools Strip

- **Back**: Returns to Data Designer (save first - Back does not prompt for unsaved changes).
- **Title**: Shows `<ContractType.Name> - <EncounterLayer.UIName>`.
- **Save**: Validates the contract type build (`ContractTypeValidator`) and writes `common.jsonc` + `<EncounterLayer.UIName>.jsonc`. If validation finds problems (such as a missing player lance GUID or unlinked objective), a warning dialog lists every error with **Save Anyway** / **Cancel**.
- **Export Template**: Generates a starter BattleTech contract override JSON (`<ExportDirectory>/<ContractType><Suffix>.json`) pre-wired with your objectives, lances, chunks and dialogues.
- **Tool buttons**: Switch between **Position** (`R`) and **Rotate** (`T`) transform handles.
- **Map buttons**:
  - **Base Terrain Mode**: Cycles terrain render distance between `Far` (`6000`), `None` (`0`) and `Near` (`700`).
  - **Tree Mode**: Toggles trees `On` / `Off` for clearer sightlines while placing spawns and props.
  - **Environment Animations**: Toggles ambient map animations (off by default for smoother camera movement).
  - **Boundary Visibility**: Shows or hides the encounter boundary fence gizmo.
- **Mood dropdown**: Switches lighting and skybox moods live using BattleTech's `MoodController`.

### Structure Tree (Left Panel)

The **Structure** panel shows the full encounter hierarchy grouped under four root sections:

- **Chunks** - Encounter chunks and their child nodes (Spawners, Objectives, Regions, Dialogues, Routes, Dropships, Power Generators, Contract Edits, Swap Placements, Combat State nodes).
- **Triggers** - Top-level event triggers and their nested results (including `Delay` sub-triggers and result branches, and `TriggerResultAtRandom` child results).
- **Global Data** - Contract Objectives shared across the contract type.
- **Props** - `PropGroup` and `DestructibleGroup` hierarchies holding Buildings, Structures, Destructibles and Dropships.

Key Structure interactions:

- **Right-click** any group or item to open its context menu (`Create New ...`, `Create From Template...`, `Delete`).
- **Drag and drop** siblings within the same parent to reorder chunks, nodes, triggers, results, unit spawns, route waypoints, dialogue responses or props. To move an item to a different parent, use **Cut (`Ctrl+X`)** and **Paste (`Ctrl+V`)** (preserves GUIDs), or **Copy (`Ctrl+C`)** / **Duplicate (`Ctrl+D`)** (regenerates fresh GUIDs).
- Selecting a 3D gizmo in the viewport automatically expands and highlights its entry in **Structure**.
- Trigger rows display a repeatable icon when `TriggerOnlyOnce` is off; locked PropGroup hierarchies show a lock icon.

### Right Panel Tabs (`Inspector`, `Props`, `Plots`)

- **Inspector**: Displays the selected item's properties, inline conditionals (for Triggers and Dialogue Responses), and GUID controls. Editing a GUID validates UUIDv4 format and updates every reference across the encounter automatically; deleting a referenced item or GUID opens a **References Found** modal with a **View** jump button for each reference. Clicking any field's `?` info button opens its help tooltip.
- **Props**: Filter by **Type** (`Buildings`, `Structures`, `Destructibles`, `Dropships`), **Source** (`All`, `Vanilla`, `Custom`), **Category** and **Search**. Select a valid `PropGroup` or `DestructibleGroup` in **Structure**, click a prop card to attach a live cursor preview, left-click on the map to place it, and press `Esc` when finished. Click **Reload Props** after saving changes in [MC Prop Studio](/designer/prop-studio/overview/) to refresh models, materials and thumbnails in place.
- **Plots**: Enable or disable vanilla map Plot Variants (pre-built map bases and buildings). After toggling any plot variant, click **Rebuild** on the **Map Metadata Requires Rebuilding** banner so terrain heights and region gizmos stay accurate.

## Gizmos, Snapping & Selection

- Left-click any 3D gizmo or placed prop to select it (highlighted with a pink outline).
- **Position (`R`)** and **Rotate (`T`)** handles support single-axis drags and 2-axis plane drags. Hold **`Left Ctrl`** while dragging for fine increments (`0.1` units / `0.5°` instead of `0.5` units / `5°`), or hold **`Left Alt`** to cancel/block a drag.
- **Hex-grid vs Precision movement**:
  - Encounter nodes (spawners, unit spawns unless `PreciseSpawnPoints` is enabled, regions, routes) snap to the nearest BattleTech hex point on release, showing nearby hex points and a blue snap cube while dragging.
  - Props always move freely with precision movement; enabling **Snap To Floor** (`Centre`, `LowestCorner` or `HighestCorner`) snaps them live to terrain and updates procedural foundation previews.
  - Scale has no 3D handle - edit prop scale directly in the Inspector.
- **Vertex Snapping (`V`)**: Hides the transform handle and highlights vertices with a green cube. Hold left-click on a vertex of the selected prop and drag onto a vertex of another outlined prop to snap them flush together. Press `R`, `T` or `Esc` to exit vertex snapping.

:::caution[No Undo / Redo]
Designer does not have an Undo/Redo stack. Save regularly with the top-bar **Save** button and keep **Autosave** enabled so you can roll back to a timestamped backup if needed.
:::

## Autosave & Backups

Configured under `Designer.Autosave` in `settings.json` / `user.settings.json` (or **Settings -> Autosave**):

- `Enabled`: `true` by default.
- `Interval`: `60` seconds by default.
- `MaximumNumberOfSavesPerEncounter`: `120` save pairs by default (oldest pair is pruned automatically).

Backups are written to `Mods/Designer/autosave/<ContractType>/<EncounterLayer.UIName>/` as UTC-timestamped pairs (`yyyy-MM-dd--HH-mm-ss_common.jsonc` and `yyyy-MM-dd--HH-mm-ss_<UIName>.jsonc`).

## Keyboard Shortcuts

All shortcuts apply in Encounter Designer when no text field is focused:

| Shortcut | Action |
| --- | --- |
| `Right-click` + Mouse | Free-look camera |
| `Right-click` + `W` / `A` / `S` / `D` | Fly camera |
| `Right-click` + `Left Shift` + `W`/`A`/`S`/`D` | Fly faster (accelerates) |
| `Right-click` + `Space` + `W`/`A`/`S`/`D` | Pan flat on X/Z (locks camera height) |
| `Q` / `E` | Move camera up (`Q`) / down (`E`) |
| `Middle-click` + Drag | Pan camera on screen plane |
| `Mouse Wheel` | Zoom forward / backward |
| `F` | Frame and fly to the selected gizmo |
| `O` | Toggle bird's-eye top-down view above the selected gizmo |
| `R` | Position (Move) gizmo tool |
| `T` | Rotate gizmo tool |
| `V` | Vertex snapping mode |
| Hold `Left Ctrl` (dragging gizmo) | Fine snap (`0.1` move / `0.5°` rotate) |
| Hold `Left Alt` (dragging gizmo) | Cancel / block gizmo drag |
| `P` | Toggle highlight on all placed props |
| `Ctrl+D` | Duplicate selected item (generates new GUIDs) |
| `Ctrl+C` | Copy selected item |
| `Ctrl+X` | Cut selected item (preserves GUIDs when pasted) |
| `Ctrl+V` | Paste into valid selected parent |
| `Esc` | Deselect, cancel shadow prop placement, or exit Map Viewer |
| `Ctrl+S` | Top-down orthographic map screenshot (when `Designer.Map.ScreenshotsEnabled` is `true`) - **does not save the encounter** |
| `Ctrl+D` (in Maps screen) | Batch-dump map preview PNGs (when `ScreenshotsEnabled` and `ScreenshotDumper` are `true`) |

:::warning[`Ctrl+S` does not save]
In Encounter Designer, `Ctrl+S` captures a top-down map screenshot when `ScreenshotsEnabled` is enabled - it does **not** save your contract type build. Always click **Save** on the top bar.
:::
