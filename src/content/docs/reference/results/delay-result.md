---
title: "Delay Result"
sidebar:
  label: "Delay"
audit: checked
---
The `Delay` result wraps a list of child `Results` to execute after a wait period - measured in seconds (`Time`), rounds (`Rounds`), or turn phases (`Phases`). If more than one wait axis is set, whichever finishes first completes the delay.

`Delay` also supports flexible flow control via `SkipIf` + `ResultsIfSkipped`, `CompleteEarlyTriggers`, and `CancelTriggers`, so you can avoid needless waits or objective soft-locks when the player completes a stage quickly. Re-triggering an already active or completed `Delay` is ignored, and active delays persist across mid-combat saves.

## Properties

| Property                | Required | Default                  | Details                                                                                                                                                                                       |
| ----------------------- | -------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Type`                  | true     | `Delay`                  | Result type identifier.                                                                                                                                                                       |
| `Name`                  | false    | `"Unnamed Delay Result"` | Human-readable name used in logs and Designer.                                                                                                                                                |
| `Time`                  | false    | `-1`                     | Wait time in seconds (`<= 0` disables). Executes once the elapsed time completes.                                                                                                             |
| `Rounds`                | false    | `-1`                     | Full rounds to wait (`<= 0` disables). Checked on `OnRoundBegin` (`roundCount > Rounds`), so `Rounds: 2` waits 2 full rounds and fires on the 3rd `OnRoundBegin`.                            |
| `Phases`                | false    | `-1`                     | Full phases to wait (`<= 0` disables). Checked on `OnPhaseBegin` (`phaseCount > Phases`), matching `Rounds` semantics.                                                                        |
| `Results`               | true     | -                        | Array of `Results` executed when the delay completes normally (or when a `CompleteEarlyTriggers` entry fires).                                                                                |
| `SkipIf`                | false    | `null`                   | Skip configuration object (`Type`, `Execution`, `Triggers` - see below). When satisfied, executes `ResultsIfSkipped` instead of `Results` and cleans up all delay triggers.                   |
| `ResultsIfSkipped`      | false    | `null`                   | Array of `Results` executed when `SkipIf` fires (instead of `Results`).                                                                                                                       |
| `CompleteEarlyTriggers` | false    | `null`                   | Optional array of trigger objects attached when the delay activates. If any trigger succeeds, the remaining wait is skipped and normal `Results` execute immediately.                         |
| `CancelTriggers`        | false    | `null`                   | Optional array of trigger objects attached when the delay activates. If any trigger succeeds, the delay is cancelled cleanly without running `Results` or `ResultsIfSkipped`.                   |

### `SkipIf` Properties

| Property    | Required | Default                    | Details                                                                                                                                                                          |
| ----------- | -------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Type`      | false    | `"WatchFromContractStart"` | When the `SkipIf` triggers watch: `"WatchFromContractStart"` (registered at contract start, can fire before the delay activates), `"WatchDuringDelay"` (attached only once the delay activates), or `"CheckAtEndOfDelay"` (evaluated immediately when the delay finishes). |
| `Execution` | false    | `"ImmediateOnSuccess"`     | When `ResultsIfSkipped` runs: `"ImmediateOnSuccess"` (runs right away when `SkipIf` fires, or immediately on delay activation if pre-fired) or `"AfterDelay"` (waits until the delay finishes, then runs `ResultsIfSkipped` instead of `Results`). |
| `Triggers`  | true     | -                          | Array of trigger objects (`TriggerOn`, `Conditionals`, optional `SucceedOn` / `Name` / `Description`).                                                                           |

## Examples

### Simple Delay

```json
{
  "Type": "Delay",
  "Name": "Wait for camera focus",
  "Time": 2,
  "Results": [
    {
      "Type": "SetStatus",
      "EncounterGuid": "38a28d0b-4688-41b5-a9e8-825a55c38c93",
      "Status": "Active"
    }
  ]
}
```

### `SkipIf`, `CompleteEarlyTriggers` and `CancelTriggers`

```json
{
  "Type": "Delay",
  "Name": "Activate 3a Turrets",
  "Rounds": 2,
  "SkipIf": {
    "Type": "WatchFromContractStart",
    "Execution": "ImmediateOnSuccess",
    "Triggers": [
      {
        "TriggerOn": "OnObjectiveUpdated",
        "Conditionals": [
          {
            "Type": "ObjectiveStatusConditional",
            "Guid": "bfa3d339-c304-4fba-87db-ac725acb4c10",
            "Status": "Success"
          }
        ]
      }
    ]
  },
  "CompleteEarlyTriggers": [],
  "CancelTriggers": [],
  "Results": [
    {
      "Type": "SetStatusAtRandom",
      "EncounterGuids": [
        "1fdeca88-c2d9-46af-b443-cf95aae707b6",
        "832ae497-f3d3-467f-b4da-8e95a3d757b0"
      ],
      "Status": "Active"
    }
  ],
  "ResultsIfSkipped": [
    {
      "Type": "TriggerResultAtRandom",
      "Results": [
        {
          "Type": "SetStatus",
          "EncounterGuid": "1fdeca88-c2d9-46af-b443-cf95aae707b6",
          "Status": "Active"
        },
        {
          "Type": "IgnoreChunks",
          "EncounterGuids": [
            "1fdeca88-c2d9-46af-b443-cf95aae707b6"
          ]
        }
      ]
    }
  ]
}
```
