import test from 'node:test';
import assert from 'node:assert/strict';
import { isDMClarification } from '../src/helpers/dmQuestion.js';

test('standalone observations and follow-ups skip automatic attacks and encounters', () => {
  for (const message of ['Can I see a goblin on the right?', 'Is he armed?', 'DM: How far is the goblin?', 'What can I see?', 'Is the attack roll high enough?']) {
    assert.equal(isDMClarification(message), true, message);
  }
});

test('actions, NPC dialogue and mixed turns stay in gameplay', () => {
  for (const message of ['I search both sides.', 'I ask Bramble, “Is he armed?”', '"Is he armed?"', 'Can I see him? I attack.', 'I cast Detect Magic. Is he enchanted?', 'Can I attack him?', '2']) {
    assert.equal(isDMClarification(message), false, message);
  }
});
