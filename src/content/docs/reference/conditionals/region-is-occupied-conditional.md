---
title: "Region Is Occupied Conditional"
sidebar:
  label: "Region Is Occupied"
audit: checked
---

The `RegionIsOccupiedConditional` is an internal Mission Control runtime conditional that checks whether any matching actor is currently inside a given region when a `RegionExited` message fires.

:::note[Internal runtime conditional]
This conditional is not exposed by `ConditionalBuilder` for direct use in contract type build JSON files. To check region entry, exit or occupancy in a contract type build, use `Region` or `RegionOccupyStatus` instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `RegionGuid` | `string` | Encounter GUID of the region to check. |
| `UnitTags` | `List<string>` | Optional unit tags restricting which actors count as occupying the region. When empty, all actors in combat are checked. |
