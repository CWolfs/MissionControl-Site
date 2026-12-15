---
title: "AI Orders"
audit: checked
---
An AI order is used for a lance or a lance unit. An order helps guide the AI to do something specific such as attack buildings, follow a patrol route, switch behaviour tree or stay within a region.

AI orders can be attached as starting orders on a lance spawner, or triggered mid-combat using results such as [`SetAIPatrolRoute`](/reference/results/set-ai-patrol-route-result/) and [`SetAIBehaviourTree`](/reference/results/set-ai-behaviour-tree-result/).

## StayInsideRegion

This order makes the AI go to and stay within a specific region.

| Property   | Required | Default | Details                           |
| ---------- | -------- | ------- | --------------------------------- |
| Type       | true     | -       | Type of AI order (`StayInsideRegion`) |
| RegionGuid | true     | -       | UUID of the region to stay within |

#### Example

```json
{
  "Type": "StayInsideRegion",
  "RegionGuid": "21a03616-c88b-4edd-a9a9-b4dd54b46d6c"
}
```

## MagicKnowledgeByTag

This order grants the AI sight of the specified units by tag. This is often crucial for enemy AI to be aware of the player so they can act and move without being visible to the player.

| Property     | Required | Default | Details                                                                                                       |
| ------------ | -------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| Type         | true     | -       | Type of AI order (`MagicKnowledgeByTag`)                                                                      |
| Tags         | true     | -       | Specifies the tags of any building or unit that the AI should have knowledge of                               |
| Action       | true     | -       | `Add` or `Remove` knowledge                                                                                   |
| MustMatchAll | false    | `false` | Must all the provided tags be matched? If `false` (default) then if any are matched then this will be applied |

#### Example

```json
{
  "Type": "MagicKnowledgeByTag",
  "Action": "Add",
  "Tags": ["Player 1"]
}
```

## PrioritiseTaggedUnit

This order forces the AI to prioritise certain units by tag. This is required if you wish the AI to attack buildings.

| Property     | Required | Default | Details                                                                                                       |
| ------------ | -------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| Type         | true     | -       | Type of AI order (`PrioritiseTaggedUnit`)                                                                     |
| Tags         | true     | -       | Specifies the tags of any building or unit that the AI should prioritise                                      |
| Priority     | true     | -       | Priority. The higher the number the higher the priority.                                                      |
| MustMatchAll | false    | `false` | Must all the provided tags be matched? If `false` (default) then if any are matched then this will be applied |

#### Example

```json
{
  "Type": "PrioritiseTaggedUnit",
  "Tags": ["defend_building_3b"],
  "Priority": 1
}
```

## SetPatrolRoute

Assigns a `Route` node to the lance or unit when it spawns.

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | - | Type of AI order (`SetPatrolRoute`). |
| `RouteGuid` | true | - | GUID of the `Navigation / Route` node to follow. |
| `FollowForward` | true | - | `true` to follow the route points in order, `false` to follow in reverse. |
| `ShouldSprint` | true | - | `true` to sprint along the route where possible. |
| `StartAtClosestPoint` | true | - | `true` to join the route at the nearest waypoint instead of the first waypoint. |

#### Example

```json
{
  "Type": "SetPatrolRoute",
  "RouteGuid": "3b8e9a10-1234-4567-89ab-cdef01234567",
  "FollowForward": true,
  "ShouldSprint": false,
  "StartAtClosestPoint": true
}
```

## SetBehaviourTree

Assigns a BattleTech or Mission Control custom AI behaviour tree to the lance or unit when it spawns.

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | - | Type of AI order (`SetBehaviourTree`). |
| `BehaviourTree` | true | - | Supported vanilla `BehaviorTreeIDEnum` name (`CoreAITree`, `DoNothingTree`, `FollowRouteAITree`, `FleeAITree`, `PatrolAndShootAITree`, `TutorialSprintAITree`, `FollowRouteOppFireAITree`, `PanzyrAITree`) or a custom registered tree such as `BreakthroughAITree` (ID `1000`). Accepts case-insensitive names or numeric IDs. |

#### Example

```json
{
  "Type": "SetBehaviourTree",
  "BehaviourTree": "BreakthroughAITree"
}
```
