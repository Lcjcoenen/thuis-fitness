#!/usr/bin/env bash
# Maakt een video klein genoeg voor de app: 720p, H.264, snel te starten op internet.
# Gebruik: tools/maak-video-klein.sh <invoerbestand> <oefening-id> [--met-geluid]
set -euo pipefail
if [ $# -lt 2 ]; then
  echo "Gebruik: $0 <invoerbestand> <oefening-id> [--met-geluid]" >&2
  exit 1
fi
in="$1"; id="$2"; geluid="-an"
[ "${3:-}" = "--met-geluid" ] && geluid="-c:a aac -b:a 96k"
uit="$(dirname "$0")/../videos/${id}.mp4"
# shellcheck disable=SC2086
ffmpeg -y -i "$in" -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -movflags +faststart $geluid "$uit"
echo "Klaar: $uit ($(du -h "$uit" | cut -f1))"
