const assert = require('node:assert');
const { mapLead, backoffMs } = require('./logic');
assert.deepEqual(mapLead({ email: '  Sara@Example.COM ', name: ' Sara  Ali ', source: 'landing' }),
  { email: 'sara@example.com', name: 'Sara Ali', source: 'landing', dedupeKey: 'lead:sara@example.com' });
assert.throws(() => mapLead({ email: 'not-an-email' }), /Invalid email/);
assert.equal(mapLead({ email: 'a@b.co' }).dedupeKey, mapLead({ email: 'A@B.CO' }).dedupeKey);
assert.deepEqual([0,1,2,3,9].map(backoffMs), [1000,2000,4000,8000,30000]);
console.log('demo2 logic tests passed');
