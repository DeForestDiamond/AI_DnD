// Suppress automatic rolls only for standalone clarifications. The DM still
// adjudicates uncertain perception and any required checks in context.
const clarificationStarts = [
  /^(?:can|do) (?:I|we) (?:see|hear|smell|tell|know|recognize)\b/i,
  /^(?:is|are|was|were) (?:there|he|she|it|they|the|that|this|those|these|my|our)\b/i,
  /^(?:what|where|who|when|how (?:many|much|far|long|close|tall|old)) (?:is|are|was|were|can I see|do I see)\b/i,
  /^what (?:can|do) (?:I|we) (?:see|hear|smell|know)\b/i,
];

export function isDMClarification(message) {
  const text = message.trim().replace(/^(?:DM|OOC)[:,]\s*/i, '');
  if (!/^[^?!"“”\n;]+\?+$/.test(text)) return false;
  if (/\.\s|\b(?:then|and I|I (?:ask|say|tell|cast|attack|search|roll))\b/i.test(text)) return false;
  return clarificationStarts.some(pattern => pattern.test(text));
}
