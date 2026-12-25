---
name: marketing-copy
description: Use when writing landing pages, ad copy (Google, Meta, LinkedIn ads), calls-to-action, value propositions, hero sections, or homepage copy. Not for pricing pages, signup flows, or A/B variants (conversion-copy), and not for organic social posts (social-copy).
---

# Marketing Copy

Generates marketing copy from a brief using the correct persuasion framework, domain patterns, and mandatory de-slop pass. This skill runs a complete workflow; it does not only list resources.

## Copy Type Identification

Identify the sub-type from the brief's `type` field before selecting a framework.

| Brief type | Sub-type | Framework | Domain reference |
|------------|----------|-----------|-----------------|
| `landing-page-hero` | Landing page hero section | AIDA or 4Ps | `references/landing-pages.md` |
| `landing-page-full` (short) | Full landing page, short-form | AIDA | `references/landing-pages.md` |
| `landing-page-full` (long) | Full landing page, long-form | PASTOR | `references/landing-pages.md` |
| `ad-google` | Google Search ad | 4Us + headline formulas | `references/ad-copy.md` |
| `ad-meta` | Meta/Facebook ad | 4Us + headline formulas | `references/ad-copy.md` |
| `ad-linkedin` | LinkedIn ad | 4Us + headline formulas | `references/ad-copy.md` |
| `value-proposition` | Value proposition | FAB | `references/value-propositions.md` |
| `cta` | Call-to-action copy | AIDA (Action step only) | `references/landing-pages.md` |
| `hero-section` | Hero section (standalone) | AIDA or 4Ps | `references/landing-pages.md` |

When the brief type is ambiguous, ask for clarification before proceeding.

## Framework Reference Paths

Load these files from the shared framework skills (`persuasion-frameworks`, `quality-frameworks`, `headline-formulas`) when the workflow requires them.

| Framework | File path |
|-----------|-----------|
| AIDA | `../persuasion-frameworks/references/aida.md` |
| 4Ps (Promise-Picture-Proof-Push) | `../persuasion-frameworks/references/four-ps.md` |
| FAB | `../persuasion-frameworks/references/fab.md` |
| PASTOR | `../persuasion-frameworks/references/pastor.md` |
| 4Us quality check | `../quality-frameworks/references/four-us.md` |
| Headline patterns | `../headline-formulas/references/proven-patterns.md` |
| Anti-slop | `../quality-frameworks/references/anti-slop.md` |

Load only the files required for the copy type at hand. Do not preload all frameworks.

## 7-Step Workflow

### Step 1: Identify copy sub-type

Read the brief. Find the `type` field. Map it to a row in the Copy Type Identification table above.

If the brief has no `type` field, infer from the copy goal:
- Driving sign-ups or trials from a page: landing page
- Driving clicks from an ad platform: ad copy
- Communicating core product value: value proposition

### Step 2: Load the framework reference

Using the Framework Reference Paths table, load the single most relevant framework file.

- Landing page hero, short landing page, hero section: load `../persuasion-frameworks/references/aida.md`
- Long-form landing page or sales page: load `../persuasion-frameworks/references/pastor.md`
- Ad headlines: load `../quality-frameworks/references/four-us.md` and `../headline-formulas/references/proven-patterns.md`
- Value propositions: load `../persuasion-frameworks/references/fab.md`

Read the framework. Note its steps, examples, and common mistakes before drafting.

### Step 3: Load the domain reference

Load the domain-specific reference file for this copy type:

- Landing pages, hero sections, CTAs: `references/landing-pages.md`
- All ad formats (Google, Meta, LinkedIn): `references/ad-copy.md`
- Value propositions: `references/value-propositions.md`

For ad copy: check character limits in `references/ad-copy.md` before drafting a single word. Drafting without checking limits wastes the revision.

### Step 4: Draft using framework structure and domain patterns

Apply the framework steps to the brief. Use the domain reference for structural patterns, section flows, and format rules.

- Follow the framework's stage sequence (e.g., Attention then Interest then Desire then Action for AIDA)
- Apply section patterns and examples from the domain reference
- Respect character limits if writing ads
- In English, write in second person ("you"), use contractions and vary sentence length; for other languages follow the locale file

Do not invent structure. The framework plus domain reference define the structure. Your job is to fill it with specifics from the brief.

### Step 5: De-slop pass

**If `copy-workflow` called this skill:** skip this step and Step 6. Return the draft with a list of this skill's own checks that apply to it: the numbered checks in this step, if there are any, and those in Step 6 after the first three. The workflow runs its own de-slop pass first and then these checks, once, on the rewritten text.

Load `../quality-frameworks/references/anti-slop.md`.

Load `../quality-frameworks/references/locales/<language>.md` for the copy's language as well (`en`, `nl` or `de`).

Run all five steps of the de-slop pass in the anti-slop reference on every part of the draft. The native read goes to a separate agent whenever you can start one. A generic sentence with no true detail behind it gets plainer or goes; never add a fact to make it specific.

Do not consider the draft done until every flag is resolved.

### Step 6: Check

Check the draft. Each check passes or fails; do not score your own draft.
1. **Facts.** Every factual claim comes from the brief's fact sheet. No contested fact is stated.
2. **Brief.** Every deliverable is present and within its length or character limits; goal, audience and CTA are addressed. Count lengths as "Counting lengths" in the anti-slop reference describes; do not estimate.
3. **Tells.** A careful native reader could not point at a sentence and say a model wrote it.
4. For headlines and ad copy, at least 3 of the 4Us (from `../quality-frameworks/references/four-us.md`) are met.

If a check fails, return to the de-slop step. Cap revisions at 2 passes; if a check still fails after that, return the best version and list the failed checks under Open issues.

### Step 7: Return structured output

Return the completed copy in this structure:

```
## [Copy type] for [Product/Brand]

[Copy here, formatted for its intended use]

---
**Claims:** [each factual claim and the fact id it rests on, or "none"]
**Needs:** [questions only a human can answer, or "none"]
**Lint:** [lint result per locale, or "not run"]
**Open issues:** [checks still failing after 2 passes, or "none"]

**Framework used:** [Framework name]
**De-slop flags resolved:** [N] (list the specific issues fixed, or "none")
```

If character limits apply (ads), include a character count note for each field that has a limit.

## Platform Constraints Note

For all ad copy (Google, Meta, LinkedIn): check `references/ad-copy.md` for character limits before drafting. Character limits are non-negotiable constraints, not guidelines. A Google Search headline that runs 32 characters is a broken ad. Count before you write.
