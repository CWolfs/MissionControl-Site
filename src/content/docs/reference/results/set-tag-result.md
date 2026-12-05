---
title: "Set Tag Result"
sidebar:
  label: "Set Tag"
audit: checked
---

The `SetTag` result adds or removes a tag in a BattleTech or Mission Control tag set.

Tags stored in the `Encounter` scope persist across mid-combat save/reload and exist only for the current contract. Tags in `Company`, `Commander`, `System` or `Flashpoint` scopes persist into the SimGame (if a campaign/career is active; in Skirmish those scopes are safely ignored).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetTag` | Result type identifier. |
| `Scope` | true | `""` | Target tag scope: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter`. |
| `Operation` | true | `""` | Action to perform: `Add` or `Remove`. |
| `Tag` | true | `""` | Exact tag string to add or remove. |

## Example

```json
{
  "Type": "SetTag",
  "Scope": "Company",
  "Operation": "Add",
  "Tag": "dc_choice_e1_sided_with_kraken"
}
```
