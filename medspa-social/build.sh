#!/usr/bin/env bash
# Rebuild the Fiverr gig video + thumbnails from the rendered reels and carousels.
set -euo pipefail
cd "$(dirname "$0")"
counts="{"
for r in spa-facial-treatment spa-massage spa-nail-studio spa-glow-tech spa-skincare-routine hydrafacial botox-myths holiday-glow; do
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

# Upbeat, beat-synced promo (the main gig video). Music drop is aligned to the reveal at 4.615s;
# the track's quiet breakdown is skipped by splicing a loud section in for the ORDER NOW ending.
node render.js video src/gig-promo.html build/gig-promo-silent.mp4
mv output/fiverr/gig-video.mp4 output/fiverr/gig-video-calm.mp4
ffmpeg -loglevel error -y -i build/gig-promo-silent.mp4 -i build/music/up-250.mp3 -filter_complex \
  "[1:a]atrim=4.565:63.451,asetpts=PTS-STARTPTS[m1];[1:a]atrim=72.60:78.50,asetpts=PTS-STARTPTS[m2];[m1][m2]acrossfade=d=0.04:c1=tri:c2=tri,atrim=0:64.62,afade=t=in:d=0.3,afade=t=out:st=63.2:d=1.4,volume=0.95[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart output/fiverr/gig-video.mp4
