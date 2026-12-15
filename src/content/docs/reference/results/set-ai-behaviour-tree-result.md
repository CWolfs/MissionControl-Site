---
title: "Set AI Behaviour Tree Result"
sidebar:
  label: "Set AI Behaviour Tree"
audit: checked
---

The `SetAIBehaviourTree` result issues a `SetBehaviorTreeAIOrder` at runtime to switch a team, lance or individual unit onto a specific BattleTech AI behaviour tree.

To assign a behaviour tree when a lance spawns instead of mid-combat, you can also attach a `SetBehaviourTree` AI order directly to the lance spawner node.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetAIBehaviourTree` | Result type identifier. |
| `UnitGroupType` | true | `Lance` | Scope of the target GUID: `Team`, `Lance` or `Unit`. |
| `UnitTypeGuid` | true | `""` | Encounter GUID of the team, lance spawner or unit spawner receiving the AI order. |
| `BehaviourTree` | true | `CoreAITree` | Supported vanilla `BehaviorTreeIDEnum` name (`CoreAITree`, `DoNothingTree`, `FollowRouteAITree`, `FleeAITree`, `PatrolAndShootAITree`, `TutorialSprintAITree`, `FollowRouteOppFireAITree`, `PanzyrAITree`) or a custom registered tree such as `BreakthroughAITree` (ID `1000`). Accepts case-insensitive names or numeric IDs. |

## Example

```json
{
  "Type": "SetAIBehaviourTree",
  "UnitGroupType": "Lance",
  "UnitTypeGuid": "5f6a7b8c-1234-4567-89ab-cdef01234567",
  "BehaviourTree": "CoreAITree"
}
```
