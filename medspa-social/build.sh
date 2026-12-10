#!/usr/bin/env bash
# Rebuild the Fiverr gig video + thumbnails from the rendered reels and carousels.
set -euo pipefail
cd "$(dirname "$0")"
counts="{"
for r in spa-facial-treatment spa-massage spa-nail-studio spa-glow-tech hydrafacial botox-myths holiday-glow; do
  f=output/reels/$r.mp4; [ -f "$f" ] || f=output/reels/reel-$r.mp4
  rm -rf build/frames/$r; mkdir -p build/frames/$r
  ffmpeg -loglevel error -y -i "$f" -vf scale=540:960 -q:v 3 build/frames/$r/%04d.jpg
  counts+="\"$r\":$(ls build/frames/$r | wc -l),"
done
echo "window.__counts=${counts%,}};" > build/frames/counts.js
mkdir -p output/fiverr
node render.js video src/gig-showcase.html build/gig-video-silent.mp4
ffmpeg -loglevel error -y -i build/gig-video-silent.mp4 -i build/music/gig.mp3 -map 0:v -map 1:a -c:v copy \
  -af "afade=t=in:d=1,afade=t=out:st=29.5:d=2.5,volume=0.8" -c:a aac -b:a 192k -shortest -movflags +faststart output/fiverr/gig-video.mp4
node render.js slides src/gig-thumbnails.html build/thumbs
cp build/thumbs/slide-01.png output/fiverr/gig-thumbnail-1.png
cp build/thumbs/slide-02.png output/fiverr/gig-thumbnail-2.png
