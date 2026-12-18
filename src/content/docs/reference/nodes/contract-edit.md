---
title: "Contract Edit"
audit: checked
---
The `ContractEdit` node modifies the active contract's `ContractOverride` data during combat. Execute it at the desired point in a contract using an [`ExecuteGameLogic`](/reference/results/execute-game-logic-result/) Trigger Result targeting the node's `Guid`.

## SwapTeamFactions

Swaps the faction and team leader cast between any two teams on the active `ContractOverride`, updates the live contract's team factions, and re-runs MadLibs interpolation immediately - affecting both subsequent in-combat dialogue and post-mission results (such as Employer vs Target reputation and payout).

| Property    | Required | Default            | Details                                                                                                              |
| ----------- | -------- | ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `Name`      | true     | -                  | Name of the node used for the Unity game object.                                                                     |
| `Type`      | true     | `ContractEdit`     | Type of node.                                                                                                        |
| `SubType`   | true     | `SwapTeamFactions` | Subtype of node.                                                                                                     |
| `Guid`      | false    | Generated UUIDv4   | Fixed [UUIDv4](https://www.uuidgenerator.net/) so an `ExecuteGameLogic` Result can reference this node via `EncounterGuid`. |
| `TeamGuid1` | true     | -                  | Team GUID of the first team to swap (supports `Player1`, `Player2`, `Employer`, `EmployersAlly`, `Target`, `TargetAlly`, `NeutralToAll`, `HostileToAll`). |
| `TeamGuid2` | true     | -                  | Team GUID of the second team to swap.                                                                                |

```json
{
  "Name": "Swap_EmployerAndTarget",
  "Type": "ContractEdit",
  "SubType": "SwapTeamFactions",
  "Guid": "9d4e7f12-3b2a-4c88-9012-abcdef123456",
  "TeamGuid1": "ecc8d4f2-74b4-465d-adf6-84445e5dfc230",
  "TeamGuid2": "be77cadd-e245-4240-a93e-b99cc98902a5"
}
```
