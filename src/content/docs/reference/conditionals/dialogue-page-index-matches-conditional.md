---
title: "Dialogue Page Index Matches Conditional"
sidebar:
  label: "Dialogue Page Index Matches"
audit: checked
---

The `DialoguePageIndexMatches` conditional (using vanilla BattleTech's `DialoguePageIndexMatchesConditional`) checks that a dialogue event came from a specific `Dialogue` node and matches a specific zero-based page (`conversationIndex`).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DialoguePageIndexMatches` | Conditional type identifier. |
| `DialogueGuid` | true | `""` | Encounter GUID of the `Dialogue` node to match. |
| `PageIndex` | true | `0` | Zero-based index of the dialogue page (`0` is the first line/page). |

## Example

```json
"Conditionals": [
  {
    "Type": "DialoguePageIndexMatches",
    "DialogueGuid": "4ef16b5e-1486-4399-8835-b81026b22cac",
    "PageIndex": 2
  }
]
```
