---
title: "Issue Custom AI Order Result"
sidebar:
  label: "Issue Custom AI Order"
audit: checked
---

The `IssueCustomAIOrderResult` is an internal Mission Control runtime result that dispatches a `CustomAIOrder` through `AiManager.Instance.IssueCustomOrder` to units, lances or teams matching `requiredReceiverTags` (used internally by Mission Control AI features such as Follow Player).

:::note[Internal runtime result]
This result is not exposed by `ResultsBuilder` for direct use in contract type build JSON files. To change AI behaviour or patrol routes in a contract type build, use [`SetAIBehaviourTree`](/reference/results/set-ai-behaviour-tree-result/), [`SetAIPatrolRoute`](/reference/results/set-ai-patrol-route-result/) or [AI Orders](/reference/ai-orders/) on lance spawners.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `issueAIOrderTo` | `IssueAIOrderTo` | Bitmask selecting target levels (`ToUnit`, `ToLance`, `ToTeam`). |
| `requiredReceiverTags` | `TagSet` | Tags used to query matching units, lances or teams from `ItemRegistry`. |
| `aiOrder` | `CustomAIOrder` | Custom AI order payload sent to `AiManager`. |
