# Storefront feature film: Remotion project

Editable source for the Storefront integrations film. Motion design system, storyboard-as-data and a reusable Claude skill.

## Setup
```bash
npm install
npm run studio          # live preview & timeline scrubbing in the browser
```

## Render
```bash
npm run render:sample      # 15 s style sample → out/storefront-style-sample.mp4
npm run render:minimal     # 5 s direction A (restrained)
npm run render:energetic   # 5 s direction B (energetic)
npm run still:thumb        # thumbnail
```
Web encode and thumbnail commands: see `.claude/skills/feature-film/SKILL.md` §8.

## Structure
```
src/brand/        tokens (colour, type, easing, durations) + font loading
src/components/   Backdrop, Caption, Cursor, MotionBlur, Burst, ContentCard, Connector, Node, Chip, EnquiryForm, CrmPanel
src/scenes/       Opening (cycling line) → TitleRing (orbiting cards) → LeadToCrm
src/storyboard/   copy + timings as data (edit captions here)
src/compositions/ assembled films and direction clips
.claude/skills/feature-film/  reusable production skill (master prompt, brand, captions, conventions)
```

## Making a second film
Open Claude Code in this folder and say: *"Use the feature-film skill. Here is the brief: …"*.
The skill drafts a storyboard file first for approval, then composes scenes from the existing components.

## Silent comprehension test
Show the muted film once to 3–4 people unfamiliar with the feature. Ask:
1. What does this let a Storefront customer do?  2. Where can a buyer enquiry end up?  3. Was any caption too fast or unclear?
Log answers in `briefs/comprehension-test.md`; change copy in `src/storyboard/` only.
