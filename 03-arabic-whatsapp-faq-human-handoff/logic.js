// Tested core logic for the fixed workflow (mirrors the Code node).
// Approved canned answers only: the bot never invents prices or policies.
const ANSWERS = {
  price: 'أسعارنا تبدأ من ١٥٠ ريالاً، والسعر النهائي يعتمد على الخدمة. أرسل اسم الخدمة وسنؤكد لك السعر.',
  booking: 'للحجز أرسل: الاسم، الخدمة، واليوم والوقت المناسبين، وسنؤكد موعدك فوراً.',
  location: 'موقعنا: حي الياسمين، طريق الملك فهد. أرسل كلمة «خريطة» وسنرسل لك رابط الموقع.',
};
function normalizeArabic(s) {
  return String(s || '')
    .replace(/[ً-ٲٰـ]/g, '')   // diacritics + tatweel
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}
const INTENTS = [
  ['human', ['موظف', 'انسان', 'اتكلم مع', 'خدمة العملاء']],
  ['price', ['سعر', 'كم', 'تكلفة', 'بكم']],
  ['booking', ['حجز', 'موعد', 'احجز']],
  ['location', ['موقع', 'عنوان', 'وين', 'فين']],
];
function keyMatches(text, tokens, key) {
  const k = normalizeArabic(key);
  if (k.includes(' ')) return text.includes(k);
  // Short keys (e.g. كم) must match a whole word, otherwise موقعكم
  // ("your location") would wrongly trigger the price intent.
  return tokens.some(tok => tok === k || (k.length >= 3 && tok.includes(k)));
}
function routeMessage(text) {
  const t = normalizeArabic(text);
  const tokens = t.split(/[^\u0600-\u06FF0-9]+/).filter(Boolean);
  for (const [intent, keys] of INTENTS) {
    if (keys.some(k => keyMatches(t, tokens, k))) {
      return intent === 'human'
        ? { intent, action: 'handoff' }
        : { intent, action: 'reply', answer: ANSWERS[intent] };
    }
  }
  // Unknown -> human, never a guessed answer.
  return { intent: 'unknown', action: 'handoff' };
}
module.exports = { normalizeArabic, routeMessage, ANSWERS };
