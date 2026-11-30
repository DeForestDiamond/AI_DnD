import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES, STARTING_GEAR } from '../src/constants/classes.js';
import { getAbilityCounts, getAvailableAbilities } from '../src/constants/abilities.js';
import { SUBCLASSES, SUBCLASS_PICK_LEVEL } from '../src/constants/subclasses.js';
import { MULTICLASS_OPTIONS } from '../src/constants/multiclass.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { applyFerocity, setBeastheartBond, restoreFerocity, beastheartContext } from '../src/helpers/beastheart.js';
import * as game from '../src/hooks/useGame.js';

const cls = CLASSES.find(c => c.name === 'Beastheart');
const base = {...EMPTY_CHAR, cls, race:{name:'Elf'}, name:'Ash', stats:cls.stats, classLevels:{Beastheart:1}};
test('creation, advancement and exploit choices use Beastheart class level', () => {
  assert.ok(STARTING_GEAR.Beastheart.slots.mainhand);
  assert.equal(Object.keys(MULTICLASS_OPTIONS.Beastheart.features).length, 10);
  assert.equal(SUBCLASS_PICK_LEVEL.Beastheart, 3);
  assert.equal(Object.keys(SUBCLASSES.Beastheart).length, 5);
  assert.equal(getAbilityCounts('Beastheart', 1).martial, 0);
  assert.equal(getAbilityCounts('Beastheart', 2).martial, 3);
  assert.ok(getAvailableAbilities('Beastheart', 2).martial.includes('Opening Strike'));
});

test('bonding an existing companion preserves gear and history across saving, rewinding and rebonding', () => {
  const luna = {race:'Displacer beast', notes:'Rescued as a cub.', slots:{neck:'Silver collar'}};
  const char = {...base, cls:{name:'Fighter'}, classLevels:{Fighter:8, Beastheart:1}, companions:{Luna:luna}};
  const bonded = setBeastheartBond(char, {name:' luna ', species:'Owlbear'});
  assert.deepEqual(Object.keys(bonded.companions), ['Luna']);
  const saved = JSON.parse(JSON.stringify(applyFerocity('[FEROCITY: 7]', bonded)));
  assert.deepEqual(saved.companions.Luna, {...luna, beastheartBond:true, ferocity:7});
  assert.deepEqual(applyFerocity('[FEROCITY: 7]', saved), saved);
  assert.equal(applyFerocity('[FEROCITY: 0]', saved).companions.Luna.ferocity, 0);
  assert.equal(restoreFerocity(saved, {name:'Luna',ferocity:2}).companions.Luna.ferocity, 2);
  const switched = setBeastheartBond(saved, {name:'Ember',species:'Hell hound'});
  assert.deepEqual(switched.companions.Luna, luna);
  assert.equal(switched.companions.Ember.ferocity, 0);
  assert.equal(beastheartContext({...saved,contextExclusions:{companions:{Luna:true}}}), '');
});

test('every DM receives the bonded creature, available exploits and saved Ferocity for a multiclass character', () => {
  const char = setBeastheartBond({...base, cls:{name:'Fighter'}, level:9, classLevels:{Fighter:7,Beastheart:2},
    abilities:{martial:['Opening Strike']}}, {name:'Bramble',species:'Owlbear'});
  for (const build of [game.buildSystemPrompt,game.buildSystemPromptSonnet,game.buildSystemPromptSol,
    game.buildSystemPromptTerra,game.buildSystemPromptGrok43,game.buildSystemPromptGrok46]) {
    const prompt = Object.values(build(applyFerocity('[FEROCITY: 5]', char))).join('\n');
    assert.match(prompt,/Bramble is the bonded companion. Current Ferocity: 5/);
    assert.match(prompt,/Opening Strike \(3 Ferocity\)/);
    assert.doesNotMatch(prompt,/Perfected Bond/);
  }
});
