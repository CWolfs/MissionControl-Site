---
title: "Show Objective Result"
sidebar:
  label: "Show Objective"
audit: checked
---

The `ShowObjectiveResult` is an internal Mission Control runtime result (used by Additional Lances when `ShowObjectiveOnLanceDetected` reveals a hidden lance objective) that sets `displayToUser = true` and shows an objective or contract objective in the HUD.

:::note[Internal runtime result]
This result is not exposed by `ResultsBuilder` for direct use in contract type build JSON files.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `ObjectiveGuid` | `string` | Encounter GUID of the `ObjectiveGameLogic` or `ContractObjectiveGameLogic` to reveal. |
| `IsContractObjective` | `bool` | When `true`, looks up and activates a `ContractObjectiveGameLogic`; when `false` (default), reveals a standard `ObjectiveGameLogic`. |
