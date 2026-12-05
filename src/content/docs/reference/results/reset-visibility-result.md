---
title: "Reset Visibility Result"
sidebar:
  label: "Reset Visibility"
audit: checked
---

The `ResetVisibilityResult` is an internal Mission Control runtime placeholder class. Its visibility-reset body is currently commented out, so triggering it logs a debug line and performs no action.

:::note[Internal runtime class]
This result is not exposed by `ResultsBuilder` for use in contract type build JSON files. Relationship changes made via [`SetRelationship`](/reference/results/set-relationship-result/) and [`SetAllTeamsRelationship`](/reference/results/set-all-teams-relationship-result/) already refresh visibility and Fog of War automatically.
:::
