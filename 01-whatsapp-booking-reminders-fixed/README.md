# Demo 1 — WhatsApp booking reminders, rescued

**Portfolio demo.** Built to show a fix pattern; it contains no client data and
makes no claim about past client work. Import `workflow-fixed.json` into n8n,
replace the placeholder queue/alert URLs and WhatsApp credentials, and send
`sample-payload.json` to the webhook.

## What was broken (`workflow-broken.json`)
- Reminder sent immediately at booking time instead of T-24h / T-2h.
- No phone normalization (`055...` vs `+96655...` treated as different people).
- No idempotency: a retried webhook sent duplicate reminders.
- No timezone handling and no error branch: failures vanished silently.

## The fix (`workflow-fixed.json` + `logic.js`)
1. Validate + normalize the Saudi mobile to `9665xxxxxxxx`; reject bad input loudly.
2. Compute reminder times in UTC from an offset-aware `startsAt`.
3. Idempotency key = clinic + phone + start time, so retries dedupe safely.
4. Scheduling call retries 3x with backoff, then routes to a dead-letter alert
   instead of failing silently.
5. Webhook always responds (`scheduled` / `duplicate`) so the sender can stop retrying.

## Verify
`node logic.test.js` — covers normalization, dedupe-key stability across
formats/timezones, and exact reminder timestamps.
