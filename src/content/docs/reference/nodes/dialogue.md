---
title: "Dialogue"
audit: checked
---
The `Dialogue` node creates in-combat dialogue logic linked by `Guid` to written dialogue entries in a contract override JSON (`dialogueList`).

Dialogue nodes can be played via:

- A [`Dialogue`](/reference/results/dialogue-result/) or [`DialogueSequence`](/reference/results/dialogue-sequence-result/) Trigger Result
- A Chunk's `OnActiveExecute` (`Dialogue`) when the chunk first activates
- A `Simple` dialogue node's own `Trigger` property

Both interrupt dialogues (`IsInterrupt: true`, pausing combat and taking over the camera) and asynchronous side-panel dialogues (`IsInterrupt: false`) support vanilla and Mission Control dynamic cast/text interpolation in v1.6.0.

## Simple

Creates a standard dialogue node linked to `dialogueList` in the contract override JSON.

| Property       | Required | Default    | Details                                                                                                              |
| -------------- | -------- | ---------- | -------------------------------------------------------------------------------------------------------------------- |
| `Name`         | true     | -          | Name of the node used for the Unity game object.                                                                     |
| `Type`         | true     | `Dialogue` | Type of node.                                                                                                        |
| `SubType`      | true     | `Simple`   | Subtype of node.                                                                                                     |
| `Guid`         | true     | -          | [UUIDv4](https://www.uuidgenerator.net/) matching `dialogue.EncounterObjectGuid` in the contract override JSON.      |
| `Trigger`      | false    | -          | Optional `MessageCenterMessageType` or MC `MessageTypes` name (for example `OnEncounterBegin`) to play automatically. |
| `ShowOnlyOnce` | false    | `false`    | When `true`, prevents this dialogue from playing more than once.                                                     |

```json
{
  "Name": "Dialogue_First_Point_Of_Interest",
  "Type": "Dialogue",
  "SubType": "Simple",
  "Guid": "e0ca3227-ffbf-4088-a261-3d4e9ab7d4c5",
  "Trigger": "OnEncounterBegin",
  "ShowOnlyOnce": true
}
```

## Decision

Creates an interactive in-combat decision dialogue (`DialogueDecisionGameLogic`) that displays response buttons for the player to pick from. Each option can have `Conditionals` to control whether it appears, `Results` to execute when chosen, and an optional follow-up dialogue or content index jump.

:::note
Decision dialogues display `dialogueContent[0]` with the filtered response options and require a SimGame `Simulation` context (they are skipped in Skirmish). On completion, `DialogComplete` is published with the decision node's `Guid` before triggering any `NextDialogueGuid`.
:::

| Property       | Required | Default    | Details                                                                                                         |
| -------------- | -------- | ---------- | --------------------------------------------------------------------------------------------------------------- |
| `Name`         | true     | -          | Name of the node used for the Unity game object.                                                                |
| `Type`         | true     | `Dialogue` | Type of node.                                                                                                   |
| `SubType`      | true     | `Decision` | Subtype of node.                                                                                                |
| `Guid`         | true     | -          | [UUIDv4](https://www.uuidgenerator.net/) matching the dialogue override in the contract JSON.                   |
| `ShowOnlyOnce` | false    | `false`    | Stored in JSON for parity with `Simple` (note: currently not forwarded to `DialogueDecisionGameLogic`).          |
| `Options`      | true     | -          | Array of player response options (see below).                                                                   |

### `Options` Entry Properties

| Property           | Required | Default | Details                                                                                                                               |
| ------------------ | -------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `Text`             | true     | -       | Button label shown to the player.                                                                                                     |
| `Conditionals`     | false    | `null`  | Optional array of Conditionals. If omitted/empty or passing according to `SucceedOn`, the response button is shown.                   |
| `SucceedOn`        | false    | `"All"` | How multiple option `Conditionals` are combined (`"All"`, `"Any"`, or `"None"`).                                                      |
| `Results`          | false    | `[]`    | Array of Trigger Results executed when the player selects this response.                                                              |
| `NextDialogueGuid` | false    | `null`  | Optional GUID of another `Dialogue` node to trigger immediately after this option completes (takes priority over `NextContentIndex`). |
| `NextContentIndex` | false    | `-1`    | 0-based index within the decision dialogue's own `dialogueContent` array to jump to (`-1` closes normally; ignored if `NextDialogueGuid` is set). |

```json
{
  "Name": "Dialogue_SurrenderChoice",
  "Type": "Dialogue",
  "SubType": "Decision",
  "Guid": "a4c1d902-71c8-4f4e-9a88-112233445566",
  "Options": [
    {
      "Text": "Accept their terms",
      "SucceedOn": "All",
      "Conditionals": [],
      "Results": [
        {
          "Type": "SetRelationship",
          "Teams": ["Target"],
          "TargetTeam": "Player1",
          "Relationship": "FRIENDLY"
        }
      ],
      "NextDialogueGuid": "b5d2e013-82d9-4f5f-8b99-223344556677"
    },
    {
      "Text": "Open fire",
      "Results": [],
      "NextContentIndex": -1
    }
  ]
}
```

## Sequence

Creates a `DialogueSequenceGameLogic` node that plays a list of existing `Dialogue` nodes one after another in order. Trigger it using the [`DialogueSequence`](/reference/results/dialogue-sequence-result/) Result.

| Property        | Required | Default    | Details                                                                                   |
| --------------- | -------- | ---------- | ----------------------------------------------------------------------------------------- |
| `Name`          | true     | -          | Name of the node used for the Unity game object.                                          |
| `Type`          | true     | `Dialogue` | Type of node.                                                                             |
| `SubType`       | true     | `Sequence` | Subtype of node.                                                                          |
| `Guid`          | true     | -          | [UUIDv4](https://www.uuidgenerator.net/) referenced by a `DialogueSequence` Result.       |
| `IsInterrupt`   | false    | `true`     | When `true`, interrupts combat and moves the camera; when `false`, plays asynchronously in the side panel. |
| `DialogueGuids` | true     | -          | Ordered array of `Dialogue` node GUIDs to play sequentially.                              |

```json
{
  "Name": "DialogueSequence_Briefing",
  "Type": "Dialogue",
  "SubType": "Sequence",
  "Guid": "c6e3f124-93ea-4060-9caa-334455667788",
  "IsInterrupt": false,
  "DialogueGuids": [
    "e0ca3227-ffbf-4088-a261-3d4e9ab7d4c5",
    "f1db4338-00ca-4199-b372-4e5f0bc8e5d6"
  ]
}
```
