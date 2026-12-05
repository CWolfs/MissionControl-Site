---
title: "Debug Tag Logger Result"
sidebar:
  label: "Debug Tag Logger"
audit: checked
---

The `DebugTagLogger` result prints either every tag or whether a single named tag exists in a chosen scope to Mission Control's debug log (`MissionControl/output.log`).

:::note[Requires `DebugMode`]
Output is written through `Main.LogDebug(...)`, so set `"DebugMode": true` in `MissionControl/settings.json` (or `settings.user.json`) while inspecting logs.
:::

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `DebugTagLogger` | Result type identifier. |
| `Scope` | true | `""` | Scope to inspect: `Commander`, `Company`, `System`, `Flashpoint` or `Encounter`. |
| `Key` | false | `"All"` | Specific tag name to check, or `"All"` to list every tag currently present in the scope. |

## Example

```json
{
  "Type": "DebugTagLogger",
  "Scope": "Company",
  "Key": "All"
}
```
