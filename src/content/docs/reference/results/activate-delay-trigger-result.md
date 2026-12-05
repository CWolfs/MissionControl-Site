---
title: "Activate Delay Trigger Result"
sidebar:
  label: "Activate Delay Trigger"
audit: checked
---

The `ActivateDelayTriggerResult` is an internal Mission Control runtime result created automatically by `ResultsBuilder` when wiring `SkipIf`, `CompleteEarlyTriggers` and `CancelTriggers` on a [`Delay`](/reference/results/delay-result/) result.

:::note[Internal runtime result]
This result is not written directly in contract type build JSON files. Configure `SkipIf`, `CompleteEarlyTriggers` or `CancelTriggers` on a [`Delay`](/reference/results/delay-result/) result instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `Type` | `string` | Action invoked on `DelayResult`: `"SkipIf"`, `"CompleteEarly"` or `"Cancel"`. |
| `DelayResult` | `DelayResult` | Reference to the owning `DelayResult` instance. |
