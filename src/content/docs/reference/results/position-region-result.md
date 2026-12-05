---
title: "Position Region Result"
sidebar:
  label: "Position Region"
audit: checked
---

The `PositionRegionResult` is an internal Mission Control runtime result (used by Dynamic Withdraw) that repositions a named region GameObject within a distance threshold and rebuilds its terrain mesh and encounter cells.

:::note[Internal runtime result]
This result is not exposed by `ResultsBuilder` for direct use in contract type build JSON files. To reposition a region dynamically in a contract type build, use [`MoveRegionToUnit`](/reference/results/move-region-to-unit-result/) instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `RegionName` | `string` | Scene GameObject name of the region to reposition. |
