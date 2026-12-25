import type { FrameworkSelection } from './types.js';

/**
 * Paid ad keywords. Checked before the routing table: ads are marketing copy
 * even when they name a social platform ("LinkedIn ad", "Meta ads").
 */
const AD_KEYWORDS = ['w:ad', 'w:ads', 'w:advertisement'];

/**
 * Domain routing table.
 * Each entry is [keyword[], domain].
 * Order matters: first match wins. The copy-workflow SKILL.md routing table mirrors this list;
 * frameworks.test.ts fails when the two differ.
 *
 * Keywords prefixed with "w:" require word-boundary matching to avoid substring collisions.
 * e.g. "ad" would match "leadership" without word boundaries.
 * Other phrases use substring matching, so "form label" also matches "form labels". Give a phrase "w:"
 * when it can end or start inside another word: "about us" sits in "about using".
 */
export const DOMAIN_ROUTING: Array<[string[], string]> = [
  // commerce-copy - first, so shop "meta description" or "SEO audit" work does not fall
  // through to editorial-copy's generic "seo" keyword
  [
    ['product description', 'product page', 'w:pdp', 'category page', 'collection page', 'style page', 'meta description', 'title tag', 'alt text', 'about page', 'about us page', 'shop copy', 'category intro', 'category copy', 'category text', 'category h1', 'h1 for a category', 'w:catalogue', 'w:catalog', 'seo audit', 'productbeschrijving', 'productpagina', 'categoriepagina', 'produktbeschreibung', 'produktseite', 'kategorieseite'],
    'commerce-copy',
  ],
  // conversion-copy, one specific phrase - before email-copy so "newsletter signup form" is a form, not an email
  [
    ['newsletter signup', 'newsletter sign-up', 'newsletter sign up'],
    'conversion-copy',
  ],
  // email-copy - check before marketing-copy to catch "sales email" going to email-copy
  [
    ['w:email', 'e-mail', 'bevestigingsmail', 'bestätigungsmail', 'subject line', 'newsletter', 'nieuwsbrief', 'w:drip', 'w:sequence', 'w:outreach', 'cold email', 'cold outreach', 'w:nurture', 're-engagement', 'w:transactional'],
    'email-copy',
  ],
  // ux-copy - check before marketing-copy so "button" and "cta" don't collide
  [
    ['w:microcopy', 'w:button', 'error message', 'error state', 'w:onboarding', 'empty state', 'w:tooltip', 'w:ux', 'ui copy', 'w:notification', 'w:dialog', 'w:confirmation', 'w:placeholder', 'helper text', 'foutmelding', 'fehlermeldung'],
    'ux-copy',
  ],
  // social-copy - before editorial-copy so a named platform beats topic keywords
  // ("LinkedIn thought leadership post" is a social post, not an editorial piece)
  [
    ['w:linkedin', 'w:twitter', 'x post', 'w:tweet', 'w:instagram', 'w:tiktok', 'w:social', 'w:thread', 'w:carousel', 'w:caption'],
    'social-copy',
  ],
  // editorial-copy - before marketing-copy so "article" and "ad" don't collide
  [
    ['w:blog', 'w:blogpost', 'w:article', 'w:seo', 'thought leadership', 'w:whitepaper', 'w:editorial', 'opinion piece', 'long-form content'],
    'editorial-copy',
  ],
  // sales-copy - before marketing-copy so "proposal"/"pitch deck" route correctly
  // "sales email" is handled by email-copy (email keyword fires first)
  [
    ['w:proposal', 'case study', 'pitch deck', 'one-pager', 'battle card'],
    'sales-copy',
  ],
  // commerce-copy - before brand-copy so a "brand page" in a shop is not read as brand strategy
  [
    ['brand page', 'brand story page'],
    'commerce-copy',
  ],
  // brand-copy - before marketing-copy to isolate brand keywords
  [
    ['brand voice', 'voice profile', 'tone guide', 'w:messaging', 'style guide', 'w:tagline', 'elevator pitch', 'w:brand'],
    'brand-copy',
  ],
  // conversion-copy - before marketing-copy so "pricing"/"signup"/"funnel" route correctly
  [
    ['w:pricing', 'w:signup', 'sign up', 'sign-up', 'w:checkout', 'a/b', 'w:variant', 'w:trial', 'w:conversion', 'w:funnel'],
    'conversion-copy',
  ],
  // marketing-copy - last of the named formats
  [
    ['landing page', 'w:lander', 'w:ad', 'w:advertisement', 'w:cta', 'value prop', 'value proposition', 'w:hero', 'w:homepage', 'sales page'],
    'marketing-copy',
  ],
  // Topic words, below every named format. They decide only when no format is named: "paywall" is
  // conversion copy, "landing page for a paywall tool" is a landing page. Put a new keyword that can be
  // the subject of another format here; frameworks.test.ts checks that none of these beats a format.
  [
    ['paywall', 'upgrade prompt'],
    'conversion-copy',
  ],
  [
    ['w:in-app', 'w:age gate', 'form label', 'cookie banner', 'cookie notice', 'w:alert'],
    'ux-copy',
  ],
  // after "cookie banner"
  [
    ['w:banner'],
    'marketing-copy',
  ],
  [
    ['customer story', 'success story'],
    'sales-copy',
  ],
  [
    ['tone of voice'],
    'brand-copy',
  ],
  [
    ['w:about us', 'w:over ons', 'w:über uns', 'w:über-uns', 'product copy'],
    'commerce-copy',
  ],
  [
    ['w:campaign'],
    'email-copy',
  ],
];

/**
 * Tests whether a keyword matches within the lowercased input.
 * Keywords prefixed with "w:" use word-boundary regex matching.
 * All other keywords use simple substring matching.
 */
function keywordMatches(keyword: string, lower: string): boolean {
  if (keyword.startsWith('w:')) {
    const word = keyword.slice(2);
    // Use word boundary regex: the keyword must not be part of a larger word
    const regex = new RegExp(`(?<!\\p{L})${escapeRegex(word)}(?!\\p{L})`, 'iu');
    return regex.test(lower);
  }
  return lower.includes(keyword);
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Internal version of routeToDomain that returns null when no keywords match,
 * allowing selectFramework to distinguish between a matched domain and the fallback.
 */
function routeToDomainOrNull(copyType: string): string | null {
  const lower = copyType.toLowerCase();

  // Paid ads always belong to marketing-copy, even when a platform is named:
  // "LinkedIn ad" and "Meta ads" are ad copy, not social posts.
  for (const keyword of AD_KEYWORDS) {
    if (keywordMatches(keyword, lower)) {
      return 'marketing-copy';
    }
  }

  for (const [keywords, domain] of DOMAIN_ROUTING) {
    for (const keyword of keywords) {
      if (keywordMatches(keyword, lower)) {
        return domain;
      }
    }
  }

  return null;
}

/**
 * Routes a copy type string to a domain skill name via case-insensitive keyword matching.
 * Returns 'marketing-copy' as default if no keywords match.
 */
export function routeToDomain(copyType: string): string {
  return routeToDomainOrNull(copyType) ?? 'marketing-copy';
}

/** Email types a brief may name explicitly (`email_type`); the same ids as the email-copy skill's table. */
export const EMAIL_TYPES = [
  'transactional', 'cold-outreach', 'cold-follow-up', 'welcome-sequence', 'onboarding-sequence',
  'nurture-sequence', 're-engagement', 'newsletter', 'subject-line',
] as const;
export type EmailType = (typeof EMAIL_TYPES)[number];

/**
 * Infers the email type from a free-text copy type. Deliberately conservative:
 * an email counts as transactional only for unambiguous phrases, because the same
 * words ("order", "confirmation", "free shipping") appear in marketing email too.
 * Anything else (appointment reminders, renewals, declined payments) needs an
 * explicit `email_type: transactional`.
 */
function detectEmailType(lower: string): EmailType {
  // Transactional phrases first: "order confirmation email for newsletter subscribers" is transactional.
  if (TRANSACTIONAL_EMAIL.test(lower)) return 'transactional';
  if (lower.includes('newsletter') || lower.includes('nieuwsbrief')) return 'newsletter';
  if (/\b(?:cold|outreach)\b/.test(lower)) return 'cold-outreach';
  if (['drip', 'nurture', 'welcome', 'sequence', 'campaign'].some((word) => lower.includes(word))) return 'welcome-sequence';
  return 'cold-outreach';
}

const TRANSACTIONAL_EMAIL = new RegExp(
  [
    '\\b(?:transactional|password[- ]reset|reset (?:your )?password|(?:receipt|invoice)[- ]e-?mail)\\b',
    '\\border[- ](?:confirmation|shipped)\\b',
    '\\b(?:shipping|delivery)[- ]confirmation\\b',
    '\\b(?:sign[- ]?in|log[- ]?in|verification)[- ]code\\b',
    '\\b(?:verification e-?mail|verify (?:your )?e-?mail)\\b',
    '\\bpayment[- ](?:failed|receipt)\\b',
    '(?:bestelbevestiging|orderbevestiging|verzendbevestiging|bestellbestätigung|auftragsbestätigung|versandbestätigung)',
  ].join('|'),
  'u',
);

/** The framework for an email type. */
function emailFramework(type: EmailType): FrameworkSelection {
  switch (type) {
    case 'transactional':
      return {
        framework: 'None',
        path: 'email-copy/references/transactional.md',
        rationale: 'Transactional email confirms what happened and what to do next; a persuasion arc makes a receipt read like an advert.',
      };
    case 'newsletter':
      return {
        framework: 'AIDA',
        path: 'persuasion-frameworks/references/aida.md',
        rationale: 'Newsletters benefit from AIDA because readers arrive with moderate interest, and the framework builds attention then channels it toward a specific action.',
      };
    case 'welcome-sequence':
    case 'onboarding-sequence':
    case 'nurture-sequence':
      return {
        framework: 'BAB',
        path: 'persuasion-frameworks/references/bab.md',
        rationale: 'Welcome and nurture emails map to BAB because the reader is already opted in. Showing the before state, the better future, and the bridge builds trust through transformation rather than pain.',
      };
    case 'subject-line':
      return {
        framework: '4Us',
        path: 'quality-frameworks/references/four-us.md',
        rationale: 'A subject line is judged on usefulness, urgency, uniqueness and specificity; it has no room for a persuasion arc.',
      };
    default:
      return {
        framework: 'PAS',
        path: 'persuasion-frameworks/references/pas.md',
        rationale: 'Cold outreach maps to PAS because the audience has a clear pain point that needs to be agitated before presenting the solution.',
      };
  }
}

/**
 * Detects marketing-copy sub-type from copy type string.
 */
function detectMarketingSubtype(lower: string): 'short' | 'long' | 'value-prop' {
  if (lower.includes('value prop') || lower.includes('value proposition')) {
    return 'value-prop';
  }
  if (
    lower.includes('long') ||
    lower.includes('long-form') ||
    lower.includes('sales page') ||
    lower.includes('direct response')
  ) {
    return 'long';
  }
  return 'short';
}

/**
 * Detects editorial-copy sub-type from copy type string.
 */
function detectEditorialSubtype(lower: string): 'blog' | 'thought-leadership' | 'whitepaper' {
  if (lower.includes('whitepaper')) {
    return 'whitepaper';
  }
  if (lower.includes('thought leadership')) {
    return 'thought-leadership';
  }
  return 'blog';
}

/**
 * Detects sales-copy sub-type from copy type string.
 */
function detectSalesSubtype(lower: string): 'case-study' | 'proposal' | 'one-pager' {
  if (lower.includes('case study')) {
    return 'case-study';
  }
  if (
    lower.includes('proposal') ||
    lower.includes('pitch deck') ||
    lower.includes('battle card')
  ) {
    return 'proposal';
  }
  if (lower.includes('one-pager')) {
    return 'one-pager';
  }
  return 'case-study';
}

/**
 * Detects social-copy sub-type from copy type string.
 */
function detectSocialSubtype(lower: string): 'linkedin' | 'general' {
  if (lower.includes('linkedin')) {
    return 'linkedin';
  }
  return 'general';
}

/**
 * Detects conversion-copy sub-type from copy type string.
 */
function detectConversionSubtype(lower: string): 'pricing' | 'signup' {
  if (/sign[- ]?up/.test(lower)) {
    return 'signup';
  }
  // pricing, checkout, a/b, variant, trial, conversion, funnel all map to pricing/FAB
  return 'pricing';
}

/**
 * Selects the appropriate persuasion framework for a given copy type and goal.
 *
 * Uses keyword matching on copyType to determine the domain, then selects the
 * primary framework based on the persuasion-frameworks decision matrix.
 *
 * Returns a FrameworkSelection with framework name, reference file path, and rationale.
 * Falls back to AIDA/marketing-copy if no keywords match.
 */
export function selectFramework(copyType: string, goal: string, emailType?: EmailType): FrameworkSelection {
  if (emailType !== undefined) return emailFramework(emailType);
  const matchedDomain = routeToDomainOrNull(copyType);
  const lower = copyType.toLowerCase();

  // No keyword matched: return fallback AIDA with explicit fallback rationale
  if (matchedDomain === null) {
    return {
      framework: 'AIDA',
      path: 'persuasion-frameworks/references/aida.md',
      rationale:
        'No keyword match found for this copy type. Using AIDA as the fallback framework -- AIDA is the most broadly applicable framework and works across marketing contexts, providing a clear structure for any persuasive message.',
    };
  }

  const domain = matchedDomain;

  switch (domain) {
    case 'email-copy':
      return emailFramework(detectEmailType(lower));

    case 'commerce-copy': {
      return {
        framework: 'None',
        path: 'commerce-copy/references/product-pages.md',
        rationale:
          'Shop copy helps a buyer choose from true, specific facts. A persuasion arc makes product and category pages read like adverts and makes catalogue copy share one skeleton.',
      };
    }

    case 'ux-copy': {
      return {
        framework: 'None',
        path: 'quality-frameworks/references/four-cs.md',
        rationale:
          'UX copy uses principles-based evaluation (Four Cs: Clear, Concise, Consistent, Conversational) rather than a persuasion framework. Micro-moments need clarity, not a persuasion arc.',
      };
    }

    case 'marketing-copy': {
      const subtype = detectMarketingSubtype(lower);
      if (subtype === 'value-prop') {
        return {
          framework: 'FAB',
          path: 'persuasion-frameworks/references/fab.md',
          rationale:
            'Value propositions map to FAB because they need to directly connect product features and advantages to the tangible benefit the reader receives.',
        };
      }
      if (subtype === 'long') {
        return {
          framework: 'PASTOR',
          path: 'persuasion-frameworks/references/pastor.md',
          rationale:
            'Long-form sales pages need PASTOR because high-consideration purchases require the full persuasion arc: problem, amplification, story, testimony, offer, and response.',
        };
      }
      return {
        framework: 'AIDA',
        path: 'persuasion-frameworks/references/aida.md',
        rationale:
          'Short-form marketing copy maps to AIDA because it captures attention quickly, builds interest, creates desire, and drives a single action within tight real estate.',
      };
    }

    case 'editorial-copy': {
      const subtype = detectEditorialSubtype(lower);
      if (subtype === 'whitepaper') {
        return {
          framework: 'ACCA',
          path: 'persuasion-frameworks/references/acca.md',
          rationale:
            'Whitepapers map to ACCA because they address a sophisticated audience that needs awareness, thorough comprehension, conviction through evidence, and a clear action.',
        };
      }
      if (subtype === 'thought-leadership') {
        return {
          framework: 'Star-Story-Solution',
          path: 'persuasion-frameworks/references/star-story-solution.md',
          rationale:
            'Thought leadership maps to Star-Story-Solution because authority is built through narrative: introduce the protagonist, tell a compelling story, and arrive at an insight.',
        };
      }
      // blog default
      return {
        framework: 'QUEST',
        path: 'persuasion-frameworks/references/quest.md',
        rationale:
          'Blog posts map to QUEST because educational content needs to qualify the reader, understand their context, educate with substance, stimulate with ideas, and transition to next steps.',
      };
    }

    case 'brand-copy': {
      return {
        framework: 'None',
        path: 'brand-copy/references/voice-dimensions.md',
        rationale:
          'Brand copy uses voice dimension analysis rather than a persuasion framework. The goal is to define and consistently express tone, not to drive a single conversion.',
      };
    }

    case 'sales-copy': {
      const subtype = detectSalesSubtype(lower);
      if (subtype === 'one-pager') {
        return {
          framework: 'FAB',
          path: 'persuasion-frameworks/references/fab.md',
          rationale:
            'One-pagers map to FAB because they need to communicate value efficiently, connecting features and advantages directly to the benefit the prospect cares about.',
        };
      }
      if (subtype === 'proposal') {
        return {
          framework: 'ACCA',
          path: 'persuasion-frameworks/references/acca.md',
          rationale:
            'Proposals map to ACCA because they need to build awareness of the problem, deepen comprehension, generate conviction through evidence, and drive action.',
        };
      }
      // case-study default
      return {
        framework: 'BAB',
        path: 'persuasion-frameworks/references/bab.md',
        rationale:
          'Case studies map to BAB because they are fundamentally transformation narratives: the before state (problem), the after state (outcome), and the bridge (your solution).',
      };
    }

    case 'social-copy': {
      const subtype = detectSocialSubtype(lower);
      if (subtype === 'linkedin') {
        return {
          framework: 'PAS',
          path: 'persuasion-frameworks/references/pas.md',
          rationale:
            'LinkedIn content maps to PAS because professional audiences respond to problem framing. Surface a pain, agitate the stakes, then present the insight or solution.',
        };
      }
      return {
        framework: 'AIDA',
        path: 'persuasion-frameworks/references/aida.md',
        rationale:
          'General social copy maps to AIDA because short-form content needs to stop the scroll (attention), hold interest, create desire, and prompt an action in seconds.',
      };
    }

    case 'conversion-copy': {
      const subtype = detectConversionSubtype(lower);
      if (subtype === 'signup') {
        return {
          framework: 'None',
          path: 'conversion-copy/references/signup-flows.md',
          rationale:
            'Signup flows use clear microcopy, not a persuasion arc: the visitor has already decided to try, so the copy removes doubt and friction at each field.',
        };
      }
      // pricing default (also covers checkout, a/b, trial, conversion, funnel)
      return {
        framework: 'FAB',
        path: 'persuasion-frameworks/references/fab.md',
        rationale:
          'Pricing pages map to FAB because the reader is evaluating what they get. Connecting features and advantages to concrete benefits at each tier removes purchase hesitation.',
      };
    }

    default: {
      // Fallback: unknown domain defaults to marketing-copy / AIDA
      return {
        framework: 'AIDA',
        path: 'persuasion-frameworks/references/aida.md',
        rationale:
          'No keyword match found for this copy type. Using AIDA as the fallback framework -- AIDA is the most broadly applicable framework and works across marketing contexts, providing a clear structure for any persuasive message.',
      };
    }
  }
}
