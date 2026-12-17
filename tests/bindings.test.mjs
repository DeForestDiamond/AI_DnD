import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { migrateCharacter } from '../src/hooks/character/migration.js';
import { bindingStatus, bindingDC, editBinding, applyBindingTags, bindingAttackProfile, consumeBindingAttack, bindingContext, bindingRules, armedBinding } from '../src/helpers/bindings.js';
import { useGame, buildSystemPrompt, buildSystemPromptSol, buildSystemPromptTerra, buildSystemPromptSonnet, buildSystemPromptGrok43, buildSystemPromptGrok46 } from '../src/hooks/useGame.js';
const c=(level=9)=>({...structuredClone(EMPTY_CHAR),name:'Aukan',cls:{name:'Binder'},classLevels:{Binder:level,Pugilist:10},subclasses:{Binder:'Monster Binder'},level:level+10,stats:{str:20,dex:14,con:18,int:10,wis:10,cha:18},race:{name:'Goliath'}});
const add='[BIND: Ember Drake | monster | Ruby Seal | slots:1 | type:fire | legendary:no | Contained drake]\n[BIND GIFT: Ember Drake | Flame Fist | uses:3 | recharge:long | attack:2 | damage:2d6 fire | scope:unarmed | Fire on hit]';
const arm=char=>editBinding(char,{type:'arm',entity:'Ember Drake',gift:'Flame Fist',mode:'gift'}).char;
const game=char=>useGame({charRef:{current:char},apiKey:'test'});
function fixed(fn,value=.999){const old=Math.random;Math.random=()=>value;try{return fn();}finally{Math.random=old;}}
test('Binder capacity is class level based; only eligible legendary bindings and earned extra slots work',()=>{
 for(const [level,slots] of [[1,1],[3,1],[4,2],[7,3],[10,4]])assert.equal(bindingStatus(c(level)).capacity,slots);
 const low=c(3);
 assert.equal(editBinding(low,{type:'capacity',extra:5}).char,low);
 assert.equal(bindingStatus(applyBindingTags('[BIND: Tarrasque | monster | Gem | slots:2 | type:force | legendary:yes | Contained]',low)).used,0);
 let char=applyBindingTags('[BIND CAPACITY: 3]\n[BIND: Tarrasque | monster | Gem | slots:5 | type:force | legendary:yes | Contained]',c(9));
 assert.equal(bindingStatus(char).used,5);assert.equal(bindingStatus(char).capacity,6);
 assert.equal(bindingDC(char),8+1+Math.ceil(char.level/4)+4);
 assert.deepEqual(bindingStatus(applyBindingTags('[BIND: Extra | monster | Jar | slots:2 | type:force | legendary:no | Pact]',char)).entries,bindingStatus(char).entries);
});
test('recording is idempotent, gift charges persist, and only qualifying rests restore uses',()=>{
 let char=applyBindingTags(add,c());
 char=arm(char);
 const use=bindingAttackProfile(char,{unarmed:true});
 char=consumeBindingAttack(char,use);
 assert.equal(bindingStatus(char).entries[0].gifts[0].remaining,2);
 assert.equal(armedBinding(char),null);
 char=applyBindingTags(add,char);
 assert.equal(bindingStatus(char).entries[0].gifts[0].remaining,2);
 char=applyBindingTags('[BIND REST: short]',char);
 assert.equal(bindingStatus(char).entries[0].gifts[0].remaining,2);
 char=applyBindingTags('[BIND REST: long]',char);
 assert.equal(bindingStatus(char).entries[0].gifts[0].remaining,3);
 char=applyBindingTags('[BIND RELEASE: Ember Drake]',char);
 assert.equal(bindingStatus(char).used,0);
});
test('armed attack bonuses and both damage dice roll, double on crit, and consume exactly once on hit',()=>{
 let char=arm(applyBindingTags(add,c()));
 const g=game(char);
 assert.match(g.buildActionContext('I punch the enemy.').context,/BINDING: An established gift is armed/);
 assert.equal(g.buildActionContext('I punch the enemy.').rollResult,null);
 const miss=fixed(()=>g.interceptRollRequest('[ROLL: unarmed attack difficulty 50]',char),0);
 assert.equal(miss.rollResult.bindingUse,undefined);
 const hit=fixed(()=>g.interceptRollRequest('[ROLL: unarmed attack difficulty 10]',char));
 assert.equal(hit.rollResult.value,20+5+1+Math.ceil(char.level/4)+2);
 // 2d12 base critical + 5 STR; 4d6 gift and 2d6 manifested.
 assert.equal(hit.rollResult.dmg,24+5+24+12);
 assert.match(hit.resultText,/24 fire binding/);assert.match(hit.resultText,/12 fire binding/);
 assert.equal(bindingAttackProfile(char,{unarmed:false}),null);
 const consumed=consumeBindingAttack(char,hit.rollResult.bindingUse);
 assert.equal(bindingStatus(consumed).entries[0].gifts[0].remaining,2);
 assert.equal(consumeBindingAttack(consumed,hit.rollResult.bindingUse),consumed);
 assert.equal(applyBindingTags('[BIND USE: Ember Drake | Flame Fist]',consumed),consumed);
});
test('narrative gift use, scope and save migration are separate from attack automation',()=>{
 let char=applyBindingTags('[BIND: Spirit | vestige | Ring | slots:1 | type:psychic | legendary:no | Pact]\n[BIND GIFT: Spirit | Sight | uses:1 | recharge:short | attack:0 | damage:none | scope:attack | See spirits]',c());
 char=applyBindingTags('[BIND USE: Spirit | Sight]',char);
 assert.equal(bindingStatus(char).entries[0].gifts[0].remaining,0);
 assert.equal(editBinding(char,{type:'arm',entity:'Spirit',gift:'Sight',mode:'manifested'}).char,char);
 char=applyBindingTags('[BIND REST: long]',char);
 char=editBinding(char,{type:'arm',entity:'Spirit',gift:'Sight',mode:'manifested'}).char;
 const saved=migrateCharacter(char).char;
 assert.deepEqual(saved.bindings,char.bindings);
 const use=bindingAttackProfile(saved,{unarmed:true});
 assert.deepEqual(use.extras,[{dice:'1d6',type:'psychic'}]);
 assert.equal(bindingStatus(consumeBindingAttack(saved,use)).entries[0].gifts[0].remaining,1);
 for(const build of [buildSystemPrompt,buildSystemPromptSol,buildSystemPromptTerra,buildSystemPromptSonnet,buildSystemPromptGrok43,buildSystemPromptGrok46]){
   const p=build(saved);
   assert.match(JSON.stringify(p),/ARMED NEXT HIT/);
   assert.match(JSON.stringify(p),/BIND GIFT/);
 }
});

test('abbreviated dragon tags are rejected visibly and corrected without repeating a ritual',()=>{
 let char=applyBindingTags('[BIND: Adult White Dragon]\n[BIND GIFT: Adult White Dragon | Cold Breath]\n[BIND GIFT: Adult White Dragon | Ice Walk]',c());
 assert.equal(bindingStatus(char).used,0);
 assert.equal(char.bindingTagErrors.length,3);
 assert.match(bindingContext(char),/BINDING REGISTRATION ERRORS/);
 assert.match(bindingRules(char),/MANDATORY STATE UPDATES/);
 assert.match(bindingRules(char),/There is no narrative scope/);
 char=applyBindingTags('[BIND: Adult White Dragon | monster | Absolute Seal Casket | slots:2 | type:cold | legendary:yes | Contained]\n[BIND GIFT: Adult White Dragon | Cold Breath | uses:3 | recharge:long | attack:0 | damage:none | scope:attack | Exhale freezing breath]\n[BIND GIFT: Adult White Dragon | Ice Walk | uses:0 | recharge:none | attack:0 | damage:none | scope:attack | Walk on ice]',char);
 assert.equal(bindingStatus(char).used,2);
 assert.equal(bindingStatus(char).entries[0].gifts.length,2);
 assert.deepEqual(char.bindingTagErrors,[]);
 assert.doesNotMatch(bindingContext(char),/BINDING REGISTRATION ERRORS/);
 for(const build of [buildSystemPrompt,buildSystemPromptSol,buildSystemPromptTerra,buildSystemPromptSonnet,buildSystemPromptGrok43,buildSystemPromptGrok46])assert.match(JSON.stringify(build(char)),/MANDATORY STATE UPDATES/);
});

// Exercise the actual outgoing request, not only the prompt builder. The
// compact OpenAI/xAI transport strips the old arc suffix and appends its own.
test('Sol and both Grok profiles send binding rules and live pact state with an active arc',async()=>{
 const char=arm(applyBindingTags(add,{...c(),arc:{antagonist:'Ghouls',status:'active'}}));
 const original=globalThis.fetch;
 try{
  for(const [build,provider] of [[buildSystemPromptSol,'openai'],[buildSystemPromptGrok43,'xai'],[buildSystemPromptGrok46,'xai']]){
   const prompt=build(char);
   assert.match(prompt.static,/MANDATORY STATE UPDATES/);
   assert.doesNotMatch(prompt.dynamic,/MANDATORY STATE UPDATES/);
   assert.ok(prompt.dynamic.indexOf('ACTIVE ARC ANTAGONIST')>prompt.dynamic.indexOf('ARMED NEXT HIT'));
   let request;
   globalThis.fetch=async (url,init)=>{request=JSON.parse(init.body);return {ok:true,json:async()=>({output:[],usage:{}})};};
   const g=useGame({charRef:{current:char},apiKey:'test',openAiApiKey:'test',xAiApiKey:'test'});
   await g.callDM([{role:'user',content:'I punch.'}],prompt,{provider,model:'test',max_tokens:100});
   const rules=request.input[0].content.map(x=>x.text).join('\\n');
   const state=request.input.at(-1).content.map(x=>x.text).join('\\n');
   assert.match(rules,/MANDATORY STATE UPDATES/);
   assert.match(state,/ARMED NEXT HIT: Ember Drake/);
   assert.match(state,/Movement:/);
   assert.match(state,/ACTIVE ARC ANTAGONIST/);
   assert.equal(state.split('ACTIVE ARC ANTAGONIST').length-1,1);
  }
 }finally{globalThis.fetch=original;}
});
