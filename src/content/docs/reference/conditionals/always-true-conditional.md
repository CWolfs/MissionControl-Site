---
title: "Always True Conditional"
sidebar:
  label: "Always True"
audit: checked
---

The `AlwaysTrue` conditional (using vanilla BattleTech's `AlwaysTrueConditional`) always evaluates to `true`. Use it when you want a trigger to fire its results unconditionally as soon as its `TriggerOn` message arrives.

Both `"AlwaysTrue"` and the legacy name `"AlwaysTrueConditional"` are accepted.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `AlwaysTrue` | Conditional type identifier. |

## Example

```json
"Conditionals": [
  {
    "Type": "AlwaysTrue"
  }
]
```
