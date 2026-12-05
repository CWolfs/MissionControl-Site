---
title: "Debug Stat Logger Result"
sidebar:
  label: "Debug Stat Logger"
audit: checked
---

The `DebugStatLogger` result prints either every statistic or a single named statistic from a chosen scope to Mission Control's debug log (`MissionControl/output.log`).

:::note[Requires `DebugMode`]
Output is written through `Main.LogDebug(...)`, so set `"DebugMode": true` in `MissionControl/settings.json` (or `settings.user.json`) while inspecting logs.
:::

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DebugStatLogger` | Result type identifier. |
| `Scope` | true | `""` | Scope to inspect: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter`. |
| `Key` | false | `"All"` | Specific stat key to print, or `"All"` to log every key/value pair in the scope. |

## Example

```json
{
  "Type": "DebugStatLogger",
  "Scope": "Encounter",
  "Key": "All"
}
```
