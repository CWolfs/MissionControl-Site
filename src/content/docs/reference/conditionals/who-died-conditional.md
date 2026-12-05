---
title: "Who Died Conditional"
sidebar:
  label: "Who Died"
audit: checked
---

The `WhoDied` conditional (using vanilla BattleTech's `WhoDiedConditional`) checks whether the unit or building destroyed in a death event carried all of the specified `KilledUnitTags`. Pair it with `TriggerOn: "OnUnitDestroyed"`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `WhoDied` | Conditional type identifier. |
| `KilledUnitTags` | false | `[]` | Encounter tags required on the destroyed unit or building for the conditional to pass. |

## Example

```json
"Conditionals": [
  {
    "Type": "WhoDied",
    "KilledUnitTags": [
      "boss_commander"
    ]
  }
]
```
