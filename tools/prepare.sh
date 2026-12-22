#!/usr/bin/env bash
# Installs what the skill needs on a fresh runner. Each step prints its time, so a slow one is easy to spot.
set -e
step(){ local s=$SECONDS; echo "== $1"; shift; "$@"; echo "== done in $((SECONDS-s)) s"; }
apt_ffmpeg(){
  command -v ffmpeg >/dev/null && return
  sudo rm -f /var/lib/man-db/auto-update
  local o="-qq -o DPkg::Lock::Timeout=60 -o Acquire::Retries=3 -o Acquire::http::Timeout=20"
  for i in 1 2 3; do
    timeout 120 sudo apt-get update $o && timeout 180 sudo DEBIAN_FRONTEND=noninteractive apt-get install -y $o --no-install-recommends ffmpeg >/dev/null && return
    echo "ffmpeg install try $i did not finish"
  done
  return 1
}
export PIP_BREAK_SYSTEM_PACKAGES=1
step ffmpeg apt_ffmpeg
step skill bash inkorama-animation/scripts/setup.sh
