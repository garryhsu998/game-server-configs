#!/usr/bin/env bash
# Recommended host RAM: 6 GB for up to 6 scientists
./AbioticFactorServer.sh \
  -MaxServerPlayers=6 \
  -Port=7777 -QueryPort=27015 \
  -ServerPassword="CHANGE_ME_PASS" \
  -SteamServerName="My Abiotic Factor Server" \
  -WorldSaveName="my_abiotic_factor_server" \
  -AutoSaveInterval=900
