---
title: "Lance Detected Conditional"
sidebar:
  label: "Lance Detected"
audit: checked
---

The `LanceDetectedConditional` is an internal Mission Control runtime conditional that checks whether an incoming `LanceDetectedMessage`'s `affectedObjectGuid` contains a given lance GUID.

:::note[Internal runtime conditional]
This conditional is not exposed by `ConditionalBuilder` for direct use in contract type build JSON files. To trigger when the player or an allied team spots a specific lance in a contract type build, use [`LanceVisibleToPlayer`](/reference/conditionals/lance-visible-to-player-conditional/) instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `TargetLanceGuid` | `string` | Lance or lance spawner GUID matched against `LanceDetectedMessage.affectedObjectGuid`. |
