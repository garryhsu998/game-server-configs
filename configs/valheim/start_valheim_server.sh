#!/usr/bin/env bash
./valheim_server.x86_64 -name "My Valheim Server" -port 2456 -world "my_valheim_server" \
  -password "CHANGE_ME_5PLUS" -public 0 -saveinterval 900 -backups 4 \
  -backupshort 7200 -backuplong 43200
