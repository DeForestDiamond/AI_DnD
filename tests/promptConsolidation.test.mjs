import { UNARMED_EQUIPMENT_RULES, UNARMED_ITEM_TAG_EXAMPLE } from '../src/helpers/unarmedEquipmentRules.js';
import { naturalAttackLine } from '../src/helpers/naturalAttacks.js';
import { movementContext } from '../src/helpers/movement.js';
import { featsContext } from '../src/constants/feats.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { CONFLICT_RESISTANCE_BLOCK } from '../src/prompts/conflict.js';
import { SETTING_SOCIAL_RULES, MORALIZING_RULES, PRACTICAL_DECISION_RULES } from '../src/prompts/socialNorms.js';
import { PLAYER_AGENCY_BLOCK } from '../src/prompts/playerAgency.js';
import { DM_ROLE_BLOCK } from '../src/prompts/dmRole.js';
import { FIRST_CONTACT_ROLL_RULES, ROLL_RESOLUTION_RULES, WEAPON_ATTACK_RULES } from '../src/prompts/tags.js';
import { CHARACTER_CHOICES_BLOCK as fullChoices, DELEGATION_BLOCK as fullDelegation } from '../src/prompts/shared.js';
import { CHARACTER_CHOICES_BLOCK as leanChoices, DELEGATION_BLOCK as leanDelegation } from '../src/prompts/sharedLow.js';
import { buildSystemPrompt, buildSystemPromptSonnet, buildSystemPromptSol, buildSystemPromptTerra, buildSystemPromptGrok43, buildSystemPromptGrok46 } from '../src/hooks/useGame.js';

const character=()=>({...structuredClone(EMPTY_CHAR),name:'Test',race:{name:'Human'},cls:{name:'Fighter'},level:3,hp:12,maxHp:12});
const copies=(text,block)=>text.split(block).length-1;
const cases=[
  [buildSystemPrompt,leanChoices,58906],
  [buildSystemPromptSonnet,fullChoices,50506],
  [buildSystemPromptSol,fullChoices,61618],
  [buildSystemPromptTerra,'give exactly four numbered suggestions this character could act on now',55899],
  // Since consolidation, horror guidance added 1,705 characters and the length rule added 920.
  // The class/skill expansion and additional state/AC instructions deliberately
  // increase the compact prompt. Retain a bounded 2,000-character allowance
  // for these additions, while testing all safeguard counts above.
  [buildSystemPromptGrok43,null,37798 + 1705 + 920 + 2000],
  [buildSystemPromptGrok46,fullChoices,45467],
];

for(const [build,choices,before] of cases) {
  test(`${build.name} includes consolidated safeguards once while retaining its shared variant`,()=>{
    for(const storyMode of ['arcs','continuous']) {
      for(const fantasyTone of ['standard','full-dark']) {
        for(const driver of [{arc:{antagonist:'Ghouls'}},{adventure:{title:'Test',premise:'Test'}}]) {
          const c={...character(),...driver,storyMode,fantasyTone};
          const p=build(c);
          assert.equal(copies(p.static,CONFLICT_RESISTANCE_BLOCK),1);
          assert.equal(copies(p.static,SETTING_SOCIAL_RULES),1);
          assert.equal(copies(p.static,MORALIZING_RULES),1);
          assert.equal(copies(p.static,PRACTICAL_DECISION_RULES),1);
          const delegation=[buildSystemPromptSonnet,buildSystemPromptSol,buildSystemPromptGrok46].includes(build) ? fullDelegation : leanDelegation;
          if (build === buildSystemPromptTerra) {
            assert.equal(copies(p.static,delegation),0);
            assert.equal(copies(p.static,'Those given a job own routine decisions within their authority.'),1);
          } else {
            assert.equal(copies(p.static,delegation),1);
            assert.equal(copies(p.static,'── DELEGATION & ADMINISTRATIVE PACING ──'),1);
          }
          assert.equal(copies(p.static,'NPC KNOWLEDGE HAS A SOURCE.'),1);
          assert.equal(copies(p.static,'GENDER BALANCE APPLIES WITHIN ROLES'),1);
          assert.equal(copies(p.static,PLAYER_AGENCY_BLOCK),choices?1:0);
          if(choices) assert.ok(p.static.includes(choices));
          assert.match(p.static,/Half-elves alone do not satisfy/);
          assert.match(p.static,/permission to inspect is not completed inspection/);
          if (build === buildSystemPromptTerra) assert.match(p.static,/revise terms within their means or seek another helper/);
          else assert.match(p.static,/undead attack/);
          assert.match(p.static,/never by message count/);
          assert.match(p.static,/actually witnessed/);
        }
      }
    }
    // Measure core instructions without an Adventure payload: that payload now
    // lives in the system block rather than on the outgoing user message.
    const p=build({...character(),arc:null});
    const originalOpening = build === buildSystemPrompt
      ? 'You are a Dungeon Master running a D&D 5e adventure, narrating a wholly fictional fantasy world.'
      : `You are the Dungeon Master for a D&D 5e game called Tales of the Realm, ${[buildSystemPromptGrok43,buildSystemPromptGrok46].includes(build) ? 'running' : 'narrating'} a wholly fictional fantasy world.`;
    // Measure the consolidation against its old baseline, excluding the
    // deliberately restored roll safeguards and new behavioral rules added
    // after that cleanup. Their single inclusion is checked above.
    // Unarmed equipment mechanics and their example are deliberate new content;
    // test their presence separately, but exclude them from the historical cleanup budget.
    assert.equal(copies(p.static,UNARMED_EQUIPMENT_RULES),1);
    assert.equal(copies(p.static,UNARMED_ITEM_TAG_EXAMPLE),1);
    // Restore the old opening for this historical size comparison; dmRole tests
    // separately verify the expanded referee policy remains first and present.
    assert.equal(copies(p.static,'Clothing fields: name | clothing | armor | bonuses or empty | label'),1);
    assert.equal(copies(Object.values(p).join(''),movementContext(character())),1);
    assert.ok(Object.values(p).join('').replace(movementContext(character()),'').replace(/Clothing fields: name \| clothing \| armor \| bonuses or empty \| label[\s\S]*?(?=Magic fields:)/,'').replace(' Permanent movement bonuses use speed:N (walking), swimspeed:N, climbspeed:N or flyspeed:N in feet; the latter three can grant a new movement mode. These are additive, not replacement speeds. Do not repeat numerical bonuses in label. Conditional flight, teleportation, temporary effects and terrain permissions belong in label.;',';').replace(',speed,swimspeed,climbspeed,flyspeed:N',':N').replace(featsContext(character()),'').replace(' | Natural: '+naturalAttackLine(character()),'').replace(`\n- ${UNARMED_EQUIPMENT_RULES}\n${UNARMED_ITEM_TAG_EXAMPLE}`,'').replace('; explicit unarmed-only modifiers: unarmedattack:N, unarmeddamage:N','').replace(' and supported typed unarmed dice keys','').replace(DM_ROLE_BLOCK,originalOpening).replace(`${WEAPON_ATTACK_RULES}\n`,'').replace(`\n\n${MORALIZING_RULES}`,'').replace(`\n\n${PRACTICAL_DECISION_RULES}`,'').replace(`\n\n${fullDelegation}`,'').replace(`\n\n${leanDelegation}`,'').replace(`${FIRST_CONTACT_ROLL_RULES}\n`,'').replace(`${ROLL_RESOLUTION_RULES}\n`,'').length < before);
  });
}

test('model-specific narration and pacing choices survive consolidation',()=>{
  const c=character();
  const haiku=buildSystemPrompt(c);
  assert.match(haiku.static,/HAIKU REMINDER/);
  assert.match(haiku.static,/TIME & DISTANCE/);
  assert.match(haiku.static,/BIO IS NOT THE PLOT/);
  assert.match(buildSystemPromptSonnet(c).static,/Maximum 3 paragraphs, 200 words/);
  assert.match(buildSystemPromptTerra(c).static,/250–450 words/);
  assert.match(buildSystemPromptSol(c).static,/FORWARD MOTION/);
  assert.match(buildSystemPromptGrok46(c).static,/at least 2 narrative paragraphs/);
  const grok43=buildSystemPromptGrok43(c).static;
  assert.equal(copies(grok43,'── DARK FANTASY / HORROR — UNFLINCHING ──'),1);
  assert.match(grok43,/Freely carry clear intent through ordinary intermediate actions/);
  assert.equal(copies(grok43,'RESPONSE LENGTH AND SHAPE ARE NOT FIXED.'),1);
  assert.match(grok43,/One dense paragraph plus a short closer is not a default/);
  assert.match(grok43,/Vary paragraph count and internal rhythm across responses/);
  assert.match(grok43,/Describe the distinct things that are happening/);
  assert.ok(!grok43.includes(PLAYER_AGENCY_BLOCK));
});

