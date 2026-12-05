---
title: "Complete Objective Result"
sidebar:
  label: "Complete Objective"
audit: checked
---

The `CompleteObjective` result (using vanilla BattleTech's `CompleteObjectiveResult`) completes a specified objective, marking it as either `Succeed` or `Failed`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `CompleteObjective` | Result type identifier. |
| `ObjectiveGuid` | true | `""` | Encounter GUID of the objective to complete. |
| `CompletionType` | false | `Succeed` | Completion outcome to apply: `Succeed` or `Failed`. |

## Example

```json
{
  "Type": "CompleteObjective",
  "ObjectiveGuid": "67b973aa-d770-4be7-bfee-36b516bc4699",
  "CompletionType": "Succeed"
}
```
