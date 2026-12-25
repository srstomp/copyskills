# Changes

## Skills audit: old references under the new rules

PR #2 rewrote the skills, the anti-slop rules and the locale packs; 41 older reference files still taught what those rules forbid.

- **No licence to invent:** references no longer allow composite customers, fictionalized stories, placeholder results or "something must perform the social proof function". A framework step without proof in the fact sheet is left out and returned as a `needs` item. Made-up results are no longer attributed to real companies, unsourced performance figures are gone, and every file with examples says they are invented.
- **Examples follow the rules:** no " -- ", staged contrasts, "Imagine" openers or "Unlock" CTAs in good examples; character counts recounted.
- **Routing:** "about us", "product copy", "newsletter signup form", "paywall", "in-app message", "cookie banner", "customer story", "tone of voice" and common Dutch and German names reach the right skill. New general words are checked after the named formats, so "blog post about in-app purchases" stays a blog post, and "campaign" means email only when no other format is named. Signup copy loads the signup reference instead of PAS, as conversion-copy already said. The copy-workflow table equals the code, and a test fails when they differ. copy-adapt uses that table instead of its own outdated copy, and gained the locale pack, native read, lint, claims and needs.
- **Contradictions settled:** nurture email uses BAB; upgrade prompts use FAB or BAB, not PAS; shop pages use no framework; meta descriptions are 120 to 155 characters without a stock CTA; transactional email carries no upsell; the middle pricing tier is the target, not the decoy. When copy-workflow calls a domain skill, the de-slop pass runs once, in the workflow, and the domain skill's own checks run after it. The counting rule moved to the anti-slop reference, so assembled prompts and Cursor rules contain it. copy-brief's fast path asks a human about conflicts and missing facts. Persuasion is not scored on UX, shop or transactional copy.
- **Platform limits (checked 2026-12):** Instagram and TikTok allow 5 hashtags; TikTok captions about 4,000 characters in the app; LinkedIn ad maximums 3,000, 200 and 300. Engagement bait removed.
- **Code:** Cursor gets a commerce-copy rule; the linter's fact check tells -5 from 5 and -€50 from €50, also across lines, tabs and CSV fields.

## Grounded, multilingual, human-sounding copy

Breaking changes throughout; there are no external users to keep compatible.

- **commerce-copy (new skill):** product pages, category and style intros, title tags and meta descriptions (single or catalogue batch), About pages and alt text. Turns SEO audit findings into one brief per page. Uses no persuasion framework, refuses to pad to a word count, and checks batches for shared skeletons.
- **Fact sheet:** `copy-brief` builds facts with ids and sources. Copy being rewritten is unverified, not evidence; claims that sources or language versions disagree on stay out and become `needs` questions. Every generator states only facts from the sheet.
- **Native writing per language:** each locale is drafted in its own language from the fact sheet, never translated from another draft, then read by a fresh reader who has not seen the source. Locale packs for English, Dutch and German cover register, typography, translationese and stock phrases.
- **Anti-slop reference rewritten** structure-first (adapted from blader/humanizer, MIT, and Wikipedia's Signs of AI writing), with a shop-copy section. Removed the advice that produced a synthetic voice (fragments, contractions everywhere, forced opinions) and the advice to "get a number", which invited invented facts.
- **Checks, not self-scores:** `copy-workflow` and the domain skills gate new copy on pass/fail checks (facts, brief, tells, lint). The 7-dimension rubric stays for critiquing existing copy. The output contract now returns copy per locale with `claims`, `needs`, `decisions`, lint result and open issues.
- **Linter:** `createLinter` replaces the English-only anti-slop checker: Unicode-aware phrase lists parsed from the markdown (`{lint: error}` / `{lint: warn}` sections), title and meta budgets, repeated sentences, numbers missing from a fact sheet, and batch skeleton and opener checks. New `copydoc lint` CLI command (no API key) and MCP `lint_copy` tool, replacing `score_copy` and `check_anti_slop`. Removed the sentence-length, paragraph-opening, tricolon and specificity heuristics.
- **Routing:** shop deliverables route to commerce-copy before editorial's generic "SEO" keyword. `Brief` gains `locale` and `facts`; `constraints.language` is gone; the assembler loads the locale pack.
- **Transactional email:** order, shipping, receipt, password and sign-in emails get their own reference (`email-copy/references/transactional.md`) and no persuasion framework. `Brief.email_type` (and `email_type` on MCP `write` and `select_framework`) names the email type explicitly; without it, only unambiguous phrases count as transactional.
- **MCP prompts carry the new brief:** `write` takes `locale`, `facts` and `voice_examples`; `critique` and `adapt` take `locale` and load the locale pack. Voice samples are rendered as separate `<sample>` blocks. `QualityScores` and `CopyOutput` are removed from `@copydoc/core`.

## Codex installation and package distribution

- Added a native Codex plugin manifest and repository marketplace catalog, so the documented `codex plugin` installation flow has installable metadata.
- Moved Codex standalone skill installs to `.agents/skills` (or `~/.agents/skills` globally), with copy-by-default behavior, tracked ownership, safe upgrades, and non-destructive uninstall.
- Made all npm artifacts Node.js 20+ compatible, replaced unpublished `workspace:*` dependency ranges, bundled the 15 skills with `@copydoc/core`, and pinned generated MCP commands to the release version.
- Added clean-room npm pack/install execution tests, skill/plugin validators, aligned release versioning, and continuous integration.

## Skill review

Review of all 15 SKILL.md files against skill best practices: trigger-optimized descriptions, clear scope boundaries, consistent cross-skill contracts, no contradictions. Reference files, agents, and commands were read and verified but needed no edits (all cross-referenced files exist; the "26 fill-in templates" claim in headline-formulas matches proven-patterns.md; four-us.md scoring matches the "3 of 4 score 2+" rule cited by domain skills).

## Cross-cutting fixes

| Fix | Why | Applied to |
|-----|-----|-----------|
| Descriptions rewritten to lead with "Use when" + user-said keywords; workflow summaries removed | Descriptions that summarize process cause agents to follow the description instead of reading the skill; triggers belong up front | All 15 skills |
| "Layer 1 skills" replaced with named skills (persuasion-frameworks, quality-frameworks, headline-formulas) | "Layer 1" is defined only in the README; a skill loaded standalone had no way to resolve it | marketing, email, editorial, sales, conversion |
| Step 6 rubric column "Threshold" renamed "Target", "Must be 7+" cells simplified, and one sentence added naming the actual hard gates | Table claimed every dimension was a hard requirement while the enforcement rule only gated AI-Tell and Overall (plus per-skill extras); contradiction resolved in favor of the canonical rule in quality-frameworks | 8 domain skills |
| Revision cap of 2 passes added to Step 6 | "Do not return copy that fails the threshold" had no exit condition, contradicting copy-workflow's hard 2-cycle cap and its flags contract | 8 domain skills |

## Routing reconciliation (skills + @copydoc/core)

The SKILL.md routing tables and `routeToDomain()` in `packages/core/src/frameworks.ts` disagreed: the docs listed marketing-copy first while the code checks it last, the code sent "LinkedIn ad" to social-copy while marketing-copy owns the `ad-linkedin` sub-type, and the code sent "LinkedIn thought leadership post" to editorial-copy. Both sides now implement the same rules:

- Ad rule, checked first: "ad"/"ads"/"advertisement" as a standalone word routes to marketing-copy, even when a platform is named. LinkedIn ad is marketing copy; LinkedIn post is social copy.
- Row order: email, ux, social, editorial, sales, brand, conversion, marketing (last, most generic keywords). Social now precedes editorial in the code so a named platform beats topic keywords.
- "sales email" belongs to email-copy (the code already decided this; the doc tables now drop the unreachable sales-copy row entry and say so).
- Keyword gaps closed in the code: re-engagement, transactional (email); tweet, caption (social); opinion piece, long-form content (editorial); voice profile, tagline, elevator pitch (brand); sign-up, funnel (conversion); sales page kept in marketing.
- 15 regression tests added pinning the ad rule, platform-beats-topic ordering, and the documented keywords.

## Per-skill changes

| Skill | What changed | Why |
|-------|-------------|-----|
| copy-workflow | Description no longer summarizes the 8-step pipeline; routing table reordered to mirror routeToDomain() with the ad rule stated up front; checkpoint wording clarified ("on by default", not "optional and active") | Docs and implementation routed the same inputs to different skills (see Routing reconciliation) |
| copy-brief | Description rewritten: triggers instead of the three-mode summary | Mode summary in the description invited agents to skip the skill body |
| copy-critique | Description reordered to trigger-first; kept the "not for generating new copy" boundary | Front-load "reviewing, evaluating, scoring, critiquing" keywords |
| copy-adapt | Description trigger-first with "requires source copy" boundary; Step 4 routing table made keyword-identical to copy-workflow's and routeToDomain(), with the same ad rule (previously an abbreviated keyword list) | Same routing divergence existed in its Step 4 table, and the abbreviated list would send users to clarification for terms the code routes directly |
| quality-frameworks | Description adds boundary: reference library, use copy-critique for a full critique | Old description ("critiquing existing copy") overlapped copy-critique's trigger exactly |
| persuasion-frameworks | Description now names all 10 frameworks | Framework names (AIDA, PAS, PASTOR...) are the exact keywords users say |
| headline-formulas | Description reordered trigger-first; "26 patterns" surfaced | Count verified against proven-patterns.md |
| marketing-copy | Description adds "not for" boundaries vs conversion-copy and social-copy; Layer 1 fix; Target/cap fix | Landing pages vs pricing pages vs social ads was the fuzziest boundary in the set |
| email-copy | Description trigger-first; Layer 1 fix; Target/cap fix | No content changes; constraints section was already precise |
| ux-copy | Description trigger-first with "not for marketing" boundary; Target/cap fix | Skill already had strong scope framing internally |
| editorial-copy | Description adds "not for social posts" boundary; Layer 1 fix; Target/cap fix | Long-form LinkedIn posts were claimable by both skills |
| brand-copy | Description trigger-first, keeps "guidelines, not marketing copy" boundary; revision cap added | Its Step 6 loop also had no exit condition |
| sales-copy | Description trigger-first; Layer 1 fix; Target/cap fix | Battle-card and pitch-deck coverage verified in one-pagers.md |
| social-copy | Description enumerates platforms and adds "not for paid ads" boundary; Target/cap fix | Paid LinkedIn/Meta ads belong to marketing-copy; the old descriptions both claimed platform keywords |
| conversion-copy | Description adds "not for landing pages or ads" boundary; Layer 1 fix; Target/cap fix | Mirror of the marketing-copy boundary |

## Verification

- All 15 frontmatter blocks parse (three new descriptions containing colons were quoted).
- Full test suite passes: 647 tests (632 existing + 15 new routing regressions), 0 failures.
