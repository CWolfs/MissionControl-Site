---
title: "Camera Focus Result"
sidebar:
  label: "Camera Focus"
audit: checked
---

The `CameraFocus` result (using vanilla BattleTech's `CameraResult`) moves the tactical camera to focus on a specific encounter object's position at a chosen distance, height and duration.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `CameraFocus` | Result type identifier. |
| `EncounterGuid` | true | `""` | Encounter GUID of the target object to focus on. |
| `Distance` | false | `Medium` | Camera distance from the target: `Close`, `Medium` or `Far`. |
| `Height` | false | `Default` | Camera height relative to the target: `Low`, `Default` or `High`. |
| `FocusTime` | false | `-1` | Length of time in seconds to hold focus on the target. Values below `0` use the default from `MapLogicConstants.json`. |
| `FocusRadius` | false | `-1` | Reveal radius passed to BattleTech's camera focus call (`< 0` uses the vanilla default). Note: in vanilla BattleTech 1.9.1, the game passes `FocusTime` where `FocusRadius` is expected, so this field has no visible effect. |
| `IsInterrupt` | false | `true` | When `true`, gameplay pauses until `FocusTime` completes. |

## Example

```json
{
  "Type": "CameraFocus",
  "EncounterGuid": "f5714221-5fc6-41e5-a369-c8aa2b6d1bcf",
  "Distance": "Close",
  "Height": "Default",
  "FocusTime": 2.5,
  "IsInterrupt": true
}
```
