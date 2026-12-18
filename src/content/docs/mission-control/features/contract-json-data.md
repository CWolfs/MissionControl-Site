---
title: "Contract JSON (MissionControl Object)"
description: "Attach Mission Control tags, consecutive-drop settings and custom metadata directly inside a vanilla BattleTech ContractOverride JSON."
audit: checked
---

Mission Control lets you add a scoped `"MissionControl"` JSON object directly inside any vanilla or custom BattleTech `ContractOverride` JSON file (`overrides/contracts/*.json`).

```json
{
  "ID": "My_FollowUp_Contract",
  "contractName": "Time to Run",
  "MissionControl": {
    "Tags": ["my_campaign_escape", "no_evac_delay"],
    "ImmediateConsecutiveDrop": true,
    "CarryOverLanceState": true
  }
}
```

## Why It Lives Under `"MissionControl"`

- **No subclassing**: Mission Control captures the `"MissionControl"` block into a side-table (`ContractOverrideDataStore`) when BattleTech parses the contract JSON, clones it automatically on `ContractOverride.Copy()`, and falls back to an ID-keyed cache after binary save/load. Vanilla contract copying, saves and modpacks that extend `ContractOverride` (such as BTA, RogueTech and BEX) continue to work untouched.
- **No key collisions**: keeping all Mission Control contract metadata inside `"MissionControl"` avoids clashing with vanilla properties or other mods' top-level JSON keys.
- **Different from Per-Contract Overrides**: [Per-Contract Overrides](/mission-control/features/per-contract-overrides/) are separate files under `config/Contracts/` or `config/Flashpoints/` for overriding Mission Control's gameplay settings (Random Spawns, Additional Lances, Extended Lances, Extended Boundaries, etc.) on a contract. The `"MissionControl"` object lives inside the BattleTech `ContractOverride` JSON itself for contract metadata, tags and consecutive-drop / lance-carryover behaviour.

## Built-In Properties

| Property | Type | Default | Details |
| --- | --- | --- | --- |
| `Tags` | `string[]` or `{ "items": string[] }` | `[]` | Case-insensitive contract tags attached to this contract override. Accepts either a flat JSON array (`["tag_a", "tag_b"]`) or BattleTech's `TagSet` shape (`{ "items": ["tag_a", "tag_b"] }`). |
| `ImmediateConsecutiveDrop` | `bool` | `false` | Marks this contract as an immediate consecutive drop when queued from a preceding contract (for example via [`QueueNextContract`](/reference/results/queue-next-contract-result/)). Skips the Argo ship view, suppresses between-mission repair/training popups and deploys the surviving lance directly into this contract (honouring forced slots and BiggerDrops / CustomUnits >4-unit lances). |
| `CarryOverLanceState` | `bool` | `false` | Opts any vanilla or custom contract into default [`CarryOverLanceState`](/reference/nodes/combat-state/#carryoverlancestate) behaviour without needing to place a `CarryOverLanceState` node in a Designer contract type build. If a `CarryOverLanceState` node *is* present on the contract type build, the node's own fine-grained settings take precedence. |

## Custom Fields & Mod API

You can place any additional nested JSON keys you want inside `"MissionControl"` for your own mod or campaign code to read at runtime:

```json
"MissionControl": {
  "Tags": ["act1_story", "heavy_resistance"],
  "CustomSettings": {
    "ReinforcementWaveCap": 3,
    "AllowOrbitalSupport": true
  }
}
```

Mission Control exposes extension methods on both `Contract` and `ContractOverride` (backed by `MissionControl.Data.ContractOverrideDataStore`):

| Extension method | Description |
| --- | --- |
| `GetContractTags()` | Returns a case-insensitive `HashSet<string>` copy of `MissionControl.Tags`. |
| `HasContractTag(string tag)` | Checks whether `tag` is present in `MissionControl.Tags`. |
| `AddContractTag(string tag)` / `RemoveContractTag(string tag)` | Adds or removes a tag on a `ContractOverride` instance at runtime (also keeps `MissionControl.Tags` JSON in sync). |
| `HasExtraField(string path)` | Checks whether a JSONPath (for example `"CustomSettings.ReinforcementWaveCap"`) exists inside `"MissionControl"`. |
| `GetExtraField<T>(string path, T fallback = default)` | Reads and converts a nested value inside `"MissionControl"`, returning `fallback` if missing or null. |
| `SetExtraField(string key, object value)` | Sets or removes (`value == null`) a top-level key inside `"MissionControl"` on a `ContractOverride` instance. |
| `GetMissionControlData()` | Returns a cloned `JObject` of the full `"MissionControl"` block (or `null` if none was set). |
