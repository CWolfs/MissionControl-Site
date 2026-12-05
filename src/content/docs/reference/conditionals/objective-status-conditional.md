---
title: "Objective Status Conditional"
sidebar:
  label: "Objective Status"
audit: checked
---

The `ObjectiveStatus` conditional (using vanilla BattleTech's `ObjectiveStatusConditional`) checks a single objective by GUID against an expected status and succeeds when they match.

To check multiple objectives in a single conditional, see [`ObjectiveStatuses`](/reference/conditionals/objective-statuses-conditional/). Both `"ObjectiveStatus"` and the legacy name `"ObjectiveStatusConditional"` are accepted.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `ObjectiveStatus` | Conditional type identifier. |
| `Guid` | true | `""` | Encounter GUID of the objective to check. |
| `Status` | true | `""` | Expected objective status: `InProgress`, `Complete`, `Success`, `Failed` or `NotInProgress`. |

## Example

```json
"Conditionals": [
  {
    "Type": "ObjectiveStatus",
    "Guid": "786166e2-22ea-45c1-9786-68df31958bd8",
    "Status": "Success"
  }
]
```
