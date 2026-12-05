---
title: "Fail Objectives Result"
sidebar:
  label: "Fail Objectives"
audit: checked
---

The `FailObjectivesResult` is an internal Mission Control runtime result (used by Dynamic Withdraw) that marks existing contract objectives and their child objectives as failed, skipping any objective whose name is listed in `ObjectiveNameWhiteList`.

:::note[Internal runtime result]
This result is not exposed by `ResultsBuilder` for direct use in contract type build JSON files. To complete or fail a specific objective in a contract type build, use [`CompleteObjective`](/reference/results/complete-objective-result/) instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `ObjectiveNameWhiteList` | `List<string>` | Objective names exempted from being failed when the result triggers. |
