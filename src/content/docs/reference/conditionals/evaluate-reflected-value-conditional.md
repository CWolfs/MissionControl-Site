---
title: "Evaluate Reflected Value Conditional"
sidebar:
  label: "Evaluate Reflected Value"
audit: checked
---

The `EvaluateReflectedValue` conditional uses reflection to read a field or property from the incoming `MessageCenterMessage` that fired the trigger, converts it to a string and performs a case-insensitive equality check against `Value`.

This lets triggers filter on almost any BattleTech or Mission Control message payload without needing a bespoke conditional class for every message type.

- Mission Control checks fields first, then properties, on the runtime type of the incoming message.
- If the field or property value is `null`, set `Value` to `"null"` to match it.
- If no matching field or property exists on the message, the conditional logs an error and returns `false`.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `EvaluateReflectedValue` | Conditional type identifier. |
| `Field` | true | `""` | Exact name of the field or property to read from the triggering `MessageCenterMessage`. |
| `Value` | true | `""` | Expected string value (compared case-insensitively). Use `"null"` to check for a `null` value. |

## Example

```json
"Conditionals": [
  {
    "Type": "EvaluateReflectedValue",
    "Field": "affectedObjectGuid",
    "Value": "a3f1c8d2-9b4e-4c1a-8e2f-7d6c5b4a3f2e"
  }
]
```
