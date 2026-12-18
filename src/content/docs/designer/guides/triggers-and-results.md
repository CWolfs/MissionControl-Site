---
title: "Triggers & Results"
description: "Wire up event triggers, conditionals, delays, artillery, relationship changes and chained contracts in Designer."
sidebar:
  order: 3
---

Triggers connect your chunks, objectives, lances, regions and dialogue into a living contract. Every trigger listens for a game event, evaluates its **Conditionals**, and - if they pass - runs its **Results** in order.

## Creating and Configuring a Trigger

Top-level triggers live under the **Triggers** root group in **Structure** (outside Chunks):

1. Right-click **Triggers** -> **Create New Trigger...**
2. In the **Inspector**, configure:
   - **`Name`** and **`Description`**: Give every trigger a clear name (for example `Trigger_ReinforcementsOnZoneCleared`) so complex encounters stay readable.
   - **`TriggerOn`**: The message that wakes this trigger. Includes vanilla BattleTech `MessageCenterMessageType` events (such as `OnEncounterBegin`, `OnObjectiveUpdated`, `OnActorDestroyed`, `OnDialogueComplete`, `OnRoundBegin`, `OnPhaseBegin`) plus Mission Control's custom messages:
     - `OnChunkActivated`
     - `BeforeSceneManipulation`
     - `OnEncounterStateChanged`
     - `OnLanceSpawned`
     - `OnDestructibleCollapsed`
     - `OnLanceDestroyed`
   - **`SucceedOn`**: Choose **`All`** (AND - every conditional must pass, default) or **`Any`** (OR - at least one conditional must pass).
   - **`TriggerOnlyOnce`**: Enabled (`true`) by default so the trigger fires once and stops listening. Untick this for repeatable triggers (the **Structure** tree shows a repeatable icon beside the trigger).

## Adding Conditionals

Inside a Trigger's Inspector, pick a conditional from the **Conditionals** dropdown and click **Add**:

- **Automatic message filtering**: Designer automatically filters the Conditionals dropdown to only those compatible with the chosen `TriggerOn` message (for example `WhoDied` and `WhoKilled` only appear for `OnActorDestroyed`; `DialogueMatches` only appears for dialogue messages). If you change `TriggerOn` to a message that invalidates existing conditionals, Designer prompts you before removing them.
- **Negating conditions**: Conditionals do not have a generic "Invert" checkbox - instead, choose the opposite comparison inside the conditional itself (for example `EvaluateTag` `NotSet`, `EvaluateStat` `NotEquals`, `ObjectiveStatus` `NotInProgress`, `TimerStatus` `NotRunning`).
- **Common conditionals**: `AlwaysTrue`, `ObjectiveStatus`, `ObjectiveStatuses`, `Region`, `RegionOccupyStatus`, `LanceVisibleToPlayer`, `EvaluateTag`, `EvaluateStat`, `EvaluateReflectedValue`, `PlayerTonnage`, `TonnageByTag`, `TagsOnUnitDefs`, `SeeWhoIsAlive`, `CanUnitsSeeTargetUnits`, `WhoDied`, `WhoKilled` and `DialogueMatches`.

## Adding Results

Right-click a Trigger in **Structure** -> **Create New Result...** to choose from categorised submenus (`AI`, `Artillery`, `Camera`, `Data`, `Debug`, `Destruction`, `Dialogue`, `Dropship`, `Modify`, `Randomisation`, `State`, `Team`, `Timing`). Results run top to bottom - drag-reorder them in **Structure** to change execution order.

### Key Results to Know

- **State & flow**:
  - [`SetStatus`](/reference/results/set-status-result/) / [`SetStatusAtRandom`](/reference/results/set-status-at-random-result/) - activate, deactivate or finish chunks, spawners, objectives or regions.
  - [`TriggerResultAtRandom`](/reference/results/trigger-result-at-random-result/) - nests multiple child results in **Structure** and runs one at random.
  - [`ExecuteGameLogic`](/reference/results/execute-game-logic-result/) - runs a Mission Control `ExecutableGameLogic` chunk or node (such as [`SwapTeamFactions`](/reference/nodes/contract-edit/#swapteamfactions)).
  - [`CompleteObjective`](/reference/results/complete-objective-result/), [`IgnoreChunks`](/reference/results/ignore-chunks-result/), [`EndCombatRetreat`](/reference/results/end-combat-retreat-result/).
- **Timing (`Delay`)**:
  - [`Delay`](/reference/results/delay-result/) waits for `Time` (seconds), `Rounds`, and/or `Phases` (whichever finishes first) before running its nested **`Results`** container in **Structure**.
  - Right-click a `Delay` result in **Structure** -> **Create New Triggers...** to attach:
    - **Skip If Trigger**: Runs the **`ResultsIfSkipped`** branch instead of **`Results`** (supports `WatchFromContractStart`, `WatchDuringDelay`, or `CheckAtEndOfDelay`, and `ImmediateOnSuccess` vs `AfterDelay`).
    - **Complete Early Trigger**: Ends the wait immediately and runs normal **`Results`**.
    - **Cancel Trigger**: Cancels the delay completely without running either branch.
- **Combat, artillery & teams**:
  - [`SetRelationship`](/reference/results/set-relationship-result/) / [`SetAllTeamsRelationship`](/reference/results/set-all-teams-relationship-result/) - flip hostilities mid-mission with immediate HUD/outline/FoW refresh.
  - [`SetTeamByLanceSpawnerGuid`](/reference/results/set-team-by-lance-spawner-guid-result/) / [`SetTeamByTag`](/reference/results/set-team-by-tag-result/) - transfer lances, individual units or buildings to another team.
  - [`Artillery`](/reference/results/artillery-result/) / [`ArtilleryByTag`](/reference/results/artillery-by-tag-result/) - fire artillery at regions or tagged units/buildings with configurable damage, heat, stability, splash and VFX.
  - [`MoveRegionToUnit`](/reference/results/move-region-to-unit-result/), [`TagUnitsInRegion`](/reference/results/tag-units-in-region-result/), [`SetUnitsInRegionToBeTaggedObjectiveTargets`](/reference/results/set-units-in-region-to-be-tagged-objective-targets-result/).
- **Tags, stats & campaign progression**:
  - [`SetTag`](/reference/results/set-tag-result/), [`SetStat`](/reference/results/set-stat-result/), [`MechTags`](/reference/results/mech-tags-result/), [`PilotTags`](/reference/results/pilot-tags-result/).
  - [`QueueNextContract`](/reference/results/queue-next-contract-result/) - queues a follow-up contract override immediately on victory (pair with [`CarryOverLanceState`](/reference/nodes/combat-state/#carryoverlancestate) for seamless consecutive drops).

## Debugging Triggers in Game

While playtesting, enable Mission Control's developer mode in `Mods/MissionControl/settings.user.json`:

```json
{
  "CustomContractTypes": {
    "DeveloperMode": true
  }
}
```

This surfaces in-game warning popups for broken GUIDs or contract type logic errors. You can also drop [`DebugTagLogger`](/reference/results/debug-tag-logger-result/) and [`DebugStatLogger`](/reference/results/debug-stat-logger-result/) results into a trigger to dump live tags and stats straight to `Mods/MissionControl/output.log`.

For every trigger, conditional and result schema, see the [Triggers Reference](/reference/triggers/), [Results Reference](/reference/results/set-status-result/) and [Conditionals Reference](/reference/conditionals/always-true-conditional/).
