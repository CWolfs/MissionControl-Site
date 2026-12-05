---
title: "Dialogue Sequence Matches Conditional"
sidebar:
  label: "Dialogue Sequence Matches"
audit: checked
---

The `DialogueSequenceMatches` conditional (using vanilla BattleTech's `DialogueSequenceMatchesConditional`) checks that a dialogue sequence event (such as `OnDialogueComplete` for a sequence) matches a specific `DialogueSequence` node GUID.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DialogueSequenceMatches` | Conditional type identifier. |
| `DialogueSequenceGuid` | true | `""` | Encounter GUID of the `DialogueSequence` node to match. |

## Example

```json
"Conditionals": [
  {
    "Type": "DialogueSequenceMatches",
    "DialogueSequenceGuid": "a2b3c4d5-6789-4abc-9def-0123456789ab"
  }
]
```
