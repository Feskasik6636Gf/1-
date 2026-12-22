#!/usr/bin/env bash
set -e
T="out-$NAME"
gh release view "$T" >/dev/null 2>&1 || gh release create "$T" --title "$T" --notes "Render results" --prerelease
gh release upload "$T" "$@" --clobber
