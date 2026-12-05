---
title: "Swap Teams Result"
sidebar:
  label: "Swap Teams"
audit: checked
---

The `SwapTeams` result swaps the factions assigned to two teams in the current contract (`TeamUtils.SwapTeamFactions`).

For example, swapping `Employer` and `Target` switches which faction is treated as your employer and which is treated as your target on the post-mission results screen (reputation and contract resolution).

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SwapTeams` | Result type identifier. |
| `Team1Guid` | true | `""` | Team GUID of the first team to swap. |
| `Team2Guid` | true | `""` | Team GUID of the second team to swap. |

## Example

```json
{
  "Type": "SwapTeams",
  "Team1Guid": "ecc8d4f2-74b4-465d-adf6-84445e5dfc230",
  "Team2Guid": "be77cadd-e245-4240-a93e-b99cc98902a5"
}
```
