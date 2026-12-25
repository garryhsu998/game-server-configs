# Dedicated Game Server Configs, Ports & RAM Sizing CLI (25 Games)

Clean, placeholder-safe starter configuration files, exact UDP/TCP port tables, and a zero-dependency Node.js RAM sizing CLI for **25 popular PC multiplayer games**—maintained by [GamerWin Cloud](https://gamerwin.cloud) & [GamerWin Guides](https://gamerwin.fun).

## Browser-Local Interactive Tools

- **[Dedicated Server RAM & Cost Calculator](https://gamerwin.cloud/)** — itemized RAM, CPU, NVMe, bandwidth & shareable group spec URLs for 25 games
- **[Minecraft Aikar's Flags Generator](https://gamerwin.cloud/minecraft-aikar-flags)** — generates `start.sh` & Windows `start.bat` with automatic OS headroom and 12 GB+ G1GC thresholds
- **[Modpack Server RAM Calculator](https://gamerwin.cloud/modpack-ram-calculator)** — presets for ATM10, ATM9, RLCraft, Better MC, Cobblemon, Calamity, Primal Fear & Darkness Falls
- **[25-Game Port Forwarding & Firewall Generator](https://gamerwin.cloud/server-ports)** — instant `ufw`, Windows PowerShell, and `firewalld` allow commands
- **[Self-Host vs Managed Hosting Cost & CGNAT Calculator](https://gamerwin.cloud/self-host-vs-managed)** — 1–12 month electricity vs managed split estimator
- **[85 Browser-Local Game Mechanics Calculators](https://gamerwin.fun/tools)** — RimWorld, Factorio, Planet Crafter, Minecraft, ONI, FS25, and more on `gamerwin.fun`

## Quick Start: Local RAM Sizing CLI

Requires Node.js 18+ (zero `npm install` needed):

```bash
# List all 25 supported game slugs
node sizing-cli.mjs --list

# Size an 8-player lightly modded mid-game Palworld server
node sizing-cli.mjs palworld 8 light mid

# Size a 12-player heavy modded Minecraft server (prints safe -Xmx heap)
node sizing-cli.mjs minecraft 12 heavy late
```

## Starter Config Templates (All 25 Games)

Every template uses `CHANGE_ME_*` placeholders—replace passwords locally on your server before exposing any ports.

| Game | Starter Config | Baseline RAM (Default Group) | Default Ports | Interactive Calculator |
| :--- | :--- | :--- | :--- | :--- |
| **Palworld** | [`PalWorldSettings.ini`](./configs/palworld/PalWorldSettings.ini) | 24 GB (8 players) | `8211 UDP (plus 27015 UDP query)` | [gamerwin.cloud/servers/palworld](https://gamerwin.cloud/servers/palworld) |
| **Enshrouded** | [`enshrouded_server.json`](./configs/enshrouded/enshrouded_server.json) | 20 GB (6 players) | `15637 UDP (game/query)` | [gamerwin.cloud/servers/enshrouded](https://gamerwin.cloud/servers/enshrouded) |
| **Minecraft** | [`start-server.sh`](./configs/minecraft/start-server.sh) | 8 GB (8 players) | `25565 TCP (Java) / 19132 UDP (Bedrock)` | [gamerwin.cloud/servers/minecraft](https://gamerwin.cloud/servers/minecraft) |
| **Valheim** | [`start_valheim_server.sh`](./configs/valheim/start_valheim_server.sh) | 8 GB (6 players) | `2456–2458 UDP` | [gamerwin.cloud/servers/valheim](https://gamerwin.cloud/servers/valheim) |
| **Factorio** | [`server-settings.json`](./configs/factorio/server-settings.json) | 8 GB (6 players) | `34197 UDP` | [gamerwin.cloud/servers/factorio](https://gamerwin.cloud/servers/factorio) |
| **Farming Simulator 25** | [`dedicatedServerConfig-checklist.txt`](./configs/farming-simulator-25/dedicatedServerConfig-checklist.txt) | 10 GB (6 players) | `10823 TCP/UDP (+ 8080 web panel)` | [gamerwin.cloud/servers/farming-simulator-25](https://gamerwin.cloud/servers/farming-simulator-25) |
| **7 Days to Die** | [`serverconfig.xml`](./configs/7-days-to-die/serverconfig.xml) | 16 GB (6 players) | `26900 TCP/UDP (26900–26903 UDP)` | [gamerwin.cloud/servers/7-days-to-die](https://gamerwin.cloud/servers/7-days-to-die) |
| **ARK: Survival Ascended** | [`GameUserSettings.ini`](./configs/ark-survival-ascended/GameUserSettings.ini) | 24 GB (10 players) | `7777–7778 UDP` | [gamerwin.cloud/servers/ark-survival-ascended](https://gamerwin.cloud/servers/ark-survival-ascended) |
| **V Rising** | [`ServerHostSettings.json`](./configs/v-rising/ServerHostSettings.json) | 16 GB (8 players) | `9876–9877 UDP` | [gamerwin.cloud/servers/v-rising](https://gamerwin.cloud/servers/v-rising) |
| **Project Zomboid** | [`servertest.ini`](./configs/project-zomboid/servertest.ini) | 12 GB (8 players) | `16261–16262 UDP` | [gamerwin.cloud/servers/project-zomboid](https://gamerwin.cloud/servers/project-zomboid) |
| **Core Keeper** | [`ServerConfig.json`](./configs/core-keeper/ServerConfig.json) | 6 GB (4 players) | `Game ID / Steam Relay (no port forward needed in relay mode)` | [gamerwin.cloud/servers/core-keeper](https://gamerwin.cloud/servers/core-keeper) |
| **Vintage Story** | [`serverconfig.json`](./configs/vintage-story/serverconfig.json) | 12 GB (8 players) | `42420 TCP/UDP` | [gamerwin.cloud/servers/vintage-story](https://gamerwin.cloud/servers/vintage-story) |
| **Satisfactory** | [`Engine.ini`](./configs/satisfactory/Engine.ini) | 16 GB (4 players) | `7777 TCP/UDP` | [gamerwin.cloud/servers/satisfactory](https://gamerwin.cloud/servers/satisfactory) |
| **Terraria** | [`serverconfig.txt`](./configs/terraria/serverconfig.txt) | 6 GB (6 players) | `7777 TCP` | [gamerwin.cloud/servers/terraria](https://gamerwin.cloud/servers/terraria) |
| **Don't Starve Together** | [`cluster.ini`](./configs/dont-starve-together/cluster.ini) | 8 GB (6 players) | `10998–10999 UDP` | [gamerwin.cloud/servers/dont-starve-together](https://gamerwin.cloud/servers/dont-starve-together) |
| **Abiotic Factor** | [`start_abiotic_server.sh`](./configs/abiotic-factor/start_abiotic_server.sh) | 10 GB (6 players) | `7777 UDP (+ 27015 UDP query)` | [gamerwin.cloud/servers/abiotic-factor](https://gamerwin.cloud/servers/abiotic-factor) |
| **Sons of the Forest** | [`dedicatedserver.cfg`](./configs/sons-of-the-forest/dedicatedserver.cfg) | 12 GB (8 players) | `8766 UDP (game) + 27016 UDP (query) + 9700 UDP (blob)` | [gamerwin.cloud/servers/sons-of-the-forest](https://gamerwin.cloud/servers/sons-of-the-forest) |
| **Soulmask** | [`GameUserSettings.ini`](./configs/soulmask/GameUserSettings.ini) | 20 GB (10 players) | `8777 UDP (game) + 27015 UDP (query)` | [gamerwin.cloud/servers/soulmask](https://gamerwin.cloud/servers/soulmask) |
| **ARK: Survival Evolved** | [`GameUserSettings.ini`](./configs/ark-survival-evolved/GameUserSettings.ini) | 16 GB (10 players) | `7777–7778 UDP (game) + 27015 UDP (query)` | [gamerwin.cloud/servers/ark-survival-evolved](https://gamerwin.cloud/servers/ark-survival-evolved) |
| **Counter-Strike 2** | [`server.cfg`](./configs/counter-strike-2/server.cfg) | 6 GB (10 players) | `27015 UDP/TCP (game + RCON)` | [gamerwin.cloud/servers/counter-strike-2](https://gamerwin.cloud/servers/counter-strike-2) |
| **Rust** | [`start_rust_server.sh`](./configs/rust/start_rust_server.sh) | 20 GB (20 players) | `28015 UDP (game) + 28016 TCP (RCON) + 28082 TCP (Rust+)` | [gamerwin.cloud/servers/rust](https://gamerwin.cloud/servers/rust) |
| **DayZ** | [`serverDZ.cfg`](./configs/dayz/serverDZ.cfg) | 16 GB (16 players) | `2302–2305 UDP (game/query) + 27016 UDP (Steam query)` | [gamerwin.cloud/servers/dayz](https://gamerwin.cloud/servers/dayz) |
| **Hytale** | [`server-config.json`](./configs/hytale/server-config.json) | 16 GB (8 players) | `5520 UDP (verify live patch port notes)` | [gamerwin.cloud/servers/hytale](https://gamerwin.cloud/servers/hytale) |
| **Windrose** | [`server_settings.json`](./configs/windrose/server_settings.json) | 10 GB (6 players) | `7777 UDP (+ 27015 UDP query)` | [gamerwin.cloud/servers/windrose](https://gamerwin.cloud/servers/windrose) |
| **RuneScape: Dragonwilds** | [`ServerSettings.ini`](./configs/runescape-dragonwilds/ServerSettings.ini) | 16 GB (6 players) | `7777 UDP (+ 27015 UDP query)` | [gamerwin.cloud/servers/runescape-dragonwilds](https://gamerwin.cloud/servers/runescape-dragonwilds) |

## Additional Reference Docs

- **[PORTS.md](./PORTS.md)** & **[`ports.json`](./ports.json)** — Complete UDP/TCP port reference for all 25 games
- **[MODPACKS.md](./MODPACKS.md)** — RAM recommendations & optimization tips for 12 popular heavy modpacks

## Contributing & Corrections

Spot a patch change in default ports, config keys, or RAM floors? Open a PR or issue—all formulas and configs aim to stay transparent and up to date with official developer documentation.

## License

MIT — free to copy, modify, and self-host.
