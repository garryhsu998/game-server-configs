# Dedicated Game Server Default Ports (25 Games)

Machine-readable JSON: [`ports.json`](./ports.json) · Interactive UFW / PowerShell / firewalld command builder: **[gamerwin.cloud/server-ports](https://gamerwin.cloud/server-ports)**

| Game | UDP Ports | TCP Ports | Notes | Interactive Calculator |
| :--- | :--- | :--- | :--- | :--- |
| **Palworld** | `8211, 27015` | — | 8211 is game traffic; 27015 is Steam query. Enable 25575 TCP only if using RCON externally. | [Size Palworld](https://gamerwin.cloud/servers/palworld) |
| **Enshrouded** | `15636, 15637` | — | 15637 UDP is primary query/game port; keep 15636 UDP open if using legacy slot mapping. | [Size Enshrouded](https://gamerwin.cloud/servers/enshrouded) |
| **Minecraft (Java & Bedrock)** | `19132` | `25565` | Java Edition uses 25565 TCP; Bedrock / Geyser crossplay uses 19132 UDP. | [Size Minecraft (Java & Bedrock)](https://gamerwin.cloud/servers/minecraft) |
| **Valheim** | `2456-2458` | — | Valheim requires the contiguous 3-port UDP range 2456–2458 unless running Steam PlayFab crossplay. | [Size Valheim](https://gamerwin.cloud/servers/valheim) |
| **Factorio** | `34197` | — | Single UDP port 34197 handles multiplayer traffic; RCON (27015 TCP) should stay bound to localhost. | [Size Factorio](https://gamerwin.cloud/servers/factorio) |
| **Farming Simulator 25** | `10823` | `8080, 10823` | 10823 TCP/UDP for game sessions; 8080 TCP for the dedicated web administration panel. | [Size Farming Simulator 25](https://gamerwin.cloud/servers/farming-simulator-25) |
| **7 Days to Die** | `26900-26903` | `26900` | 26900 TCP + 26900–26903 UDP cover LiteNetLib and Steam networking. | [Size 7 Days to Die](https://gamerwin.cloud/servers/7-days-to-die) |
| **ARK: Survival Ascended** | `7777-7778, 27015` | — | 7777–7778 UDP for game traffic + 27015 UDP for query. Open 27020 TCP only for remote RCON. | [Size ARK: Survival Ascended](https://gamerwin.cloud/servers/ark-survival-ascended) |
| **ARK: Survival Evolved** | `7777-7778, 27015` | — | 7777–7778 UDP for game traffic + 27015 UDP for Steam server browser visibility. | [Size ARK: Survival Evolved](https://gamerwin.cloud/servers/ark-survival-evolved) |
| **V Rising** | `9876, 9877` | — | 9876 UDP for game connections and 9877 UDP for server list queries. | [Size V Rising](https://gamerwin.cloud/servers/v-rising) |
| **Project Zomboid** | `16261, 16262` | — | 16261 UDP for initial connection and 16262 UDP for direct player data streams. | [Size Project Zomboid](https://gamerwin.cloud/servers/project-zomboid) |
| **Core Keeper** | `27015` | — | Default Game ID sessions use Steam relay; direct IP hosting uses UDP query/game ports. | [Size Core Keeper](https://gamerwin.cloud/servers/core-keeper) |
| **Vintage Story** | `42420` | `42420` | 42420 TCP + UDP handles all Vintage Story dedicated server traffic. | [Size Vintage Story](https://gamerwin.cloud/servers/vintage-story) |
| **Satisfactory** | `7777` | `7777` | Satisfactory 1.0+ unified both game traffic and the Server Manager API onto port 7777 TCP + UDP. | [Size Satisfactory](https://gamerwin.cloud/servers/satisfactory) |
| **Terraria (Vanilla / tModLoader)** | — | `7777` | 7777 TCP is the default listening port for both Vanilla and tModLoader servers. | [Size Terraria (Vanilla / tModLoader)](https://gamerwin.cloud/servers/terraria) |
| **Don't Starve Together** | `10998, 10999` | — | Separate UDP ports for the Surface (Master) and Caves shard processes. | [Size Don't Starve Together](https://gamerwin.cloud/servers/dont-starve-together) |
| **Abiotic Factor** | `7777, 27015` | — | 7777 UDP for gameplay and 27015 UDP for Steam server queries. | [Size Abiotic Factor](https://gamerwin.cloud/servers/abiotic-factor) |
| **Sons of the Forest** | `8766, 9700, 27016` | — | All three UDP ports (8766 game, 27016 query, 9700 blob sync) are required to avoid join timeouts. | [Size Sons of the Forest](https://gamerwin.cloud/servers/sons-of-the-forest) |
| **Soulmask** | `8777, 27015` | — | 8777 UDP for game traffic + 27015 UDP for Steam query visibility. | [Size Soulmask](https://gamerwin.cloud/servers/soulmask) |
| **Counter-Strike 2** | `27015` | `27015` | 27015 UDP for gameplay + 27015 TCP for RCON. Also requires a Steam GSLT for public play. | [Size Counter-Strike 2](https://gamerwin.cloud/servers/counter-strike-2) |
| **Rust** | `28015` | `28016, 28082` | 28015 UDP game, 28016 TCP RCON, and 28082 TCP for Rust+ mobile companion app. | [Size Rust](https://gamerwin.cloud/servers/rust) |
| **DayZ** | `2302-2305, 27016` | — | 2302–2305 UDP game/BattlEye/query ports plus 27016 UDP for Steam server browser. | [Size DayZ](https://gamerwin.cloud/servers/dayz) |
| **Hytale** | `5520` | — | Default 5520 UDP; verify current patch notes if running pre-release server builds. | [Size Hytale](https://gamerwin.cloud/servers/hytale) |
| **Windrose** | `7777, 27015` | — | 7777 UDP game traffic + 27015 UDP query port. | [Size Windrose](https://gamerwin.cloud/servers/windrose) |
| **RuneScape: Dragonwilds** | `7777, 27015` | — | 7777 UDP game connections + 27015 UDP Steam query. | [Size RuneScape: Dragonwilds](https://gamerwin.cloud/servers/runescape-dragonwilds) |

> **Behind CGNAT?** If your router WAN IP is in `100.64.0.0/10`, standard router port forwarding will not accept incoming connections. See the [Self-Host vs Managed Hosting & CGNAT Guide](https://gamerwin.cloud/self-host-vs-managed).
