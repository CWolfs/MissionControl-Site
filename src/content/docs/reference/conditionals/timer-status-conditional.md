---
title: "Timer Status Conditional"
sidebar:
  label: "Timer Status"
audit: checked
---

The `TimerStatus` conditional (using vanilla BattleTech's `TimerStatusConditional`) checks whether a `Timer` objective is currently running or not running.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `TimerStatus` | Conditional type identifier. |
| `ObjectiveGuid` | true | `""` | Encounter GUID of the `Timer` objective to inspect. |
| `TimerStatus` | true | `""` | Expected timer state (`TimerStatusType`): `Running` or `NotRunning`. |

## Example

```json
"Conditionals": [
  {
    "Type": "TimerStatus",
    "ObjectiveGuid": "22334455-6677-4888-9999-aaaabbbbcccc",
    "TimerStatus": "Running"
  }
]
```
