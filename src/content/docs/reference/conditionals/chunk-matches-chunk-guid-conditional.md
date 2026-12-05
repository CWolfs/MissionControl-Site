---
title: "Chunk Matches Chunk Guid Conditional"
sidebar:
  label: "Chunk Matches Chunk Guid"
audit: checked
---

The `ChunkMatchesChunkGuidConditional` is an internal Mission Control runtime conditional used to match incoming `ChunkMessage` events against a specific chunk GUID.

:::note[Internal runtime conditional]
This conditional is not exposed by `ConditionalBuilder` for direct use in contract type build JSON files. To react to a chunk's state in a contract type build, use [`EncounterObjectMatchesState`](/reference/conditionals/encounter-object-matches-state-conditional/) instead.
:::

## Runtime Properties

| Property | Type | Details |
| --- | --- | --- |
| `ChunkGuid` | `string` | Encounter GUID of the chunk to compare against `ChunkMessage.ChunkGuid`. |
