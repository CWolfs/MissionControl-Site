---
title: "Dialogue"
description: "Set up Simple, Decision and Sequence dialogue nodes in Designer, wire them to Contract Overrides, and use dynamic casts and interpolation."
sidebar:
  order: 4
---

In BattleTech and Designer, dialogue is split into two halves:

- **Designer (contract type build)** defines the **Dialogue Nodes** - their GUIDs, when they fire, whether they interrupt combat or play asynchronously, branching decision buttons and sequences.
- **Contract Override JSON (`dialogueList`)** holds the written lines (`words`), speaker cast (`selectedCastDefId`), emotes, audio and camera focus, matched by `dialogue.EncounterObjectGuid`.

## Standard Mission Dialogues (Template)

BattleTech expects three hardcoded dialogue GUIDs for mission start, victory and defeat. To add them in one click:

1. Right-click **Chunks** -> **Create From Template...** -> **Default Dialogue**.
2. Designer creates `Chunk_DefaultDialogue` with:
   - `Dialogue_MissionStart` (`73df8d9c-a274-48fd-98c9-2bd0d7860e83`)
   - `Dialogue_MissionSuccess` (`4011a4c3-cba2-4d22-b2b3-3b19a3297ab9`)
   - `Dialogue_MissionFailure` (`d3d33d95-9ed7-4686-b9eb-954ebe51cc02`)

## Three Dialogue Node Types

Right-click any Chunk -> **Create New Node...** -> **Dialogue...** to add one of three subtypes:

### 1. Simple (`Dialogue` / `Simple`)

Standard one-way dialogue node (one or more sequential lines defined in the contract override's `dialogueContent` array):

- **`Guid`**: Links to `dialogueList` in your contract override JSON.
- **`Trigger`**: Optional message name to fire automatically without needing a separate Trigger (leave blank when firing from a `Dialogue` Trigger Result, Chunk `OnActiveExecute`, or `Sequence` node).
- **`ShowOnlyOnce`**: Prevents the dialogue from playing more than once.
- **`ShowGizmoHint` / `PositionHint`**: Optional visual marker in Designer's 3D viewport for organisation only (does not control the in-game camera).

### 2. Decision (`Dialogue` / `Decision`)

Displays an in-combat prompt (`dialogueContent[0]` from your contract override) with clickable **Response** buttons (1 to 10 options):

1. Designer creates the first `DialogueResponse` automatically; right-click the `Decision` node -> **Create New Response** to add more (drag-reorderable in **Structure**).
2. Select each `DialogueResponse` in **Structure** to configure:
   - **`ResponseText`**: The button label shown to the player.
   - **`Conditionals` + `SucceedOn` (`All` / `Any`)**: Optional visibility rules - leave empty to always show the option, or add conditionals (such as `EvaluateTag`, `TonnageByTag` or `ObjectiveStatus`) so the choice only appears when conditions are met.
   - **Child Results**: Right-click the `DialogueResponse` -> **Create New Result...** to run any Trigger Results (such as `SetRelationship`, `SetTag`, `SetStatus` or `Artillery`) when the player chooses that option.
   - **Chaining (`NextDialogueType`)**:
     - `Default` - finishes normally after the option runs.
     - `Direct` - immediately triggers another Dialogue node selected in `NextDialogue`.
     - `ByIndex` - jumps to a specific 0-based entry inside the decision dialogue's own `dialogueContent` array.

*(Decision dialogues require a SimGame `Simulation` context and are skipped in Skirmish.)*

### 3. Sequence (`Dialogue` / `Sequence`)

Plays an ordered list of existing `Dialogue` nodes back to back:

- Add the target dialogue nodes to **`Dialogues`** (`DialogueGuids`) in the Inspector and set **`IsInterrupt`**.
- Trigger the sequence with a [`DialogueSequence`](/reference/results/dialogue-sequence-result/) Trigger Result (and optionally listen for `OnDialogueSequenceComplete` with the `DialogueSequenceMatches` conditional).

## Playing Dialogues & Interrupt vs Async (`IsInterrupt`)

You can trigger dialogues in four ways:

1. **[`Dialogue`](/reference/results/dialogue-result/) Trigger Result** - picks a `DialogueGuid` and **`IsInterrupt`** (`true` by default).
2. **Chunk `OnActiveExecute` -> `Dialogue`** - plays once the first time the chunk becomes `Active`, with its own **`IsInterrupt`** toggle.
3. **[`DialogueSequence`](/reference/results/dialogue-sequence-result/) Trigger Result** - plays a `Sequence` node using the sequence's `IsInterrupt` flag.
4. **Simple node's `Trigger` field** - auto-plays when that message fires.

- **`IsInterrupt = true`** pauses combat and takes over the camera (classic briefing/cutscene dialogue).
- **`IsInterrupt = false`** plays **asynchronously** in the side dialogue panel on the left of the screen while combat continues uninterrupted. In Mission Control v1.6.0, async dialogues have full support for vanilla interpolation, Mission Control dynamic casts, dead-speaker rebinding and skip rules.

## Matching Contract Overrides, Dynamic Casts & Interpolation

When you click **Export Template**, Designer generates one `dialogueList` entry per Dialogue node (matching `dialogue.EncounterObjectGuid` to the node's `Guid`), and if `GenerateCameraFocusHelperList` is enabled, also writes `cameraFocusHelperList` so you can easily copy node GUIDs into `cameraFocusGuid`.

Inside your contract override's `dialogueContent` entries, you can use Mission Control's dynamic `selectedCastDefId` speakers in addition to standard `castDef_*` IDs:

| `selectedCastDefId` | Resolves to |
| --- | --- |
| `castDef_Commander` | The player's Commander (falls back to `castDef_DariusDefault` in Skirmish or if dead). |
| `castDef_TeamPilot_Random` | A random surviving pilot from the player's lance. |
| `castDef_TeamPilot_Random_<Key>` | Binds consistently to a unique player pilot for the whole contract (for example `_1`, `_2`), automatically rebinding to another surviving pilot or Darius if that pilot dies. |
| `castDef_TeamPilot_Position_<N>` | The pilot in 1-based player lance slot `N`. |

For the full dynamic cast and `{MC....}` / `[MC....]` text interpolation syntax, see the [Dialogue System guide](/mission-control/features/dialogue-system/) and [Dialogue Node Reference](/reference/nodes/dialogue/).
