#!/usr/bin/env bash
set -e
command -v ffmpeg >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg >/dev/null; }
export PIP_BREAK_SYSTEM_PACKAGES=1
bash inkorama-animation/scripts/setup.sh
