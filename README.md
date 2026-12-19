# [Alternate Battlegrounds R](https://www.roblox.com/ko/games/75662193994847)
> A refactored game of [Alternate Battlegrounds Legacy](https://www.roblox.com/games/8573962925) known as the 'Soul Shatters Type'

A Roblox battlegrounds fighting game written in [tilua](https://www.npmjs.com/package/@tilua/compiler).

## Features
- Melee combos, blocking, dashing, counters, clashes and knockback
- Cutscenes, camera effects and skill visuals rendered on the client
- Duels, a leaderboard, chat, settings and spectating
- Mobile controls with an editable layout

## Project structure

| Path | In Roblox | Contents |
|---|---|---|
| `src/server` | `ServerScriptService.Server` | Combat, movement, skills and game state |
| `src/client` | `StarterPlayerScripts.Client` | Input, HUD and message handling |
| `src/shared` | `ReplicatedStorage.Shared` | Class configs, effects, UI and networking |

Class settings such as cooldowns and costs are in `src/shared/Classes/Configs`, and each class's server logic is in `src/server/Skills`.

> [!NOTE]
> This repository holds the source code only. Models, animations, sounds and other assets live in the Studio place, so the source alone does not produce a playable game.

## Credits

- Original game: [Alternate Battlegrounds Legacy](https://www.roblox.com/games/8573962925/Alternate-Battlegrounds-Legacy)
- The characters are based on [Undertale](https://undertale.com) by Toby Fox and on fan-made alternate universes of it

## tilua
If you wish to remix this code for yours download these:
- [tilua sync](https://www.npmjs.com/package/@tilua/sync)
- [tilua vscode extension](https://marketplace.visualstudio.com/items?itemName=uav1010.tilua-vscode)