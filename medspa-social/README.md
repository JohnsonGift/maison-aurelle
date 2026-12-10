# Med spa Instagram content: Fiverr portfolio kit

Finished files are in `output/`. The gig listing copy (title, description, packages, tags, FAQ) is in [GIG.md](GIG.md).

## Editing and re-rendering

Each design is a plain HTML file in `src/`. Change any text, price or colour there and render again. You need Node with Playwright, and ffmpeg.

```bash
node render.js video src/reel-hydrafacial.html output/reels/reel-hydrafacial.mp4
node render.js slides src/carousel-which-facial.html output/carousels/which-facial
node render.js video "src/carousel-preview.html?dir=../output/carousels/which-facial&n=6" output/carousels/carousel-which-facial-preview.mp4
python3 footage_reels.py build   # real-footage spa Reels (clips listed in CREDITS.md, downloaded to build/clips)
./build.sh   # rebuilds the gig video and thumbnails from the reels and carousels
```

The brand colours are CSS variables at the top of `src/base.css`. The fonts are Cormorant Garamond and Jost, both under the SIL Open Font License.
