---
title: "Custom Results, Conditionals & Nodes (JSON)"
description: "Define new Designer Results, Conditionals, non-spatial Nodes, Inspector panels, context menu entries and tooltips purely in JSON without C# or Unity changes."
sidebar:
  order: 6
---

New Trigger Results, Conditionals and non-spatial Nodes in Designer do not need a C# class, a custom `InfoPanel` or inline builder script, or a Unity AssetBundle rebuild. You can declare them entirely in JSON - their context menu entry (or conditional dropdown entry), Inspector controls, conditional visibility, shared dropdown enums, serialisation rules and in-game help tooltips - and Designer builds the UI at runtime.

Mission Control's [`MechTags`](/reference/results/mech-tags-result/) and [`PilotTags`](/reference/results/pilot-tags-result/) Results are both defined this way and serve as live reference examples inside `Designer/data/DesignerItems/`.

:::note
Designer only provides the visual editor UI and saves the JSON into your contract type build. Mission Control still needs a matching runtime implementation (`ResultsBuilder`, `ConditionalBuilder`, or `NodeBuilder`) to execute the item in combat. Nodes that need custom 3D map gizmos/handles or child node lists still use C# classes.
:::

## File Layout

Place an `info.json` file under the matching folder inside `Designer/data/DesignerItems/`:

```text
Designer/data/DesignerItems/
├── Enums/
│   └── TagEnums.json                     # Shared dropdown option lists (optional)
├── Results/
│   └── Trigger/
│       └── MyCustomResult/
│           └── info.json                 # Trigger Result schema, menu entry and tooltips
├── Conditionals/
│   └── MyCustomConditional/
│       └── info.json                     # Conditional schema, display label and tooltips
└── Nodes/
    └── MyCategory/
        └── MyCustomNode/
            └── info.json                 # Non-spatial Node schema, menu entry and tooltips
```

When Designer starts, it loads all `*.json` files under `data/DesignerItems/Enums/` first, then loads every `info.json` under `data/DesignerItems/` and validates its fields, option sources and condition references.

## Top-Level Schema

An `info.json` file for a data-driven Result, Conditional or Node uses these top-level keys:

| Property | Applies to | Required | Default | Details |
| --- | --- | --- | --- | --- |
| `Type` | All | Yes | - | Exact `Type` written into contract type builds (for example, `"MechTags"`, `"EvaluateTag"`, or `"CombatState"`). Must match what Mission Control expects. |
| `SubType` | Nodes | Yes (Nodes) | - | Exact `SubType` written into contract type builds (for example, `"DisablePilotDeath"`). |
| `ContextMenu` | Results, Nodes | No | - | Registers a button in one of Designer's right-click menus automatically. Omit if the item is only loaded from existing JSON or registered elsewhere. |
| `IncludeStandardHeader` | Results, Nodes | No | `true` | Automatically prepends `Name`, `Type`, (for Nodes: `SubType`), `Description`, and (for Nodes with `HasGuid: true`: `Guid`) at the top of the Inspector unless overridden in `Fields`. Not used for Conditionals (their inline card header displays the conditional type). |
| `HasGuid` | Nodes | No | `false` | When `true`, creates a `DynamicGuidNode` (inheriting `GuidNode` / `IGUIDObject`) with an editable UUIDv4 `Guid` field that appears in GUID dropdowns (`AllNodes`, etc.), reference checks and duplication. |
| `DefaultName` | Nodes | No | `<Type>_<SubType>` | Initial `Name` given to newly created dynamic Nodes. |
| `DisplayLabel` | Conditionals | No | Spaced `Type` | Title shown in the inline Conditional card header inside `TriggerInfo` and `DialogueResponseInfo`. |
| `LimitedTo` | Conditionals | No | `[]` | Optional list of Trigger message names (`TriggerOn`) this Conditional is allowed on. Leave empty to allow on all triggers and dialogue responses. |
| `Fields` | All | Yes | - | Ordered array of field definitions that drive both the runtime UI controls and contract JSON serialisation. An empty array `[]` is valid for zero-field Conditionals or marker Nodes. |
| `Help` | All | No | `{}` | Map of tooltip keys to help strings shown when the user clicks a row's info (`i`) button. |

## Context Menu Registration

Adding a `ContextMenu` block puts your Result into Designer's right-click menu when adding a Result to a Trigger - no Unity scene editing required.

```json
"ContextMenu": {
  "Menu": "DataResultContextMenu",
  "Label": "Mech Tags"
}
```

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Menu` | Yes | - | Name of the context menu GameObject inside Designer's UI (see table below). |
| `Label` | No | Spaced `PayloadKey` | Button text shown in the menu (for example, `"Mech Tags"`). |
| `EventKey` | No | `"OnContextMenuCreateResultSelected"` | Event dispatched when clicked. Leave omitted for Results. |
| `PayloadKey` | No | `Type` | Result type passed to the creation handler. Leave omitted for Results. |
| `PayloadKey2` | No | `""` | Secondary payload key (used by Node menus for `SubType`, not needed for Results). |

### Available Result Menus

| Menu name | Category in Designer |
| --- | --- |
| `AIResultContextMenu` | AI orders, behaviour trees and patrol routes |
| `ArtilleryResultContextMenu` | Artillery strikes |
| `CameraResultContextMenu` | Camera focus and shake |
| `DataResultContextMenu` | Tags, stats and data manipulation |
| `DebugResultContextMenu` | Debug loggers |
| `DestructionResultContextMenu` | Building and unit destruction |
| `DropshipResultContextMenu` | Dropship animations |
| `ModifyResultContextMenu` | Unit and lance modifiers |
| `RandomisationResultContextMenu` | Randomised state and results |
| `StateResultContextMenu` | Encounter state, objectives and chunks |
| `TeamResultContextMenu` | Team swaps and relationships |
| `TimingResultContextMenu` | Delays and timers |

## Field Definitions

Each object in `Fields` declares one Inspector row and its matching JSON property.

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Key` | Yes | - | Unique identifier for this field. Used by `VisibleWhen`, `InteractableWhen`, `InferWhenOmitted` and as the default `JsonProperty` and `TooltipKey`. |
| `Type` | Yes | - | Control type to instantiate in the Inspector (see [Field Types](#field-types)). |
| `Label` | No | Spaced `Key` | Visible label above the control (for example, `"TargetType"` becomes `"Target Type"` automatically). |
| `JsonProperty` | No | `Key` | Property name read from and written to the contract type JSON when it differs from `Key` (for example, `Key: "Region"` with `JsonProperty: "RegionGuid"`). |
| `LegacyJsonProperties` | No | `[]` | Older JSON property names to migrate when loading existing contract builds. Consumed on load so they are not re-emitted alongside the new property. For list fields (`TagList`, `DropdownList*`), legacy string or string-array values are merged into the list. |
| `Default` | No | Type zero value | Initial value for newly created Results and fallback when the property is omitted from loaded JSON. |
| `Placeholder` | No | `""` | Placeholder text inside input boxes (`TagList` defaults to `"Enter tag..."`). |
| `Options` | No | `[]` | Inline dropdown entries. Each entry can be a plain string (`"Add"`) or an object (`{ "Label": "Add Tag", "Value": "Add" }`). |
| `OptionsSource` | No | `""` | Name of a built-in live source or a shared JSON enum from `data/DesignerItems/Enums/`. Takes precedence over inline `Options`. |
| `BlankTo` | No | `null` | Replaces an empty or whitespace-only loaded string with this value (for example, `"BlankTo": "Any"` on a Team dropdown). |
| `OnInvalid` | No | `"Default"` | Controls what happens when a loaded value is not in a closed option list: `"Default"` falls back to `Default` with a warning, `"Reject"` fails the load to `EmptyResult`, and `"Keep"` preserves the value verbatim (shown with an `[Unknown]` or `[Missing]` prefix in the dropdown). |
| `AllowDuplicates` | No | `false` | Allows duplicate items in `TagList`, `DropdownListSmall` and `DropdownListLarge`. When `false`, `TagList` blocks duplicates case-insensitively and `DropdownList*` blocks exact duplicates. |
| `UseContinuousInput` | No | `false` | When `true`, `StringInput`, `IntInput` and `FloatInput` update on every keystroke (debounced) instead of waiting for field blur / Enter. |
| `AutoSelectFirstOptionIfEmpty` | No | `true` | When `true`, a visible `Dropdown` with an empty backing value automatically commits its first option so the saved JSON matches what is shown on screen. |
| `GuidLink` | No | Auto | Overrides whether Designer tracks this field as a GUID reference (for delete warnings and GUID replacement). Automatically `true` for GUID-backed `OptionsSource`s. |
| `UnresolvedPrefix` | No | `"[Missing] "` / `"[Unknown] "` | Prefix displayed in a dropdown when a saved value is not found in the current options list. Defaults to `"[Missing] "` for GUID-linked fields and `"[Unknown] "` otherwise. |
| `UseShortGuidForUnresolved` | No | Same as `GuidLink` | Shortens unresolved GUID strings to a compact suffix in the dropdown display while preserving the full GUID on save. |
| `TooltipKey` | No | `Key` | Key looked up in the `Help` dictionary when the row's info button is clicked. |
| `InferWhenOmitted` | No | `[]` | Rules evaluated after loading when this property was omitted from the JSON (see [Inferring Omitted Fields](#inferring-omitted-fields)). |
| `VisibleWhen` | No | Always visible | Condition controlling whether the row is shown in the Inspector (see [Conditional Visibility & State](#conditional-visibility--state)). |
| `InteractableWhen` | No | Always enabled | Condition controlling whether the row's controls are interactive. |

## Field Types

Designer supports 11 runtime field types (`DynamicFieldType`):

| `Type` | Inspector control | JSON type | Notes |
| --- | --- | --- | --- |
| `ReadOnlyString` | Label + read-only value | Not saved | Display-only row (used for the header `Type` row). |
| `TextInfo` | Label + info text | Not saved | Display-only informational text row. |
| `StringInput` | Single-line text input | `string` | Trimmed on edit. |
| `IntInput` | Integer text input | `number` (int) | Parsed with invariant culture. |
| `FloatInput` | Decimal text input | `number` (float) | Parsed with invariant culture; rejects `NaN` and infinity. |
| `BoolToggle` | Checkbox toggle | `boolean` | Defaults to `false`. |
| `Dropdown` | Single-select dropdown | `string` | Populated by `OptionsSource` or inline `Options`. |
| `TagList` | Text input + add button + scrollable list | `string[]` | Free-form tags with delete buttons and case-insensitive deduplication by default. |
| `DropdownListSmall` | Dropdown + add button + compact list (225px) | `string[]` | Multi-select list picked from `OptionsSource` or `Options`. |
| `DropdownListLarge` | Dropdown + add button + tall list (300px) | `string[]` | Same as `DropdownListSmall` with extra list height. |
| `Vector3` | X / Y / Z numeric inputs | `{ "x", "y", "z" }` | Serialised as a Unity `Vector3` object. |

## Options Sources & Shared JSON Enums

Dropdown and dropdown-list fields can pull their entries from either a **built-in live source** or a **shared JSON enum** via `OptionsSource`.

### Built-In Sources

| `OptionsSource` | Provides | GUID-tracked? |
| --- | --- | --- |
| `Regions` | Normal Region nodes in the current contract | Yes |
| `Chunks` | Chunks in the current contract | Yes |
| `LanceSpawners` | Lance spawner nodes in the current contract | Yes |
| `Dialogues` | Dialogue nodes in the current contract | Yes |
| `AutoCompleteDialogues` | `Default autocomplete dialogue` (`""`) plus Simple Dialogue nodes in the current contract | Yes |
| `DialogueSequences` | Dialogue Sequence nodes in the current contract | Yes |
| `Objectives` | Objective nodes in the current contract | Yes |
| `ContractObjectives` | Global Contract Objective entries in the current contract | Yes |
| `TimerObjectives` | Timer Objective nodes in the current contract | Yes |
| `OccupyRegionObjectives` | Occupy Region Objective nodes in the current contract | Yes |
| `DropshipLandingSpots` | Dropship Landing Spot nodes in the current contract | Yes |
| `Routes` | Route nodes in the current contract | Yes |
| `AllNodes` | All GUID-bearing nodes in the current contract | Yes |
| `Triggers` | Trigger message names loaded in Designer | No |
| `TriggerMessageFields` | Scalar property/field names on the parent Trigger's `TriggerOn` message (Conditionals only) | No |
| `Teams` | Mission Control `Teams` enum values | No |
| `TeamsWithAny` | All `Teams` enum values plus `"Any"` | No |
| `BehaviourTrees` | BattleTech `BehaviorTreeIDEnum` values (excluding unused internal trees) | No |
| `ChunkStatuses` | Selectable chunk status names | No |
| `ObjectiveStatuses` | Objective status names | No |
| `ObjectiveConditionalEvaluationStatuses` | Objective evaluation status names | No |
| `Scopes` | Mission Control `Scope` enum values | No |
| `DataTypes` | Mission Control `DataType` enum values | No |
| `EvaluateOperations` | Mission Control `EvaluateOperation` enum values | No |
| `ExistsOperations` | Mission Control `ExistsOperation` enum values | No |
| `Operators` | Numeric/value comparison operators (`Equal`, `NotEqual`, `LessThan`, `GreaterThan`, `LessThanOrEqual`, `GreaterThanOrEqual`) | No |
| `TimerStatuses` | Timer status names (`Running`, `NotRunning`) | No |
| `DurationTypes` | BattleTech `DurationType` enum values | No |

GUID-backed sources display entries as `<Name> | <ShortGuid>` in the dropdown while saving the full GUID string to JSON. Designer automatically tracks those GUIDs for reference checks and `ReplaceGUID` operations whenever the field is active (`VisibleWhen` evaluates to `true`).

### Shared JSON Enums

To avoid repeating the same dropdown lists across multiple Results, put shared enums in any `*.json` file under `Designer/data/DesignerItems/Enums/`. Each top-level property defines an enum name that can be referenced directly by `OptionsSource`:

```json
{
  "TagOperation": [
    "Add",
    "Remove"
  ],
  "EventUnitRole": [
    "AffectedUnit",
    "ActingUnit"
  ],
  "MechTargetType": [
    "TriggeringUnit",
    "Region",
    "EncounterTags",
    "Team",
    "MechDefId"
  ]
}
```

Entries in a JSON enum array can be plain strings or `{ "Label": "...", "Value": "..." }` objects. Enum names must not collide with built-in `OptionsSource` names. Numeric enum indices in hand-edited contract JSON (such as `0` or `1`) are accepted on load and normalised to their canonical string names on save.

## Conditional Visibility & State

Use `VisibleWhen` and `InteractableWhen` to show, hide or disable rows dynamically as the user edits other fields. The Inspector layout reflows immediately when a condition changes, and values stored in hidden fields are preserved in memory while you switch modes during an editing session. When you save to JSONC, fields whose `VisibleWhen` evaluates to `false` are omitted so the saved contract only includes fields relevant to the active mode (set `"AlwaysSerialise": true` on a field if it must always be written regardless of visibility).

### Condition Operators

| Operator | Value type | Matches when... |
| --- | --- | --- |
| `Field` | `string` | Name (`Key`) of the field to inspect (`Name`, `Type` and `Description` are also readable). |
| `Equals` | any | Field value equals the given value (case-insensitive for strings). |
| `NotEquals` | any | Field value does not equal the given value. |
| `In` | array | Field value matches at least one item in the array. |
| `NotIn` | array | Field value matches none of the items in the array. |
| `IsEmpty` | `boolean` | `true` if string is empty/null or list has 0 items; `false` otherwise. |
| `All` | condition array | Every nested condition matches (logical AND). |
| `Any` | condition array | At least one nested condition matches (logical OR). |

Examples:

```json
"VisibleWhen": { "Field": "TargetType", "Equals": "Region" }
```

```json
"VisibleWhen": { "Field": "TargetType", "In": ["Region", "EncounterTags", "Team"] }
```

```json
"VisibleWhen": {
  "All": [
    { "Field": "UseCustomTeam", "Equals": true },
    { "Field": "TargetTags", "IsEmpty": false }
  ]
}
```

### Inferring Omitted Fields

If you add a mode selector later (or want hand-written JSON builds to omit a redundant field), `InferWhenOmitted` lets you deduce a field's value from other present fields on load. Rules are checked top to bottom; the first matching rule wins.

```json
"InferWhenOmitted": [
  {
    "Value": "MechDefId",
    "When": {
      "All": [
        { "Field": "MechDefId", "IsEmpty": false },
        { "Field": "TargetTags", "IsEmpty": true }
      ]
    }
  },
  {
    "Value": "Region",
    "When": {
      "All": [
        { "Field": "Region", "IsEmpty": false },
        { "Field": "TargetTags", "IsEmpty": true }
      ]
    }
  }
]
```

## Round-Tripping, Legacy Fields & Validation

- **Unknown JSON properties are preserved**: Any property present in a loaded contract build that is not declared in `Fields` (or `LegacyJsonProperties`) is stored in `ExtraProperties` and written back unchanged on save.
- **Migrating renamed properties**: List old JSON keys in `LegacyJsonProperties` (for example, `"LegacyJsonProperties": ["Tag"]` on a `Tags` field). Designer reads and merges the old value on load and consumes the old key so the saved contract upgrades cleanly to the new schema.
- **Startup validation**: Designer validates every data-driven `info.json` at load time and logs clear errors or warnings to its log file for duplicate keys, duplicate `JsonProperty` mappings, unrecognised field `Type` values, unknown `OptionsSource` names, invalid `Default` values and broken condition field references.
- **Help tooltips**: Add an entry in `Help` for `Name`, `Type`, `Description` (when `IncludeStandardHeader` is `true`) and every field's `Key` (or `TooltipKey`). Keep the help text in sync with the corresponding page in the Reference docs.

## Complete Example

Here is the full `Designer/data/DesignerItems/Results/Trigger/MechTags/info.json` used by Designer:

```json
{
  "Type": "MechTags",
  "ContextMenu": {
    "Menu": "DataResultContextMenu",
    "Label": "Mech Tags"
  },
  "Fields": [
    {
      "Key": "TargetType",
      "Label": "Target Type",
      "Type": "Dropdown",
      "Default": "EncounterTags",
      "OptionsSource": "MechTargetType",
      "OnInvalid": "Reject",
      "InferWhenOmitted": [
        {
          "Value": "MechDefId",
          "When": {
            "All": [
              { "Field": "MechDefId", "IsEmpty": false },
              { "Field": "TargetTags", "IsEmpty": true }
            ]
          }
        },
        {
          "Value": "Region",
          "When": {
            "All": [
              { "Field": "Region", "IsEmpty": false },
              { "Field": "TargetTags", "IsEmpty": true }
            ]
          }
        }
      ]
    },
    {
      "Key": "EventUnitRole",
      "Label": "Event Unit Role",
      "Type": "Dropdown",
      "Default": "AffectedUnit",
      "OptionsSource": "EventUnitRole",
      "VisibleWhen": { "Field": "TargetType", "Equals": "TriggeringUnit" }
    },
    {
      "Key": "Region",
      "JsonProperty": "RegionGuid",
      "Label": "Region",
      "Type": "Dropdown",
      "OptionsSource": "Regions",
      "VisibleWhen": { "Field": "TargetType", "Equals": "Region" }
    },
    {
      "Key": "Team",
      "Label": "Team",
      "Type": "Dropdown",
      "Default": "Player1",
      "BlankTo": "Any",
      "OnInvalid": "Keep",
      "OptionsSource": "TeamsWithAny",
      "VisibleWhen": { "Field": "TargetType", "In": ["Region", "Team"] }
    },
    {
      "Key": "TargetTags",
      "Label": "Target Tags",
      "Type": "TagList",
      "Placeholder": "Enter tag...",
      "VisibleWhen": { "Field": "TargetType", "Equals": "EncounterTags" }
    },
    {
      "Key": "MechDefId",
      "Label": "Mech Def ID",
      "Type": "StringInput",
      "Placeholder": "e.g. mechdef_atlas_AS7-D",
      "VisibleWhen": { "Field": "TargetType", "Equals": "MechDefId" }
    },
    {
      "Key": "AliveOnly",
      "Label": "Alive Only",
      "Type": "BoolToggle",
      "Default": true,
      "VisibleWhen": { "Field": "TargetType", "In": ["Region", "EncounterTags", "Team"] }
    },
    {
      "Key": "Operation",
      "Label": "Operation",
      "Type": "Dropdown",
      "Default": "Add",
      "OptionsSource": "TagOperation",
      "OnInvalid": "Reject"
    },
    {
      "Key": "Tags",
      "Label": "Tags",
      "Type": "TagList",
      "Placeholder": "Enter tag..."
    }
  ],
  "Help": {
    "Name": "Name of the MechTags result that will help the modder identify the result.",
    "Type": "The MechTags result adds or removes one or more Mech tags on Mechs selected by the triggering event, a Region, unit encounter tags, a Team, or a specific MechDef ID. Vehicles, turrets, and buildings are skipped.",
    "Description": "Designer tips to help understand and follow the contract type logic. This is only designer help and is not used in the contract type.",
    "TargetType": "How Mechs are selected: TriggeringUnit targets the Mech from the trigger event; Region targets Mechs currently inside the chosen Region; EncounterTags targets Mechs matching Target Tags; Team targets all Mechs on a Team; MechDefId targets a specific MechDef ID in combat and the SimGame mech bay.",
    "EventUnitRole": "Which unit from the triggering event to use when Target Type is TriggeringUnit. AffectedUnit uses the unit the event happened to (such as the victim, target, or ejected unit); ActingUnit uses the unit that caused the event (such as the killer, attacker, or spotter). Single-actor events such as region entry/exit, move end, and pilot damage always resolve that actor.",
    "Region": "The Region to check for Mechs when Target Type is Region.",
    "Team": "Team filter used when Target Type is Region or Team. Choose Any to include Mechs from every team.",
    "TargetTags": "Encounter tags used to find Mechs in combat when Target Type is EncounterTags. A Mech must have all of these tags to be updated.",
    "MechDefId": "MechDef ID (for example, mechdef_atlas_AS7-D) to update when Target Type is MechDefId. Updates matching Mechs in combat as well as SimGame active Mechs.",
    "AliveOnly": "When on, dead Mechs are skipped when selecting by Region, EncounterTags, or Team.",
    "Operation": "Add adds the tags to each Mech's tags. Remove removes them.",
    "Tags": "One or more Mech tags to add or remove."
  }
}
```
