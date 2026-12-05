---
title: "Set Team Share Vision With Allies Result"
sidebar:
  label: "Set Team Share Vision With Allies"
audit: checked
---

The `SetTeamShareVisionWithAlliesResult` is an unfinished internal Mission Control class (`EncounterResults/UNFINISHED/`). Its visibility-cache logic is currently commented out and it is not wired into contract type builds.

:::note[Unfinished internal class]
This result is not exposed by `ResultsBuilder` and cannot be used in contract type build JSON files.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `Team` | `string` | Team name intended to toggle allied vision sharing for. |
| `ShareVision` | `bool` | Intended vision-sharing flag (default `true`). |
