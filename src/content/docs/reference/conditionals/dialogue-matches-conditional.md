---
title: "Dialogue Matches Conditional"
sidebar:
  label: "Dialogue Matches"
audit: checked
---

The `DialogueMatches` conditional (using vanilla BattleTech's `DialogueMatchesConditional`) checks whether the incoming dialogue message came from the specified `Dialogue` node GUID. It is commonly paired with `TriggerOn: "OnDialogueComplete"`.

Both `"DialogueMatches"` and the legacy name `"DialogueMatchesConditional"` are accepted.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DialogueMatches` | Conditional type identifier. |
| `DialogueGuid` | true | `""` | Encounter GUID of the `Dialogue` node to match. |

## Example

```json
"Conditionals": [
  {
    "Type": "DialogueMatches",
    "DialogueGuid": "4ef16b5e-1486-4399-8835-b81026b22cac"
  }
]
```
