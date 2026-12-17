# Demo 3 — Arabic WhatsApp FAQ with human handoff, rescued

**Portfolio demo.** No client data; no claim about past client work. Import
`workflow-fixed.json` into n8n and replace placeholder URLs/credentials.

## What was broken (`workflow-broken.json`)
- Exact-match switch: `السَّعر` (with diacritics), `بكم؟`, or any dialect
  wording fell through and the customer got silence.
- No human escape hatch: frustrated customers looped in the bot.
- Risky temptation: letting a model improvise prices/policies.

## The fix (`workflow-fixed.json` + `logic.js`)
1. Arabic normalization (diacritics/tatweel stripped, إ/أ/آ->ا, ة->ه, ى->ي)
   before keyword matching, so real customer wording matches.
2. Intent routing for price / booking / location with **approved canned
   answers only** — the bot never invents a price or policy.
3. Explicit human intent *and* every unknown message become a helpdesk
   ticket with the original text, instead of a guessed reply.
4. Send failures retry 3x, then dead-letter alert.

## Verify
`node logic.test.js` — normalization, dialect samples, handoff rules.
