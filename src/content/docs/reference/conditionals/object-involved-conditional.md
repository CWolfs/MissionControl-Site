---
title: "Object Involved Conditional"
sidebar:
  label: "Object Involved"
audit: checked
---

The `ObjectInvolved` conditional (using vanilla BattleTech's `ObjectInvolvedConditional`) checks whether the incoming trigger message involved a specific encounter object GUID and/or an object carrying the specified encounter tags.

## Properties

| Property | Required | Default | Details |
| --- | --- | --- | --- |
| `Type` | true | `ObjectInvolved` | Conditional type identifier. |
| `InvolvedObjectGuid` | false | `null` | Optional encounter GUID of the specific object that must be involved in the message. |
| `InvolvedObjectTags` | false | `[]` | Optional encounter tags required on the involved object. |

## Example

```json
"Conditionals": [
  {
    "Type": "ObjectInvolved",
    "InvolvedObjectTags": [
      "power_generator"
    ]
  }
]
```
