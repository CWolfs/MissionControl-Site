---
title: "Set AI Patrol Route Result"
sidebar:
  label: "Set AI Patrol Route"
audit: checked
---

The `SetAIPatrolRoute` result issues a `SetPatrolRouteAIOrder` at runtime to send a team, lance or individual unit along a `Route` node.

To put a lance onto a patrol route as soon as it spawns, you can also attach a `SetPatrolRoute` AI order directly to the lance spawner node.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `SetAIPatrolRoute` | Result type identifier. |
| `UnitGroupType` | true | `Lance` | Scope of the target GUID: `Team`, `Lance` or `Unit`. |
| `UnitTypeGuid` | true | `""` | Encounter GUID of the team, lance spawner or unit spawner receiving the patrol order. |
| `RouteGuid` | true | `""` | Encounter GUID of the `Route` node to follow. |
| `FollowForward` | true | `true` | When `true`, units follow the route points in order; when `false`, they follow them in reverse order. |
| `ShouldSprint` | true | `false` | When `true`, units sprint along the route when possible. |
| `StartAtClosestPoint` | true | `true` | When `true`, units head to the nearest route point first; when `false`, they begin at the first (or last, if reversed) point. |

## Example

```json
{
  "Type": "SetAIPatrolRoute",
  "UnitGroupType": "Lance",
  "UnitTypeGuid": "5f6a7b8c-1234-4567-89ab-cdef01234567",
  "RouteGuid": "9a8b7c6d-4321-4765-98ba-fedc09876543",
  "FollowForward": true,
  "ShouldSprint": true,
  "StartAtClosestPoint": true
}
```
