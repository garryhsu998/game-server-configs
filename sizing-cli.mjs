#!/usr/bin/env node
// Zero-dependency CLI dedicated game server RAM, CPU, NVMe & upload estimator.
// Full browser UI + config generator: https://gamerwin.cloud

const GAMES = [
  {
    "slug": "palworld",
    "name": "Palworld",
    "defaultPlayers": 8,
    "maxPlayers": 32,
    "baseRamGb": 10,
    "ramPerPlayerGb": 0.9,
    "lightModMultiplier": 1.15,
    "heavyModMultiplier": 1.35,
    "midWorldAddGb": 4,
    "lateWorldAddGb": 8,
    "minRamFloorGb": 16,
    "baseCpuCores": 4,
    "heavyCpuCores": 8,
    "baseSsdGb": 25,
    "ssdPerWorldGb": 6,
    "uploadMbpsPerPlayer": 1.5,
    "defaultPort": "8211 UDP (plus 27015 UDP query)"
  },
  {
    "slug": "enshrouded",
    "name": "Enshrouded",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 10,
    "ramPerPlayerGb": 0.55,
    "lightModMultiplier": 1.1,
    "heavyModMultiplier": 1.25,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 16,
    "baseCpuCores": 6,
    "heavyCpuCores": 8,
    "baseSsdGb": 30,
    "ssdPerWorldGb": 2,
    "uploadMbpsPerPlayer": 2,
    "defaultPort": "15637 UDP (game/query)"
  },
  {
    "slug": "minecraft",
    "name": "Minecraft",
    "defaultPlayers": 8,
    "maxPlayers": 64,
    "baseRamGb": 2.5,
    "ramPerPlayerGb": 0.25,
    "lightModMultiplier": 1.6,
    "heavyModMultiplier": 2.6,
    "midWorldAddGb": 1,
    "lateWorldAddGb": 2,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 15,
    "ssdPerWorldGb": 10,
    "uploadMbpsPerPlayer": 0.8,
    "defaultPort": "25565 TCP (Java) / 19132 UDP (Bedrock)"
  },
  {
    "slug": "valheim",
    "name": "Valheim",
    "defaultPlayers": 6,
    "maxPlayers": 10,
    "baseRamGb": 3,
    "ramPerPlayerGb": 0.35,
    "lightModMultiplier": 1.3,
    "heavyModMultiplier": 1.7,
    "midWorldAddGb": 1,
    "lateWorldAddGb": 2,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 10,
    "ssdPerWorldGb": 2,
    "uploadMbpsPerPlayer": 0.7,
    "defaultPort": "2456–2458 UDP"
  },
  {
    "slug": "factorio",
    "name": "Factorio",
    "defaultPlayers": 6,
    "maxPlayers": 32,
    "baseRamGb": 2.5,
    "ramPerPlayerGb": 0.2,
    "lightModMultiplier": 1.4,
    "heavyModMultiplier": 2.2,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 6,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 15,
    "ssdPerWorldGb": 4,
    "uploadMbpsPerPlayer": 1.5,
    "defaultPort": "34197 UDP"
  },
  {
    "slug": "farming-simulator-25",
    "name": "Farming Simulator 25",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 4,
    "ramPerPlayerGb": 0.35,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.5,
    "midWorldAddGb": 1,
    "lateWorldAddGb": 2,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 4,
    "baseSsdGb": 35,
    "ssdPerWorldGb": 15,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "10823 TCP/UDP (+ 8080 web panel)"
  },
  {
    "slug": "7-days-to-die",
    "name": "7 Days to Die",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.65,
    "lightModMultiplier": 1.25,
    "heavyModMultiplier": 1.6,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 25,
    "ssdPerWorldGb": 8,
    "uploadMbpsPerPlayer": 1.2,
    "defaultPort": "26900 TCP/UDP (26900–26903 UDP)"
  },
  {
    "slug": "ark-survival-ascended",
    "name": "ARK: Survival Ascended",
    "defaultPlayers": 10,
    "maxPlayers": 40,
    "baseRamGb": 12,
    "ramPerPlayerGb": 0.5,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 3,
    "lateWorldAddGb": 6,
    "minRamFloorGb": 16,
    "baseCpuCores": 4,
    "heavyCpuCores": 8,
    "baseSsdGb": 40,
    "ssdPerWorldGb": 15,
    "uploadMbpsPerPlayer": 1.5,
    "defaultPort": "7777–7778 UDP"
  },
  {
    "slug": "v-rising",
    "name": "V Rising",
    "defaultPlayers": 8,
    "maxPlayers": 40,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.35,
    "lightModMultiplier": 1.15,
    "heavyModMultiplier": 1.35,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 15,
    "ssdPerWorldGb": 4,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "9876–9877 UDP"
  },
  {
    "slug": "project-zomboid",
    "name": "Project Zomboid",
    "defaultPlayers": 8,
    "maxPlayers": 32,
    "baseRamGb": 4,
    "ramPerPlayerGb": 0.55,
    "lightModMultiplier": 1.3,
    "heavyModMultiplier": 1.65,
    "midWorldAddGb": 1.5,
    "lateWorldAddGb": 3,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 20,
    "ssdPerWorldGb": 8,
    "uploadMbpsPerPlayer": 1.2,
    "defaultPort": "16261–16262 UDP"
  },
  {
    "slug": "core-keeper",
    "name": "Core Keeper",
    "defaultPlayers": 4,
    "maxPlayers": 8,
    "baseRamGb": 2.5,
    "ramPerPlayerGb": 0.3,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 0.5,
    "lateWorldAddGb": 1.5,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 10,
    "ssdPerWorldGb": 2,
    "uploadMbpsPerPlayer": 0.5,
    "defaultPort": "Game ID / Steam Relay (no port forward needed in relay mode)"
  },
  {
    "slug": "vintage-story",
    "name": "Vintage Story",
    "defaultPlayers": 8,
    "maxPlayers": 24,
    "baseRamGb": 4,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.25,
    "heavyModMultiplier": 1.6,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 6,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 20,
    "ssdPerWorldGb": 10,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "42420 TCP/UDP"
  },
  {
    "slug": "satisfactory",
    "name": "Satisfactory",
    "defaultPlayers": 4,
    "maxPlayers": 16,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.5,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 4,
    "lateWorldAddGb": 8,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 25,
    "ssdPerWorldGb": 6,
    "uploadMbpsPerPlayer": 1.5,
    "defaultPort": "7777 TCP/UDP"
  },
  {
    "slug": "terraria",
    "name": "Terraria",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 2,
    "ramPerPlayerGb": 0.15,
    "lightModMultiplier": 1.5,
    "heavyModMultiplier": 2.2,
    "midWorldAddGb": 0.5,
    "lateWorldAddGb": 1.5,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 8,
    "ssdPerWorldGb": 2,
    "uploadMbpsPerPlayer": 0.5,
    "defaultPort": "7777 TCP"
  },
  {
    "slug": "dont-starve-together",
    "name": "Don't Starve Together",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 3,
    "ramPerPlayerGb": 0.3,
    "lightModMultiplier": 1.25,
    "heavyModMultiplier": 1.6,
    "midWorldAddGb": 1,
    "lateWorldAddGb": 2.5,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 12,
    "ssdPerWorldGb": 3,
    "uploadMbpsPerPlayer": 0.6,
    "defaultPort": "10998–10999 UDP"
  },
  {
    "slug": "abiotic-factor",
    "name": "Abiotic Factor",
    "defaultPlayers": 6,
    "maxPlayers": 12,
    "baseRamGb": 4.5,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 1.5,
    "lateWorldAddGb": 3,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 4,
    "baseSsdGb": 18,
    "ssdPerWorldGb": 4,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "7777 UDP (+ 27015 UDP query)"
  },
  {
    "slug": "sons-of-the-forest",
    "name": "Sons of the Forest",
    "defaultPlayers": 8,
    "maxPlayers": 16,
    "baseRamGb": 4.5,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 1.5,
    "lateWorldAddGb": 3.5,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 18,
    "ssdPerWorldGb": 3,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "8766 UDP (game) + 27016 UDP (query) + 9700 UDP (blob)"
  },
  {
    "slug": "soulmask",
    "name": "Soulmask",
    "defaultPlayers": 10,
    "maxPlayers": 50,
    "baseRamGb": 8,
    "ramPerPlayerGb": 0.65,
    "lightModMultiplier": 1.15,
    "heavyModMultiplier": 1.35,
    "midWorldAddGb": 3,
    "lateWorldAddGb": 7,
    "minRamFloorGb": 12,
    "baseCpuCores": 4,
    "heavyCpuCores": 8,
    "baseSsdGb": 25,
    "ssdPerWorldGb": 5,
    "uploadMbpsPerPlayer": 1.3,
    "defaultPort": "8777 UDP (game) + 27015 UDP (query)"
  },
  {
    "slug": "ark-survival-evolved",
    "name": "ARK: Survival Evolved",
    "defaultPlayers": 10,
    "maxPlayers": 70,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.35,
    "heavyModMultiplier": 1.85,
    "midWorldAddGb": 2.5,
    "lateWorldAddGb": 6,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 35,
    "ssdPerWorldGb": 10,
    "uploadMbpsPerPlayer": 1.2,
    "defaultPort": "7777–7778 UDP (game) + 27015 UDP (query)"
  },
  {
    "slug": "counter-strike-2",
    "name": "Counter-Strike 2",
    "defaultPlayers": 10,
    "maxPlayers": 32,
    "baseRamGb": 2.5,
    "ramPerPlayerGb": 0.12,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 0.5,
    "lateWorldAddGb": 1,
    "minRamFloorGb": 4,
    "baseCpuCores": 2,
    "heavyCpuCores": 4,
    "baseSsdGb": 45,
    "ssdPerWorldGb": 5,
    "uploadMbpsPerPlayer": 1.2,
    "defaultPort": "27015 UDP/TCP (game + RCON)"
  },
  {
    "slug": "rust",
    "name": "Rust",
    "defaultPlayers": 20,
    "maxPlayers": 100,
    "baseRamGb": 8,
    "ramPerPlayerGb": 0.25,
    "lightModMultiplier": 1.25,
    "heavyModMultiplier": 1.55,
    "midWorldAddGb": 4,
    "lateWorldAddGb": 8,
    "minRamFloorGb": 10,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 25,
    "ssdPerWorldGb": 6,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "28015 UDP (game) + 28016 TCP (RCON) + 28082 TCP (Rust+)"
  },
  {
    "slug": "dayz",
    "name": "DayZ",
    "defaultPlayers": 16,
    "maxPlayers": 60,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.3,
    "lightModMultiplier": 1.3,
    "heavyModMultiplier": 1.7,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 5,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 30,
    "ssdPerWorldGb": 8,
    "uploadMbpsPerPlayer": 1.1,
    "defaultPort": "2302–2305 UDP (game/query) + 27016 UDP (Steam query)"
  },
  {
    "slug": "hytale",
    "name": "Hytale",
    "defaultPlayers": 8,
    "maxPlayers": 32,
    "baseRamGb": 4.5,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.3,
    "heavyModMultiplier": 1.75,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 20,
    "ssdPerWorldGb": 6,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "5520 UDP (verify live patch port notes)"
  },
  {
    "slug": "windrose",
    "name": "Windrose",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 4.5,
    "ramPerPlayerGb": 0.45,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.5,
    "midWorldAddGb": 1.5,
    "lateWorldAddGb": 3.5,
    "minRamFloorGb": 6,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 20,
    "ssdPerWorldGb": 4,
    "uploadMbpsPerPlayer": 1,
    "defaultPort": "7777 UDP (+ 27015 UDP query)"
  },
  {
    "slug": "runescape-dragonwilds",
    "name": "RuneScape: Dragonwilds",
    "defaultPlayers": 6,
    "maxPlayers": 16,
    "baseRamGb": 6,
    "ramPerPlayerGb": 0.5,
    "lightModMultiplier": 1.2,
    "heavyModMultiplier": 1.45,
    "midWorldAddGb": 2,
    "lateWorldAddGb": 4,
    "minRamFloorGb": 8,
    "baseCpuCores": 4,
    "heavyCpuCores": 6,
    "baseSsdGb": 20,
    "ssdPerWorldGb": 4,
    "uploadMbpsPerPlayer": 1.1,
    "defaultPort": "7777 UDP (+ 27015 UDP query)"
  }
];
const RAM_TIERS = [4, 6, 8, 10, 12, 16, 20, 24, 32, 48, 64];

function snapRam(raw, floor) {
  const target = Math.max(raw, floor);
  for (const t of RAM_TIERS) if (t >= target) return t;
  return 64;
}

const args = process.argv.slice(2);
if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log("Usage: node sizing-cli.mjs <game-slug> [players] [vanilla|light|heavy] [fresh|mid|late]");
  console.log("       node sizing-cli.mjs --list");
  console.log("Example: node sizing-cli.mjs palworld 8 light mid");
  process.exit(0);
}

if (args.includes("--list")) {
  for (const g of GAMES) {
    console.log(`${g.slug.padEnd(24)} ${g.name} (floor ${g.minRamFloorGb} GB, max ${g.maxPlayers} players)`);
  }
  process.exit(0);
}

const slug = args[0].toLowerCase();
const g = GAMES.find((x) => x.slug === slug);
if (!g) {
  console.error(`Unknown game "${slug}". Run "node sizing-cli.mjs --list" to see all ${GAMES.length} supported games.`);
  process.exit(1);
}

const players = Math.max(1, Math.min(g.maxPlayers, parseInt(args[1] || String(g.defaultPlayers), 10) || g.defaultPlayers));
const modLoad = ["vanilla", "light", "heavy"].includes(args[2]) ? args[2] : "vanilla";
const worldScale = ["fresh", "mid", "late"].includes(args[3]) ? args[3] : "mid";

const modMult = modLoad === "heavy" ? g.heavyModMultiplier : modLoad === "light" ? g.lightModMultiplier : 1.0;
const worldGb = worldScale === "late" ? g.lateWorldAddGb : worldScale === "mid" ? g.midWorldAddGb : 0;
const playerGb = +(players * g.ramPerPlayerGb).toFixed(2);
const preMod = g.baseRamGb + playerGb + worldGb;
const modExtra = +(preMod * (modMult - 1)).toFixed(2);
const osHeadroom = preMod >= 10 ? 2 : 1;
const rawRam = +(preMod + modExtra + osHeadroom).toFixed(1);
const recRam = snapRam(rawRam, g.minRamFloorGb);
const heavy = players > Math.ceil(g.maxPlayers * 0.45) || modLoad === "heavy" || worldScale === "late";
const cpuCores = heavy ? g.heavyCpuCores : g.baseCpuCores;
const ssdGb = Math.ceil((g.baseSsdGb + g.ssdPerWorldGb * (worldScale === "late" ? 2 : worldScale === "mid" ? 1.4 : 1)) * 1.6);
const uploadMbps = Math.max(4, +(players * g.uploadMbpsPerPlayer).toFixed(1));
const isJvm = g.slug === "minecraft" || g.slug === "project-zomboid";
const heapGb = isJvm ? Math.max(2, recRam - (recRam >= 12 ? 2 : 1)) : null;

console.log(`\n=== ${g.name} Dedicated Server Sizing ===`);
console.log(`Input:        ${players} players | mods=${modLoad} | world=${worldScale}`);
console.log(`Host RAM:     ${recRam} GB (calculated ${rawRam} GB incl. +${osHeadroom} GB OS headroom)`);
if (heapGb) console.log(`JVM Heap:     -Xms${heapGb}G -Xmx${heapGb}G`);
console.log(`CPU:          ${cpuCores}+ high-clock vCores`);
console.log(`NVMe Storage: ${ssdGb} GB (incl. ~1.6x rolling backups)`);
console.log(`Upload Speed: ~${uploadMbps} Mbps steady upstream`);
console.log(`Ports:        ${g.defaultPort}`);
console.log(`Web Calc:     https://gamerwin.cloud/servers/${g.slug}\n`);
