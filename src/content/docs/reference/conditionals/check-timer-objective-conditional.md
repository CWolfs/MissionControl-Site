---
title: "Check Timer Objective Conditional"
sidebar:
  label: "Check Timer Objective"
audit: checked
---

The `CheckTimerObjective` conditional (using vanilla BattleTech's `CheckTimerObjectiveConditional`) checks whether a `Timer` objective has a specific remaining duration (`isDurationRemaining`).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `CheckTimerObjective` | Conditional type identifier. |
| `ObjectiveGuid` | true | `""` | Encounter GUID of the `Timer` objective to inspect. |
| `DurationRemaining` | true | `0` | Remaining rounds or phases to match against the timer's current count. |

## Example

```json
"Conditionals": [
  {
    "Type": "CheckTimerObjective",
    "ObjectiveGuid": "22334455-6677-4888-9999-aaaabbbbcccc",
    "DurationRemaining": 1
  }
]
```
