# Demo 2 — Lead -> CRM sync, rescued

**Portfolio demo.** No client data; no claim about past client work. Import
`workflow-fixed.json` into n8n and replace the placeholder CRM/alert URLs.

## What was broken (`workflow-broken.json`)
- Fire-and-forget POST: a CRM timeout or 500 lost the lead forever.
- `Create` instead of upsert: every form resubmit made a duplicate contact.
- No validation: malformed emails entered the CRM and broke later campaigns.
- No alerting: nobody knew sync had stopped until sales noticed empty lists.

## The fix (`workflow-fixed.json` + `logic.js`)
1. Validate + normalize (trim/lowercase email, collapse name whitespace).
2. Upsert on a stable dedupe key (`lead:<email>`) — retries are safe.
3. 3 retries with exponential backoff for transient CRM failures.
4. Permanent failures go to a dead-letter alert with the full payload,
   so a human can replay them instead of losing the lead.
5. Webhook responds explicitly so senders don't retry blindly.

## Verify
`node logic.test.js` — mapping, dedupe-key stability, backoff schedule.
