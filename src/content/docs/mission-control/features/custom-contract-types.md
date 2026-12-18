---
title: "Custom Contract Types"
audit: checked
---
Mission Control adds and builds custom contract types into BattleTech using a JSONC builder approach. Each contract type build defines an encounter layer's chunks, spawners, regions, objectives, props, triggers, results and dialogue, and a standard BattleTech contract override `.json` file customises it with dialogue text, briefings and lances.

Mission Control ships with six bundled procedural custom contract types (`SoloDuel`, `DuoDuel`, `Blackout`, `ArtilleryAssault`, `GuerillaWarfare` and `HoldTheLine`), and other mods can ship their own procedural, Flashpoint or story contract types using [Mission Control Designer](/designer/).

## Disabling or Excluding Contract Types

Players and modpacks can turn off procedural custom contract types as a whole, or pick and choose individual contract types (vanilla or custom, including custom contract types added by other mods) to exclude in `settings.json`, `settings.modpack.json`, or `settings.user.json`:

```json
{
  "ContractTypes": {
    "ExcludeContractTypes": ["SoloDuel", "DuoDuel"]
  },
  "CustomContractTypes": {
    "Enable": true,
    "DeveloperMode": false,
    "Accessibility": {
      "AllowCameraShake": true
    }
  }
}
```

- `ContractTypes.ExcludeContractTypes`: add internal contract type names (case-insensitive) to exclude any procedural contract type (vanilla or custom) from local contract boards and new travel breadcrumbs.
- `CustomContractTypes.Enable`: set to `false` to prevent any procedural custom contract type from appearing.
- `CustomContractTypes.DeveloperMode`: set to `true` while authoring contract types to show in-game warning popups for contract type build developer warnings.
- `CustomContractTypes.Accessibility.AllowCameraShake`: set to `false` to disable camera shake effects triggered by `CameraShake` results.
- Existing contracts already on a system's board, saved travel breadcrumbs, Flashpoints and story missions are unaffected so existing campaigns remain safe.

## Loading Custom Contract Types from Other Mods (`mcData/`)

Custom contract types do not need to be copied into `Mods/MissionControl/`. When `CustomData.Search` is `true` (default) in `settings.json`, Mission Control scans other mod folders for an `mcData/` directory (controlled by `CustomData.SearchType`: `"ShallowFromModsFolder"` or `"DeepFromModsFolder"`) and loads:

- `mcData/contractTypeBuilds/<ContractTypeKey>/` (`common.jsonc` and per-map `<map>.jsonc` files)
- `mcData/contractTypeBuilds/reserved-ids.json` (checked on startup to warn if two mods claim clashing `ContractType` IDs)
- `mcData/props/`, per-contract overrides (`mcData/config/Contracts/` & `Flashpoints/`) and mod-relative portraits

See [Custom Data (`mcData`)](/mission-control/features/custom-data/) for the full directory layout and search settings.

## Contract Type Build Files

Each custom contract type lives in a folder named after its `ContractType` key (for example `mcData/contractTypeBuilds/MyContractType/` or `MissionControl/contractTypeBuilds/SoloDuel/`) containing a `common.jsonc` shared across maps plus per-map `.jsonc` files specifying an `EncounterLayerId`.

The easiest way to author and test contract type builds is visually in-game with [Mission Control Designer](/designer/), which writes the `.jsonc` files (including the required `Metadata` block, `GlobalData`, `Chunks`, `Plots`, `Props` and `Triggers`) for you.

For the full file format and every supported Chunk, Node, Trigger, Result and Conditional, see the [Contract Reference](/reference/contract-type-builds/overview/).
