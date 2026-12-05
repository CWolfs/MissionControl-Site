---
title: "Artillery By Tag Result"
sidebar:
  label: "Artillery By Tag"
audit: checked
---

The `ArtilleryByTag` result fires an artillery strike at units and buildings that carry **all** of the specified `TargetTags`. Dead targets are ignored. If `TargetTags` is empty or nothing matches, the strike does nothing.

Each shot rolls against `ChanceToHit`. A missed shot lands roughly 48–96 metres away from the target and deals no damage or splash. When `SplashRange` is greater than `0`, other combatants within range of a hit take half of `Damage`, `HeatDamage` and `StabilityDamage`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `ArtilleryByTag` | Result type identifier. |
| `Name` | false | `"Unnamed Artillery by Tag"` | Optional descriptive label used in logs and Designer. |
| `Description` | false | `""` | Optional designer notes (not used at runtime). |
| `TargetTags` | true | `[]` | Encounter tags used to find targets. A unit or building must have **all** listed tags to be targeted. |
| `ShotsFireAtAllTargets` | false | `true` | When `true`, one shot fires at every matching target. When `false`, one matching target is picked at random (filtered by `TargetPriority`). |
| `ChanceToHit` | false | `1.0` | Probability from `0.0` to `1.0` that each shot hits (values outside this range are clamped). |
| `Damage` | false | `0` | Damage applied to every armour location of each target hit (splash targets take half). |
| `HeatDamage` | false | `0` | Heat applied to each target hit (splash targets take half). |
| `StabilityDamage` | false | `0` | Stability damage applied to each target hit (splash targets take half). |
| `ArtilleryVFXType` | false | `ArtilleryShellBarrage` | Visual effect played for each strike: `None`, `ArtilleryShellSingle`, `ArtilleryShellBarrage`, `Explosion`, `OrbitalPPC`, `ElectricTransformerExplosion` or `CoolantExplosion`. |
| `TargetPriority` | false | `None` | Used when `ShotsFireAtAllTargets` is `false`: `None` (any match), `Units` (prefer units, falling back to any match) or `Buildings` (prefer buildings, falling back to any match). |
| `SplashRange` | false | `0.0` | Radius in metres around each hit in which nearby combatants take half damage/heat/stability (`0` disables splash; clamped to `0–512`). |
| `SplashRequiresTags` | false | `false` | When `true`, splash only affects combatants that also have all `TargetTags`. When `false`, every combatant in range takes splash damage. |
| `VFXScale` | false | `1.0` | Size multiplier for each strike's visual effect (`0.1–10.0`). Visual only; does not affect damage or splash range. |

## Example

```json
{
  "Type": "ArtilleryByTag",
  "Name": "Strike_PowerRegulators",
  "TargetTags": [
    "dc_regulator"
  ],
  "ShotsFireAtAllTargets": false,
  "TargetPriority": "Buildings",
  "ChanceToHit": 1.0,
  "Damage": 50,
  "HeatDamage": 0,
  "StabilityDamage": 0,
  "SplashRange": 36.0,
  "SplashRequiresTags": false,
  "ArtilleryVFXType": "Explosion",
  "VFXScale": 1.2
}
```
