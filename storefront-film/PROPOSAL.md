# Proposal draft: Storefront feature film

> Draft for you to edit before sending. Fill in the [brackets]. The portfolio links must be your own work.

Hi [name],

I've already built the trial sample in Remotion with Claude Code, so you can judge the workflow and the result together:

- **15 s style sample** (opening line → title reveal → buyer lead moving into a CRM): [link]
- **Two 5 s directions**: A *Restrained minimal* [link] · B *Energetic*, with springs, faster staggers and an ink-to-paper wipe [link]
- **Source**: a Remotion project with a token-based brand system, reusable components (content cards, connectors, nodes, captions, CRM panel, enquiry form), storyboard-as-data and a Claude skill [repo/zip link]

The style is warm paper, `#434343` ink instead of black, a light serif for captions with italic emphasis, Inter for labels, and abstract geometry only, with no screenshots or logos. The captions are evergreen: no "new", "now" or "introducing".

## Relevant work
1. [link: your abstract SaaS / motion piece]
2. [link]
3. [link]

## Workflow: AI-assisted vs manually polished
| Stage | How |
|---|---|
| Storyboard and captions | I draft them in a data file (`src/storyboard/*.ts`) with Claude. You approve the copy before any animation work. |
| Components and scenes | Written in React/Remotion with Claude Code, inside a fixed brand system (tokens for colour, type, easing and durations). |
| Timing, easing, composition, typography | Polished by hand frame by frame in Remotion Studio, checked with contact sheets at every caption landing and arrival. |
| Music | A licensed library track, chosen with you and cut to the sync points (title, travel, arrival). The sample uses an original placeholder bed. |
| Rendering | Deterministic CLI renders: 16:9 master, a web MP4 with fast start, and a WebP thumbnail. |

Because everything is code, a caption change is a one-line edit and re-render, and aspect ratios and cutdowns reuse the same scenes.

## Reusable skill
`.claude/skills/feature-film/SKILL.md` contains the master prompt, brand system, caption rules, 60 s storyboard structure, animation conventions, component catalogue, render commands and a definition of done. With a new brief, your team runs Claude Code in the project, the skill drafts the storyboard for approval, and the film is composed from the existing components.

## Pricing
| Item | Price |
|---|---|
| Full 60 s 16:9 master, source, skill, setup guide, handover demo (second-brief walkthrough) | $400 (as offered) |
| 1:1 adaptation | [$__] |
| 9:16 adaptation | [$__] |
| 15 s social cutdown | [$__] |
| Licensed music track | at cost, around [$__] depending on library and usage |
| Revisions | [2] rounds on captions, timing and graphics included |

## Questions and risks
1. **Storyboard attachment**: it didn't come through with the brief. The sample uses my own copy, which I'll swap for yours.
2. **Product name**: is the feature called "Storefront" on screen, or does it have its own name for the title card?
3. **Use case 4 (APIs, webhooks, MCP)**: should these terms appear on screen as small labels, or only as "AI tools"?
4. **Music**: do you have a library subscription (for licence ownership), or should I license the track?
5. **Remotion licence**: Remotion is free for companies of up to 3 people. Larger companies need a company licence. Please confirm which applies to you.
6. **Scope risk**: there are many approval gates (directions → 15 s pilot → full film → comprehension test → three formats). A fixed timeline per gate, with consolidated feedback per round, will keep this on schedule.

[Your name]
