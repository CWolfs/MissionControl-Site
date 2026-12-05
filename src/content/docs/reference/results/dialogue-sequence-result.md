---
title: "Dialogue Sequence Result"
sidebar:
  label: "Dialogue Sequence"
audit: checked
---

The `DialogueSequence` result (using vanilla BattleTech's `DialogResult`) triggers a `DialogueSequence` node so its child dialogues play one after another in order.

You can also trigger a sequence using [`Dialogue`](/reference/results/dialogue-result/) with `DialogueSequenceGuid` if you need to control `IsInterrupt`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DialogueSequence` | Result type identifier. |
| `DialogueSequenceGuid` | true | `""` | Encounter GUID of the `DialogueSequence` node to play. |

## Example

```json
{
  "Type": "DialogueSequence",
  "DialogueSequenceGuid": "a2b3c4d5-6789-4abc-9def-0123456789ab"
}
```
