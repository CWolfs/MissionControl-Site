---
title: "Who Killed Conditional"
sidebar:
  label: "Who Killed"
audit: checked
---

The `WhoKilled` conditional (using vanilla BattleTech's `WhoKilliedConditional`) checks whether the attacker responsible for a destruction event carried all of the specified `KillingUnitTags`. Pair it with `TriggerOn: "OnUnitDestroyed"`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `WhoKilled` | Conditional type identifier. |
| `KillingUnitTags` | false | `[]` | Encounter tags required on the unit that scored the kill for the conditional to pass. |

## Example

```json
"Conditionals": [
  {
    "Type": "WhoKilled",
    "KillingUnitTags": [
      "player_lance"
    ]
  }
]
```
