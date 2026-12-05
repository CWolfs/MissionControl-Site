---
title: "Artillery Result"
sidebar:
  label: "Artillery"
audit: checked
---

The `Artillery` result fires an artillery strike at one or more `Region` nodes, damaging every unit and building inside each struck region regardless of team.

If `RegionIDs` is empty, the result logs an error and does nothing.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `Artillery` | Result type identifier. |
| `Name` | false | `"Unnamed Artillery"` | Optional descriptive label used in logs and Designer. |
| `Description` | false | `""` | Optional designer notes (not used at runtime). |
| `RegionIDs` | true | `[]` | Array of `Region` encounter GUIDs that this strike can hit. |
| `ShotsFireAtAllRegions` | false | `true` | When `true`, every listed region is struck. When `false`, one listed region is picked at random. |
| `Damage` | false | `0` | Damage applied to every armour location of each unit and building inside the struck region(s). |
| `HeatDamage` | false | `0` | Heat applied to each unit inside the struck region(s). |
| `StabilityDamage` | false | `0` | Stability damage applied to each unit inside the struck region(s). |
| `ArtilleryVFXType` | false | `ArtilleryShellBarrage` | Visual effect played at the centre of each struck region: `None`, `ArtilleryShellSingle`, `ArtilleryShellBarrage`, `Explosion`, `OrbitalPPC`, `ElectricTransformerExplosion` or `CoolantExplosion`. Visual only. |

## Example

```json
{
  "Type": "Artillery",
  "Name": "Barrage_EastFord",
  "RegionIDs": [
    "a1b2c3d4-1111-4222-8333-444455556666",
    "b2c3d4e5-1111-4222-8333-444455556666"
  ],
  "ShotsFireAtAllRegions": true,
  "Damage": 25,
  "HeatDamage": 10,
  "StabilityDamage": 20,
  "ArtilleryVFXType": "ArtilleryShellBarrage"
}
```
