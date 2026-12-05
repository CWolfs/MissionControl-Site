---
title: "Evaluate Tag Conditional"
sidebar:
  label: "Evaluate Tag"
audit: checked
---

The `EvaluateTag` conditional checks whether a specific tag is present or absent in a BattleTech or Mission Control tag set.

If the requested `Scope` is unavailable (for example `Company` or `Flashpoint` in Skirmish), the conditional returns `false`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `EvaluateTag` | Conditional type identifier. |
| `Scope` | true | `""` | Tag scope to query: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter` (Mission Control's per-contract tag store, persisted in mid-combat saves). |
| `Operation` | true | `""` | Check to perform: `IsSet` (passes if the tag is present) or `NotSet` (passes if the tag is absent). |
| `Tag` | true | `""` | Exact tag string to check. |

## Example

```json
"Conditionals": [
  {
    "Type": "EvaluateTag",
    "Scope": "Company",
    "Operation": "IsSet",
    "Tag": "dc_choice_b1_decrypted_capellan_data"
  }
]
```
