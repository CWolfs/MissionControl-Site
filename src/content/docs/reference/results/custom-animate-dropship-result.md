---
title: "Animate Dropship Result"
sidebar:
  label: "Animate Dropship"
audit: checked
---

The `AnimateDropship` result (backed by `CustomAnimateDropshipResult`) triggers a landing, takeoff or flyby animation on every living dropship attached to a Mission Control custom dropship landing spot node.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `AnimateDropship` | Result type identifier. |
| `DropshipLandingSpotGUID` | true | `""` | Encounter GUID of the custom `DropshipLandingSpot` node whose attached dropship(s) should animate. Note the uppercase `GUID` in this key. |
| `AnimationType` | true | `Takeoff` | Animation command to play: `Land`, `Takeoff` or `Flyby`. |

## Example

```json
{
  "Type": "AnimateDropship",
  "DropshipLandingSpotGUID": "c3d4e5f6-7777-4888-9999-000011112222",
  "AnimationType": "Land"
}
```
