#!/usr/bin/env bash
# Recommended server RAM: 16 GB | JVM heap (-Xms/-Xmx): 14G (leaves 2 GB for OS/metaspace)
java -Xms14G -Xmx14G \
  -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 \
  -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch \
  -XX:G1NewSizePercent=40 -XX:G1MaxNewSizePercent=50 \
  -XX:G1HeapRegionSize=16M -XX:G1ReservePercent=15 \
  -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 \
  -XX:InitiatingHeapOccupancyPercent=20 \
  -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 \
  -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1 \
  -jar server.jar --nogui
