#!/usr/bin/env bash
# Rebuild the Fiverr gig video + thumbnails from the rendered reels and carousels.
set -euo pipefail
cd "$(dirname "$0")"
for r in hydrafacial botox-myths holiday-glow; do
  mkdir -p build/frames/$r
  ffmpeg -loglevel error -y -i output/reels/reel-$r.mp4 -vf scale=540:960 -q:v 3 build/frames/$r/%04d.jpg
done
mkdir -p output/fiverr
node render.js video src/gig-showcase.html output/fiverr/gig-video.mp4
node render.js slides src/gig-thumbnails.html build/thumbs
cp build/thumbs/slide-01.png output/fiverr/gig-thumbnail-1.png
cp build/thumbs/slide-02.png output/fiverr/gig-thumbnail-2.png
