import { DAMAGE_TYPES } from '../src/utils/weaponDamage.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getNaturalAttacks, naturalAttackByName, naturalAttackLine, resolveAttackProfile, needsFormAdjudication, parseFormAttack, describeAttackDamage } from '../src/helpers/naturalAttacks.js';
import { useGame, performAttack, buildSystemPrompt, buildSystemPromptSol, buildSystemPromptTerra, buildSystemPromptSonnet, buildSystemPromptGrok43, buildSystemPromptGrok46 } from '../src/hooks/useGame.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { parseDMItem } from '../src/constants/items.js';

const c=(name='Fighter',level=1,race='Human')=>({...structuredClone(EMPTY_CHAR),name:'Test',cls:{name},race:{name:race},level,classLevels:{[name]:level},stats:{str:14,dex:18,con:16,int:10,wis:14,cha:10}});
const game=char=>useGame({charRef:{current:char},apiKey:'test',openAiApiKey:'test',xAiApiKey:'test'});
function fixed(fn,value=.5){const before=Math.random;Math.random=()=>value;try{return fn();}finally{Math.random=before;}}
const unarmed=char=>naturalAttackByName(char,'unarmed');
test('standard unarmed uses STR, fixed one damage and no extra dice on critical',()=>{
  const char=c();const w=unarmed(char);
  assert.equal(w.attackAbility,'str');assert.equal(w.statBonus,2);
  assert.equal(describeAttackDamage(w),'3 bludgeoning');
  assert.equal(fixed(()=>performAttack(w,char.stats,char.level)).totalDmg,3);
  assert.equal(fixed(()=>performAttack(w,char.stats,char.level),.999).totalDmg,3);
  char.stats.str=6;
  assert.equal(fixed(()=>performAttack(unarmed(char),char.stats,char.level)).totalDmg,0);
});
test('monk and pugilist damage scale by class level, not total level, and dice never stack',()=>{
  const monk=c('Monk',3);
  assert.equal(unarmed(monk).damage,'1d6');assert.equal(unarmed(monk).attackAbility,'dex');
  monk.level=18;monk.classLevels.Fighter=15;assert.equal(unarmed(monk).damage,'1d6');
  monk.classLevels.Monk=6;assert.equal(unarmed(monk).damage,'1d8');
  monk.slots.armor='Chain Shirt';assert.equal(unarmed(monk).damage,'0d1');
  const pug=c('Pugilist',7);assert.equal(unarmed(pug).damage,'1d10');assert.equal(unarmed(pug).attackAbility,'str');
  pug.classLevels.Monk=10;pug.classLevels.Pugilist=10;assert.ok(['1d10','1d12'].includes(unarmed(pug).damage));
});
test('feat, fighting style, and explicit equipment bonuses are compatible without stacking dice',()=>{
  const char=c();char.feats=['Tavern Brawler'];assert.equal(unarmed(char).damage,'1d4');
  char.abilities.martial=['Fighting Style - Unarmed Fighting'];assert.equal(unarmed(char).damage,'1d8');
  char.slots.mainhand='Longsword';char.items.Longsword={type:'weapon',damage:'1d8',bonus:4};
  assert.equal(unarmed(char).damage,'1d6');
  const gloves=parseDMItem('Brawler Gloves | magic | hands | unarmedattack:2,unarmeddamage:3,str:2 | Empower fists').data;
  char.slots.hands='Brawler Gloves';char.items['Brawler Gloves']=gloves;
  const w=unarmed(char);assert.equal(w.statBonus,3);assert.equal(w.attackOnlyBonus,2);assert.equal(w.damageBonus,3);
  const r=fixed(()=>performAttack(w,char.stats,char.level));assert.equal(r.atkBonus,7);assert.equal(r.totalDmg,10);
  assert.equal(resolveAttackProfile(char,'mainhand').bonus,4);
});
test('racial natural profiles and dhampir Constitution bite',()=>{
  for(const [race,name,type,die] of [['Tabaxi','claws','slashing','1d6'],['Tortle','claws','slashing','1d6'],['Aarakocra','talons','slashing','1d6'],['Lizardfolk','bite','piercing','1d6'],['Centaur','hooves','bludgeoning','1d6'],['Minotaur','horns','piercing','1d6'],['Satyr','ram','bludgeoning','1d6'],['Leonin','claws','slashing','1d4'],['Dhampir','bite','piercing','1d4']]){
    const char=c('Fighter',1,race);const w=naturalAttackByName(char,name);assert.equal(w.damage,die);assert.equal(w.damageType,type);assert.equal(w.attackAbility,race==='Dhampir'?'con':'str');
  }
  assert.equal(naturalAttackByName(c(),'claws'),null);
  assert.equal(naturalAttackByName(c('Monk',10,'Tabaxi'),'claws').damage,'1d10');
});
test('declared punches never use held weapon, and generic empty-hand attacks roll unarmed',()=>{
  const char=c();char.slots.mainhand='Sword';char.items.Sword={type:'weapon',damage:'3d12',bonus:5};
  const g=game(char);
  const punch=fixed(()=>g.buildActionContext('I punch the goblin.'));
  assert.equal(punch.rollResult.weapon,'Unarmed Strike');assert.equal(punch.rollResult.dmg,3);
  assert.equal(fixed(()=>g.buildActionContext('I attack the goblin.')).rollResult.weapon,'Sword');
  assert.equal(g.buildActionContext('I say "punch the goblin".').rollResult,null);
  char.slots.mainhand=null;
  assert.equal(fixed(()=>g.buildActionContext('I attack the goblin.')).rollResult.weapon,'Unarmed Strike');
  assert.equal(g.buildActionContext('I bite the goblin.').rollResult,null);
  char.slots.mainhand='Sword';assert.equal(g.buildActionContext('I bite.').rollResult,null);
});
test('DM requests and critical results agree with the automated calculator',()=>{
  const char=c('Pugilist',4);const g=game(char);
  const r=fixed(()=>g.interceptRollRequest('[ROLL: unarmed attack difficulty 15]',char),.999);
  assert.equal(r.rollResult.dmg,18);assert.match(r.resultText,/critical/);
  assert.equal(fixed(()=>g.buildActionContext('I kick the goblin.'),.999).rollResult.dmg,18);
  assert.equal(g.interceptRollRequest('[ROLL: claws attack difficulty 15]',char).rollResult,null);
  assert.equal(g.interceptRollRequest('[ROLL: offhand attack difficulty 15]',char).rollResult,null);
});
test('temporary form uses explicit stat block, not player ability or proficiency',()=>{
  const char=c('Druid',4);const g=game(char);
  assert.ok(needsFormAdjudication(char));
  assert.equal(g.buildActionContext('I punch the guard.').rollResult,null);
  assert.equal(g.buildActionContext('I bite the guard.').rollResult,null);
  const tag='[ROLL: form attack difficulty 14 | damage:2d6+3 | tohit:5 | type:piercing]';
  assert.equal(parseFormAttack(tag).weapon.fixedAttackBonus,5);
  const r=fixed(()=>g.interceptRollRequest(tag,char));
  assert.equal(r.rollResult.value,16);assert.equal(r.rollResult.dmg,11);
  assert.equal(fixed(()=>g.interceptRollRequest(tag,char),.999).rollResult.dmg,27);
  assert.equal(g.interceptRollRequest('[ROLL: form attack difficulty 14]',char).rollResult,null);
});
test('all model prompts expose matching permanent natural attack math and roll contract',()=>{
  const char=c('Monk',6,'Tabaxi');
  for(const build of [buildSystemPrompt,buildSystemPromptSol,buildSystemPromptTerra,buildSystemPromptSonnet,buildSystemPromptGrok43,buildSystemPromptGrok46]){
    const p=Object.values(build(char)).join('\n');
    assert.ok(p.includes(naturalAttackLine(char)));
    assert.match(p,/ROLL: unarmed attack difficulty 15/);
    assert.match(p,/ROLL: form attack difficulty 15/);
  }
});


test('all 13 typed unarmed dice parse, and invalid dice are not accepted',()=>{
  const valid=DAMAGE_TYPES.map(t=>'unarmed'+t+':2d6').join(',');
  const data=parseDMItem('Conceptual Fists | magic | hands | '+valid+' | Punch the impossible').data;
  assert.equal(Object.keys(data.bonuses).length,13);
  for(const type of DAMAGE_TYPES) assert.equal(data.bonuses['unarmed'+type],'2d6');
  const bad=parseDMItem('Bad | magic | hands | unarmedradiant:3,unarmedfire:0d6,unarmedcold:3d0,unarmedforce:2d6+4,unarmedvoid:2d6,unarmedattack:2 | Invalid dice').data;
  assert.deepEqual(bad.bonuses,{unarmedattack:2});
});
test('typed unarmed dice stack across equipped items and double on crit without replacing base die',()=>{
  const char=c('Pugilist',10,'Tabaxi');
  char.items.Fists=parseDMItem('Fists | magic | hands | unarmedattack:5,unarmeddamage:5,unarmedradiant:3d8,unarmedforce:2d6 | Conceptual').data;
  char.items.Ring=parseDMItem('Ring | magic | ring1 | unarmedradiant:3d8,unarmedfire:1d6 | Light').data;
  char.items.Sword={type:'weapon',damage:'1d8',bonus:0};
  char.slots.hands='Fists';char.slots.ring1='Ring';char.slots.mainhand='Sword';
  const w=unarmed(char);
  assert.equal(w.damage,'1d12');
  assert.equal(w.damageBonus,5);
  assert.deepEqual(Object.fromEntries(w.extras.map(e=>[e.type,e.dice])),{radiant:'6d8',force:'2d6',fire:'1d6'});
  const normal=fixed(()=>performAttack(w,char.stats,char.level),.5);
  assert.equal(normal.baseDmg,14);assert.equal(normal.totalDmg,56);
  const crit=fixed(()=>performAttack(w,char.stats,char.level),.999);
  assert.equal(crit.baseDmg,31);assert.equal(crit.totalDmg,163);
  assert.match(describeAttackDamage(w),/6d8 radiant/);
  assert.equal(resolveAttackProfile(char,'mainhand').extras.length,0);
  assert.deepEqual(naturalAttackByName(char,'claws').extras,w.extras);
  const g=game(char);
  const request=fixed(()=>g.interceptRollRequest('[ROLL: unarmed attack difficulty 10]',char),.999);
  for(const fragment of ['31 bludgeoning','96 radiant','24 force','12 fire'])assert.ok(request.resultText.includes(fragment));
  assert.equal(request.rollResult.dmg,163);
  assert.match(fixed(()=>g.buildActionContext('I punch the goblin.'),.999).context,/96 radiant/);
  char.slots.hands=null;char.slots.ring1=null;assert.equal(unarmed(char).extras.length,0);
});
