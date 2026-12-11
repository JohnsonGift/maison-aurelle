---
name: feature-film
description: Produce a Storefront feature film (abstract motion graphics, captions, no voiceover) in this Remotion project from a written feature brief. Use when someone supplies a feature brief, storyboard or caption list and wants a video, cutdown, aspect-ratio version or revision in the house style.
---

# Storefront feature film: production skill

**House style name: "Paper & Ink"**: warm paper, #434343 ink, serif captions with one italic word, abstract cards, named cursors, orbiting card ring, whip and fly-through transitions.

You are producing a short, evergreen, caption-led motion-graphics film in this Remotion
project. The brand system and components already exist. **Compose from them. Never restyle inline.**

## 0. Inputs you need (ask only for what is missing)
1. Feature brief: what the feature does, who it's for, and the single benefit.
2. Use cases (max 4): each one is "a thing moves from A to B and something useful happens".
3. Approved caption list, if the client has one (otherwise draft one; see §3).
4. Length (≤ 60 s) and formats (16:9 master; 1:1; 9:16; 15 s cutdown).

## 1. Master prompt (how to think about the film)
> Turn the feature into a sequence of *objects that move with purpose*. Each scene shows one
> cause → effect: a content card, lead or record leaves a source, travels along a connector,
> and arrives somewhere that becomes more useful because of it. Captions say the benefit in
> plain, conversational words; visuals prove it. A viewer with the sound off and no prior
> knowledge must be able to say what the feature does after one watch.

## 2. Brand system (`src/brand/tokens.ts`)
- Ink `#434343` replaces black everywhere. Paper `#F6F4F0` background. White cards.
  Sand/stone neutrals for image placeholders. No other hues, no gradients except the soft paper glow.
- Type: **Source Serif 4** Light/Regular for captions & titles (italic = emphasis, once per line max);
  **Inter** for UI labels, sub-lines and micro labels. Fonts are OFL and bundled in `public/fonts`.
- Cards: radius 22, soft long shadow, abstract geometry only. **No screenshots, no real UI, no third-party logos**:
  name destinations generically ("Your CRM", "Your website", "Workflows", "AI tools").

### Clarity rules (non-negotiable)
- Flat paper background: no grain, no noise, no dot grid behind text.
- Serif SemiBold (600) for headlines, captions and title; sans labels 700, sub-lines 600. Never use Light (300) on screen.
- Minimum on-screen text: 20 px labels, 30 px sub-lines, 64 px captions at 1920×1080.
- Cards carry a 1.5 px hairline border so edges stay crisp; placeholder bars at ≥ 20% ink.
- Blur is only for motion (entrances, whips, travel). Nothing readable may stay blurred once it has settled.
- Render at 2× (`--scale=2`, 4K) and downscale to 1080p with lanczos: supersampled, crisp edges. PNG frames, CRF 12; web encode at CRF 18.
- Pacing: every caption fully readable for ≥ 1.5 s after it lands; max 3 cycling words in an opening; typed text ≤ 30 characters.

## 3. Caption style
- One idea per line, ≤ 9 words, sentence case, ending punctuation.
- Conversational, second person ("your listing", "your CRM").
- Two-part lines may bridge scenes with an ellipsis: "A buyer enquires on your listing…" / "…and the lead lands in your CRM, *automatically.*"
- **Evergreen:** never use "new", "now", "just launched", "introducing", "latest", years, version numbers, or prices.
- Avoid jargon in captions; technical words (API, webhook, MCP) may appear only as small node labels.
- Readability: hold every line at least `dur.holdMin` (1.5 s) after the last word lands. Rule of thumb: 0.3 s per word + 1 s.

## 4. Storyboard structure (60 s master)
| Beat | Time | Content |
|---|---|---|
| Hook | 0–4 s | Opening line + the three content types (cards) |
| Title | 4–8 s | Cards converge into the hub; title + sub; four destination nodes draw on |
| Use case 1 | 8–19 s | Products & articles → your website |
| Use case 2 | 19–30 s | Buyer enquiry → your CRM |
| Use case 3 | 30–41 s | Lead → automated follow-up workflow |
| Use case 4 | 41–52 s | Data → AI tools via API / webhook / MCP |
| End | 52–60 s | Hub + all nodes lit, summary line, end card |
Transitions between use cases are **camera pushes into the next node** (see `TitleRing` fly-in and `Opening` whip).
Write the storyboard as data in `src/storyboard/<film>.ts`: scenes `{from, duration}` and all copy strings.

## 5. Animation conventions
- Two curves: `ease.out` for entrances, `ease.inOut` for travel and camera. `ease.in` only for exits.
- Entrances: fade + 20–40 px rise + slight blur clearing (Caption does this per word).
- Stagger: words 3–4 f, items 5–7 f. Travel 30–40 f. Connector draw-on 26–30 f.
- One focal motion at a time. Nothing moves without a reason; ambient motion is limited to the dot-grid drift and grain.
- Every arrival gets an acknowledgement: highlight, check chip, or node fill. Then settle (ink → soft).
- Overlap scenes by ~20 f so transitions are continuous (push-out over fade-in).
- Directions: `minimal` (tweens, longer holds) vs `energetic` (springs, faster staggers, ink→paper wipe).
  Keep the chosen direction consistent across the whole film.

## 5b. Reference-film techniques (house style)
- Opening: one short centred serif line on paper; a single italic word **cycles** (blur up/out, blur up/in) while related objects gather around it.
- People are shown as **named cursors** (`Cursor`: "Buyer", "Sales team"), never as illustrated characters.
- Title: a **ring of content cards** orbits the title (depth scale, depth-of-field blur, motion blur while spinning), then the camera **flies into** one card.
- Transitions: **whip pans** with directional motion blur (`MotionBlur`), or zoom-through with blur.
- Interactions are performed: the cursor clicks (ring pulse), text is **typed** with a caret, buttons press.
- Emphasised caption words can get a small geometric **burst** (`Burst`).
- Panels may carry a gentle 3D tilt that settles (`perspective` + `rotateY`).

## 6. Component library (`src/components`)
`Backdrop`, `Caption`, `Cursor`, `MotionBlur`, `Burst`, `ContentCard (product|article|lead|video|stats|trust)`, `Connector` (draw-on + travelling pulse),
`Node (site|crm|flow|ai)`, `Chip`, `EnquiryForm`, `CrmPanel`. Helpers: `tween`, `sCurve`, `cubic`, `At`.
Add a component when a new abstract object is needed (e.g. `WorkflowSteps`, `ApiTerminal`), using tokens only.
Expected additions for the full film: `EndCard`, `WorkflowSteps`, `ApiPanel`, `WebsiteFrame`.

## 7. Workflow
1. Draft `src/storyboard/<film>.ts` (copy + timings). Get captions approved **before** animating.
2. Build/extend scenes in `src/scenes/`, one file per beat; compose in `src/compositions/`.
3. Register compositions in `src/Root.tsx` (16:9 1920×1080; 1:1 1080×1080; 9:16 1080×1920 via layout props).
4. Check with stills: `npx remotion still src/index.ts <Id> out/check.jpg --frame=N --scale=0.5`.
   Review a contact sheet at every caption landing and every arrival.
5. Render (see §8). Run the silent comprehension test (README), revise copy in storyboard data only.

## 8. Rendering
```bash
npm run render:sample                      # 16:9 master, CRF 12
npx remotion render src/index.ts <Id> out/<name>.mp4 --codec=h264 --crf=16
# web-ready (fast start, small):
ffmpeg -i out/<name>.mp4 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart out/<name>-web.mp4
npx remotion still src/index.ts <Id> out/thumbnail.jpg --frame=<title frame> && ffmpeg -i out/thumbnail.jpg -quality 88 out/thumbnail.webp
```
On machines without a downloadable Chrome, set `REMOTION_CHROME=/path/to/chrome-headless-shell`.

## 9. Definition of done
- [ ] ≤ 60 s, no forbidden dated words, no logos/screenshots, no pure black.
- [ ] Every caption readable at 1× speed with sound off.
- [ ] Each use case shows source → travel → arrival → acknowledgement.
- [ ] Music licence recorded in `LICENSING.md`.
- [ ] 16:9 master, web MP4 (+faststart), WebP/JPG thumbnail exported.
