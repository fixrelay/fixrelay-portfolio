// Tested core logic for the fixed workflow (mirrors the Code node).
function normalizeSaudiMobile(raw) {
  const digits = String(raw || '').replace(/[^0-9]/g, '').replace(/^00/, '');
  const national = digits.startsWith('966') ? digits : digits.replace(/^0/, '966');
  if (!/^9665\d{8}$/.test(national)) throw new Error('Invalid Saudi mobile: ' + raw);
  return national;
}
function planReminders({ clinicId, phone, startsAt }) {
  const start = new Date(startsAt);
  if (isNaN(start)) throw new Error('Invalid startsAt: ' + startsAt);
  const normalizedPhone = normalizeSaudiMobile(phone);
  return {
    phone: normalizedPhone,
    startsAtUtc: start.toISOString(),
    // Same booking retried by the sender produces the same key -> safe to dedupe.
    idempotencyKey: [clinicId, normalizedPhone, start.toISOString()].join(':'),
    reminder24hAt: new Date(start - 24 * 3600e3).toISOString(),
    reminder2hAt: new Date(start - 2 * 3600e3).toISOString(),
  };
}
module.exports = { normalizeSaudiMobile, planReminders };
