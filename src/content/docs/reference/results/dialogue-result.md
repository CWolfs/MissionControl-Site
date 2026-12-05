---
title: "Dialogue Result"
sidebar:
  label: "Dialogue"
audit: checked
---

The `Dialogue` result (using vanilla BattleTech's `DialogResult`) triggers a `Dialogue` node (or `DialogueSequence` node) in combat.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `Dialogue` | Result type identifier. |
| `DialogueGuid` | Conditional | `null` | Encounter GUID of a `Dialogue` node (`Simple` or `Decision`) to play. |
| `DialogueSequenceGuid` | Conditional | `null` | Optional encounter GUID of a `DialogueSequence` node to play instead (see also [`DialogueSequence`](/reference/results/dialogue-sequence-result/)). |
| `IsInterrupt` | false | `true` | When `true`, pauses gameplay while the dialogue plays as an interrupt. When `false`, plays asynchronously on the side of the screen. |

## Example

```json
{
  "Type": "Dialogue",
  "DialogueGuid": "4ef16b5e-1486-4399-8835-b81026b22cac",
  "IsInterrupt": true
}
```
