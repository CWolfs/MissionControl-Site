---
title: "Camera Shake Result"
sidebar:
  label: "Camera Shake"
audit: checked
---

The `CameraShake` result (backed by `CustomCameraShakeResult`) shakes the tactical camera and optionally plays a BattleTech audio event.

Camera shake respects the player's `CustomContractTypes.Accessibility.AllowCameraShake` setting in `settings.json` — when set to `false`, the audio event still plays if configured, but the camera shake itself is skipped.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `CameraShake` | Result type identifier. |
| `ShakeStrength` | false | `100` | Intensity of the camera shake. |
| `ShakeDuration` | false | `1` | Duration of the shake in seconds. |
| `AudioEventDefId` | false | `""` | Optional BattleTech audio event definition ID to play via `AudioEventManager.PlayAudioEvent`. |
| `AudioEventEntry` | false | `""` | Optional audio event entry name paired with `AudioEventDefId`. |

## Example

```json
{
  "Type": "CameraShake",
  "ShakeStrength": 120,
  "ShakeDuration": 1.5,
  "AudioEventDefId": "AudioEventList_explosion",
  "AudioEventEntry": "explosion_large"
}
```
