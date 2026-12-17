// Tested core logic for the fixed workflow (mirrors the Code node).
function mapLead(raw) {
  const email = String(raw.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Invalid email: ' + raw.email);
  return {
    email,
    name: String(raw.name || '').trim().replace(/\s+/g, ' '),
    source: raw.source || 'unknown',
    // Upsert key: resubmitting the same lead updates one contact, never duplicates.
    dedupeKey: 'lead:' + email,
  };
}
// Exponential backoff schedule (ms) used between retry attempts.
function backoffMs(attempt) { return Math.min(1000 * 2 ** attempt, 30000); }
module.exports = { mapLead, backoffMs };
