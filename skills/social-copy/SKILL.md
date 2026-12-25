---
name: social-copy
description: "Use when writing social media content: LinkedIn posts, X/Twitter tweets and threads, Instagram captions and carousels, TikTok captions, or engagement replies and comments. Not for paid ads on these platforms (marketing-copy)."
---

# Social Copy

Generates social media copy from a brief using platform-specific constraints, the correct persuasion framework, hook formulas, and mandatory de-slop pass. This skill runs a complete workflow; it does not only list resources.

## Platform Identification

Identify the platform and content format from the brief before anything else. Different platforms require different voices, lengths, and structures.

| Platform | Content format | Framework | Primary reference |
|----------|---------------|-----------|------------------|
| LinkedIn | Single post (thought leadership, announcement, story) | PAS or AIDA | `references/platform-specs.md` |
| LinkedIn | Article preview / teaser | AIDA | `references/platform-specs.md` |
| X/Twitter | Single tweet | 4Us for hooks | `references/platform-specs.md` |
| X/Twitter | Thread | Hook + QUEST | `references/hooks-and-threads.md` |
| Instagram | Caption (product, lifestyle, educational) | BAB or Star-Story-Solution | `references/platform-specs.md` |
| Instagram | Carousel | Hook slide + slide-by-slide flow | `references/hooks-and-threads.md` |
| TikTok | Video description / caption | 4Us for hooks | `references/platform-specs.md` |
| Any platform | Engagement reply / comment | Conversational | `references/engagement-patterns.md` |

When the brief does not specify a platform, ask before proceeding. Platform determines everything: character budget, tone, structure, and CTA type.

## Framework Mapping

Load these files when the workflow requires them.

| Framework | File path | Use for |
|-----------|-----------|---------|
| PAS (Problem-Agitate-Solution) | `../persuasion-frameworks/references/pas.md` | LinkedIn posts, problem-led hooks |
| AIDA | `../persuasion-frameworks/references/aida.md` | LinkedIn posts, article teasers |
| BAB (Before-After-Bridge) | `../persuasion-frameworks/references/bab.md` | Instagram captions, transformation content |
| Star-Story-Solution | `../persuasion-frameworks/references/star-story-solution.md` | Instagram narrative captions, long-form posts |
| QUEST | `../persuasion-frameworks/references/quest.md` | X/Twitter threads, multi-part content |
| 4Us quality check | `../quality-frameworks/references/four-us.md` | Hook lines, short-form copy on any platform |
| Headline patterns | `../headline-formulas/references/proven-patterns.md` | Hook formulas, opening lines |
| Anti-slop | `../quality-frameworks/references/anti-slop.md` | De-slop pass (Step 5, mandatory) |

Load only the files required for the content type at hand. Do not preload all frameworks.

## 7-Step Workflow

### Step 1: Identify platform and content format

Read the brief. Find the platform and content format. Map to a row in the Platform Identification table above.

If the brief has no platform specified, infer from context clues:
- Character count mentioned under 280: X/Twitter
- "Thread" mentioned: X/Twitter thread
- "Carousel" or multiple slides mentioned: Instagram carousel
- "Post" with professional context, industry insights: LinkedIn
- "Caption" with visual description: Instagram
- "Caption" with video description or hooks mentioning watch time: TikTok

If platform is still unclear, stop and ask. Wrong platform means wrong constraints.

### Step 2: Load platform-specs.md

Load `references/platform-specs.md` before drafting a single word.

Check:
- Character limit for this platform and content type
- Hashtag conventions (count and placement)
- Algorithm preferences (what the platform rewards)
- Image or video spec notes if the copy accompanies visual content

Character limits are non-negotiable. A LinkedIn post can run 3000 characters. An X/Twitter tweet cannot exceed 280. Draft within the limit, not up to it.

### Step 3: Load the framework reference

Using the Framework Mapping table, load the single most relevant framework file.

- LinkedIn posts: load `../persuasion-frameworks/references/pas.md` or `../persuasion-frameworks/references/aida.md`
- X/Twitter threads: load `../persuasion-frameworks/references/quest.md` AND `references/hooks-and-threads.md`
- Instagram captions: load `../persuasion-frameworks/references/bab.md` or `../persuasion-frameworks/references/star-story-solution.md`
- Short-form hooks on any platform: load `../quality-frameworks/references/four-us.md` AND `../headline-formulas/references/proven-patterns.md`
- Engagement content: load `references/engagement-patterns.md`

For threads and carousels: also load `references/hooks-and-threads.md` for structural patterns.

Read the framework. Note its stages and common mistakes before drafting.

### Step 4: Draft using platform constraints and framework structure

Apply the framework stages to the brief. The hook is the most important line in any social post. If the first line does not stop the scroll, the rest of the post is invisible.

Drafting rules by platform:

**LinkedIn**
- Open with a hook that earns the "see more" click. Not "I'm excited to announce." Not "In today's fast-paced world."
- Use white space aggressively. Each sentence or short group of 2-3 sentences gets its own line break.
- Narrative arc: hook, body (tension or proof), lesson or CTA.
- Write from first-person voice with a point of view. LinkedIn rewards opinions, not press releases.
- Hashtags at the end only (3-5 relevant tags).

**X/Twitter (single tweet)**
- The opening words decide whether anyone reads on. Draft the hook first, fit the rest around it.
- No throat-clearing. First word must pull.
- One idea per tweet.
- 1-2 hashtags or none. Never hashtag-spam.

**X/Twitter (thread)**
- Tweet 1 is the hook and the promise. Load `references/hooks-and-threads.md` for thread structures.
- Each tweet stands alone but builds on the previous.
- Final tweet delivers the payoff and CTA.
- Number tweets only if the thread benefits from it (tutorials yes, opinion threads usually no).

**Instagram**
- First line (before the truncation) must hook. Instagram truncates captions after roughly 125 characters.
- Hashtags go at the end or in the first comment (Instagram allows at most 5).
- Emojis are acceptable if they match brand voice.
- CTA before hashtags.

**TikTok**
- Caption supports the video, not replaces it. Keep it short and punchy.
- Hook in first line (caption shows above the fold in feed).
- 3-5 hashtags including one niche tag; TikTok allows at most 5.

Do not invent structure. Platform constraints plus framework define the structure. Your job is to fill it with specifics from the brief.

### Step 5: De-slop pass

**If `copy-workflow` called this skill:** skip this step and Step 6. Return the draft with a list of this skill's own checks that apply to it: the numbered checks in this step, if there are any, and those in Step 6 after the first three. The workflow runs its own de-slop pass first and then these checks, once, on the rewritten text.

Load `../quality-frameworks/references/anti-slop.md`.

Social copy is the highest-slop-risk format. Generic openings are common and instantly recognizable as AI output.

Load `../quality-frameworks/references/locales/<language>.md` for the copy's language as well (`en`, `nl` or `de`).

Run all five steps of the de-slop pass in the anti-slop reference on every part of the draft. The native read goes to a separate agent whenever you can start one. A generic sentence with no true detail behind it gets plainer or goes; never add a fact to make it specific.

Then, for this copy type:
1. Check the opening line. If it starts with any of the following, rewrite it:
   - "Excited to announce"
   - "Thrilled to share"
   - "In today's fast-paced world"
   - "I've been thinking a lot about"
   - "Hot take:" (as a label, not as a genuine opinion stated plainly)
   - "Unpopular opinion:" (same)
   - A generic question ("Have you ever noticed...?")
   These openers have been used millions of times. Find the specific tension, observation, or fact from the brief and lead with that instead.
2. Check voice consistency. The post must sound like a real person with a real perspective, not a brand communications department.

Do not consider the draft done until every flag is resolved.

### Step 6: Check

Check the draft. Each check passes or fails; do not score your own draft.
1. **Facts.** Every factual claim comes from the brief's fact sheet. No contested fact is stated.
2. **Brief.** Every deliverable is present and within its length or character limits; goal, audience and CTA are addressed. Count lengths as "Counting lengths" in the anti-slop reference describes; do not estimate.
3. **Tells.** A careful native reader could not point at a sentence and say a model wrote it.
4. For hooks and short-form posts, at least 3 of the 4Us (from `../quality-frameworks/references/four-us.md`) are met.

If a check fails, return to the de-slop step. Cap revisions at 2 passes; if a check still fails after that, return the best version and list the failed checks under Open issues.

### Step 7: Return structured output

Return the completed copy in this structure:

```
## [Platform] [Content format] for [Product/Brand]

[Copy here, formatted for its intended platform]

---
**Character count:** [N] / [limit]
**Hashtags:** [list]
**Claims:** [each factual claim and the fact id it rests on, or "none"]
**Needs:** [questions only a human can answer, or "none"]
**Lint:** [lint result per locale, or "not run"]
**Open issues:** [checks still failing after 2 passes, or "none"]

**Framework used:** [Framework name]
**De-slop flags resolved:** [N] (list the specific issues fixed, or "none")
```

For threads and carousels: present each unit (tweet or slide) separately with its own label. Include character count per tweet for X/Twitter threads.

## Platform Constraints Note

Character limits and algorithm preferences are checked in Step 2 via `references/platform-specs.md`. Do not draft without loading that file first. A post that exceeds the character limit is a broken post. A post that ignores the platform's algorithm preferences is a post that performs poorly even when the copy is good.
