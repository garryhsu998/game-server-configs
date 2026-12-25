#!/usr/bin/env bash
# Recommended RAM: 10 GB | Map Size: 3500 | Max Players: 20
./RustDedicated -batchmode \
  +server.port 28015 \
  +server.level "Procedural Map" \
  +server.worldsize 3500 \
  +server.maxplayers 20 \
  +server.hostname "My Rust Server" \
  +server.saveinterval 900 \
  +rcon.port 28016 +rcon.password "CHANGE_ME_STRONG_RCON" +rcon.web 1 \
  +app.port 28082
