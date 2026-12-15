---
title: "Procedural Contract Types"
audit: checked
---
Mission Control ships with six bundled procedural custom contract types. All of them can be disabled globally via `CustomContractTypes.Enable` or individually via `ContractTypes.ExcludeContractTypes` in `settings.json` (see [Custom Contract Types](/mission-control/features/custom-contract-types/#disabling-or-excluding-contract-types)).

## Blackout

A point of interest of your employer has gone dark and they're sending you in to investigate. A low-intel contract with randomised outcomes at key points to keep replays unpredictable (7 maps).

## Solo Duel

A solo duel pits one of your 'Mechs against another solo 'Mech in arena combat across 9 maps (including the `ShowDown` story arena).

## Duo Duel

A duo duel pits two of your 'Mechs against another two 'Mechs in arena combat across 9 maps (including the `ShowDown` story arena).

## Artillery Assault

Enemy artillery batteries are dug in behind powered turrets and shelling your employer's positions. Push into the fire zones, knock out power generators or turrets, and silence the batteries before their crews turn the guns on your lance (6 maps).

## Guerilla Warfare

A tonnage-capped hit-and-run raid against multiple enemy sites with limited intel. Some sites may be decoys or traps while a hunter lance sweeps between targets - hit the objectives and get out before the response pins you down (7 maps).

## Hold the Line

An enemy force is pushing columns towards a breakthrough zone with artillery support and follow-up waves. Hold the choke points with turrets and your lance, stop the advancing columns (powered by `BreakthroughAITree`), and survive until extraction or the main force arrives (8 maps).
