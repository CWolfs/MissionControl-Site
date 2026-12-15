---
title: "AI Behaviours"
audit: checked
---
Mission Control adds new AI behaviours that do not exist in the vanilla game:

- **Follow Lance** - Follows the player lance. Used by allied or player AI lances.
- **Breakthrough AI (`BreakthroughAITree`)** - Advances steadily along a patrol route while taking opportunistic ranged fire, without abandoning the route to chase melee or skirmish.

## Follow Lance

You can configure the Follow Lance AI with the following `settings.json` options:

```json
"AI": {
  "FollowPlayer": {
    "Pathfinding": "Alternative", // Original or Alternative
    "Target": "LanceOrder", // HeaviestMech or LanceOrder
    "StopWhen": "OnEnemyDetected", // OnEnemyDetected, OnEnemyVisible, WhenNotNeeded
    "MaxDistanceFromTargetBeforeSprinting": 120, // Distance beyond which the ally will only sprint to catch up
    "TargetZoneRadius": 120, // The zone radius the following mech will try to get within
    "TimeToWaitForPathfinding": 60,
    "TicksToWaitForPathfinding": 20
  }
}
```

| Property | Default | Details |
| --- | --- | --- |
| `Pathfinding` | `Alternative` | `Original` or `Alternative` pathfinder algorithm. |
| `Target` | `LanceOrder` | `HeaviestMech` follows the heaviest mech. `LanceOrder` follows unit 1 (falling back to unit 2, etc. if destroyed). |
| `StopWhen` | `OnEnemyDetected` | `OnEnemyDetected`, `OnEnemyVisible`, or `WhenNotNeeded`. |
| `MaxDistanceFromTargetBeforeSprinting` | `120` | Distance beyond which the ally sprints to catch up. |
| `TargetZoneRadius` | `120` | Distance to keep within of the target. 1 grid point = 24 units (straight-line check). |
| `TimeToWaitForPathfinding` | `60` | Maximum seconds to wait for pathfinding to settle before proceeding. |
| `TicksToWaitForPathfinding` | `20` | Maximum ticks to wait for pathfinding to settle before proceeding. |

## Breakthrough AI (`BreakthroughAITree`)

`BreakthroughAITree` (custom behaviour tree ID `1000`, registered in `CustomBehaviourTreeRegistry`) is designed for custom contract types such as Hold the Line where enemy lances need to push through a defensive line along a route instead of bogging down in a long-range shootout.

- Built on top of `CoreAI_BT` so vanilla and mod patches on `CoreAI_BT` (such as BetterAI, CleverGirl, CAC, CBTBE and RolePlayer) remain intact.
- While a unit has an incomplete patrol route, it marches along its route (using jump-jet shortcuts where helpful), respects overheat and unsteady brace rules, takes opportunistic ranged fire without detouring into melee/DFA, and falls back to Sensor Lock or Brace rather than abandoning the route.
- Once a unit finishes its route (or has no route / is a turret), it releases straight to `CoreAI_BT`'s `free_engage` and fights normally.
- Assignable in Designer and contract type builds via the [`SetBehaviourTree`](/reference/ai-orders/#setbehaviourtree) AI order or the [`SetAIBehaviourTree`](/reference/results/set-ai-behaviour-tree-result/) trigger result.
