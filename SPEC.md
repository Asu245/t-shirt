# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: BRAND-001 implementation merged to `main`; competitor/audience research review in progress.
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: Learner selected the modernist preview, approved the shared hero copy and SVG wordmark, approved two proposed ethical elements, and chose to keep the current layout after desktop/mobile observations. On 2026-11-23, the learner confirmed the practical minimalist as the primary audience and the design-conscious shopper as the contrasting secondary hypothesis. These are design hypotheses, not validated customer research. An earlier plain-layer idea remains documented in LEARNING.md as an explored alternative, not the current secondary persona. The styling-tip benefit is accepted from an AI example; the learner explained how the inclusive line could help. Implementation is on `main`; the full prepared check for BRAND-001 was previously recorded as passing. On 2026-12-07, the learner described the warm and minimalist served page and revised the negative-size check meaning after a hint: it should catch an item being added without a selected size. Reviewer retries and final project review remain open.
- Next small decision: Decide whether to keep and merge the research/formatting fix after the PR is updated and final checks are shown.

## Product boundary

The product stays the same white T-shirt in both previews. The baseline has a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

| Tiny card                    | Primary audience                                                                                                 | Secondary audience                                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Situation                    | Someone who does not know what else to wear and needs a simple shirt to throw on; broad audience is a hypothesis | Someone who wants an understated shirt and pays attention to presentation, silhouette, and garment details |
| Goal or meaning              | An easy default when getting dressed feels uncertain                                                             | Understand the design and whether the garment suits the intended use                                       |
| Concern                      | Not chosen yet                                                                                                   | A minimal page may omit useful product facts                                                               |
| Page should help them decide | What to wear more easily and with less time spent pondering (learner paraphrase)                                 | Whether the shirt suits their preferences, using only verified product information                         |
| Evidence                     | Learner-confirmed design hypothesis on 2026-11-23; not validated                                                 | Learner-confirmed contrasting design hypothesis on 2026-11-23; not validated                               |

## Early brand brief

| Decision                            | Agreement                                                                    |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| Brand name                          | Min                                                                          |
| One-sentence promise                | “Just good old reliable for when you don't know what to wear”                |
| Primary archetype (brand character) | Innocent                                                                     |
| Three voice traits                  | Calm, reassuring, reliable (learner approved “reliable” after AI suggestion) |
| One example line in this voice      | Not chosen yet                                                               |
| Predicted audience effect           | “It will give them a sense of relief and comfort.”                           |

## Visual decision

The learner approved using their promise as the shared headline and wrote the support sentence below. The button label remains an AI draft. Both previews use the same product image, product facts, headline, support, and action.

- **Shared headline (approved):** “Just good old reliable for when you don't know what to wear”
- **Support sentence (learner wording):** “A reliable t-shirt for your times of uncertainty”
- **Action (learner approved):** “See the shirt”
- **Paired preview index:** [Open both explorations](public/explorations/index.html)
- **Logo (approved):** [Preview at navigation and small sizes](public/explorations/min-logo-proposal.html); [SVG asset](public/explorations/min-logo-proposal.svg). It is a one-color geometric wordmark, inspected at 108px and 52px.
- **Modernist:** [Preview](public/explorations/min-modernist.html) — Josef Müller-Brockmann, _Musica Viva_ (1957), [MoMA record](https://www.moma.org/collection/works/4885). The inspected poster has aligned type columns, a warm field, and sparse diagonal bars. The exploration uses a two-column grid, clear type hierarchy, muted ink, and restrained diagonal accents. Intended effect: steady and easy to scan. Risk: could feel formal or distant.
- **Postmodernist:** [Preview](public/explorations/min-postmodernist.html) — April Greiman, _Your Turn, My Turn_ (1983), [Cooper Hewitt reference](https://www.cooperhewitt.org/2017/08/30/26363/). The inspected poster layers offset red/cyan type, a globe photograph, and scattered shapes. The exploration overlaps type and panels and uses muted clay, blue, and butter tones. Intended effect: make the default feel human and memorable. Risk: could feel visually busy.
- **Chosen direction:** Modernist preview selected by learner. **Visible detail noticed:** Clear headline hierarchy. The connection to visitor relief/comfort remains assisted and not yet explained in the learner's own words.
- **Original SVG logo:** Learner approved the one-color geometric wordmark; applied at [storefront asset](public/assets/min-wordmark.svg).
- **Monochrome and small-size variants:** The same one-color SVG is used at header and guide sizes.
- **Logo review at actual use size:** Rendered in the shared header at 120×40 and in the live guide at large and small sizes; one-color geometric artwork is legible in these views.
- **Shared palette, typography, spacing, assets:** Clean/minimal and soft/warm; live tokens in [shared stylesheet](public/styles.css), reused by storefront, style guide, and studio.

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record the actual interface/copy, mechanism, and visitor benefit. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle                                    | Actual copy or interaction                                                        | Visitor benefit / factual support                                                                                                                                |
| -------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reciprocity (approved proposal; implemented) | “A simple start: pair the white T-shirt with something you already like wearing.” | Free useful styling suggestion; gives an unsure visitor a place to start. Learner accepted this AI-suggested benefit; no conversion effect claimed.              |
| Unity (approved proposal; implemented)       | “For anyone who wants getting dressed to feel simpler.”                           | Learner said it could make deciding what to wear easier and take less time. This is a design hypothesis, not customer research; no popularity or product claims. |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner chooses audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color.
- The storefront and live style guide share CSS variables, typography, components, and assets.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, one actual check is discussed, and the learner reports browser, keyboard, and mobile observations.
- The issue, branch, commit, and PR explain the feature in the learner's repository; the learner approves keeping and merging it, and the merge into `main` is verified. Publishing is separate.

## Evidence

| Spec ID   | Files                                                                                                                                                                                                                  | Issue / PR                                                                         | Checks and observations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | [Storefront](public/index.html), [live style guide](public/styleguide.html), [shared stylesheet](public/styles.css), [Min wordmark](public/assets/min-wordmark.svg), [paired previews](public/explorations/index.html) | [Issue #1](https://github.com/Asu245/t-shirt/issues/1); branch `feature/brand-001` | Hero previews: Chromium inspection at 1440×1000 and 390×844; shared copy matched, shirts loaded, no visible overflow/errors. Logo proposal rendered at 960×720; SVG legible at 108px and 52px. Final storefront/guide/studio renders inspected at 1440×1000 and 390×844; no horizontal overflow or page errors. `npm run format` applied; Windows lint globs corrected; preview aria labels and CSS lint issues fixed. Full `npm run check` passes: format, lint, 7 server tests, and 10 Chromium tests. Learner described the page as simple and easy to understand; while tabbing, identified the size controls and Add to bag as focus targets; on narrow view, said spacing felt comfortable and not cramped, then approved keeping the layout. An earlier plain-layer hypothesis was explored and remains in LEARNING.md as historical context; the current learner-confirmed secondary hypothesis is the design-conscious shopper. Test interpretation and final peer review remain pending. PR #6 was merged into `main`; competitor/audience research is under PR #7. |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.

## Competitor research review

- **Research document:** [Competitor and audience research](docs/competitor-audience-research.md), with official UNIQLO, COS, and Everlane source links and an access date of 2026-11-23.
- **Status:** Research draft is on branch `research/competitor-audience-review`. Learner confirmed the practical minimalist as primary and design-conscious shopper as secondary on 2026-11-23. Both remain unvalidated design hypotheses, not customer findings.
- **Research-to-feature trace:** The document maps observed competitor page patterns to proposed Min features and planned checks. Planned checks are not reported as completed results.

### Competitor and audience research refresh — 2026-12-06

- **Updated desk research:** [Competitor and audience research refresh](docs/competitor-audience-research-refresh-2026-12-06.md). Rechecked official UNIQLO, COS, and Everlane US T-shirt pages; recorded observed page patterns separately from interpretation.
- **Audience status:** Practical Minimalist remains the learner-confirmed primary design hypothesis; Design-conscious shopper remains the secondary hypothesis. Neither is validated customer research.
- **Next evidence:** Conduct the proposed open-ended audience conversations and observe the core product/size/demo-bag task before describing either audience as validated.
- **Limit:** No Min fabric, fit, care, sourcing, durability, sustainability, or sales claims should be added without product-specific evidence.
