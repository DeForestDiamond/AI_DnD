import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../src/constants/classes.js';
import { CLASS_TRAINING, SKILL_LIST } from '../src/constants/skillTraining.js';
import { skillTrainingPlan, checkProficiency, skillCheckProfile, reviewSkillTraining, skillTrainingReviewNeeded } from '../src/helpers/skillTraining.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { migrateCharacter } from '../src/hooks/character/migration.js';
import { performSkillCheck, useGame } from '../src/hooks/useGame.js';
import { profBonus } from '../src/hooks/character/stats.js';
const c=(cls='Rogue',level=3,mode='trained',picks={})=>({...structuredClone(EMPTY_CHAR),name:'Test',cls:{name:cls},race:{name:'Human'},level,classLevels:{[cls]:level},stats:{str:14,dex:18,con:14,int:12,wis:14,cha:12},abilities:{skillTraining:{mode,picks}}});
test('all 32 classes have valid skills and primary saving throws',()=>{
 assert.equal(Object.keys(CLASS_TRAINING).length,32);
 for(const {name} of CLASSES){const d=CLASS_TRAINING[name];assert.ok(d&&d.pool.length>=d.count,name);assert.equal(d.saves.length,2);assert.ok(d.pool.every(k=>SKILL_LIST.some(s=>s.key===k)));}
});
test('proficiency, expertise, untrained and Jack of All Trades respect class levels',()=>{
 const char=c('Rogue',3,'trained',{'class:Rogue':['stealth','acrobatics','perception','investigation'],race:['athletics'],rogueExpertise:['stealth','perception']});
 const pb=profBonus(char.level);
 assert.equal(checkProficiency(char,'stealth').bonus,pb*2);
 assert.equal(checkProficiency(char,'acrobatics').bonus,pb);
 assert.equal(checkProficiency(char,'medicine').bonus,0);
 assert.equal(checkProficiency(char,'dex',{save:true}).bonus,pb);
 assert.equal(checkProficiency(char,'wis',{save:true}).bonus,0);
 char.classLevels.Bard=1;assert.equal(checkProficiency(char,'medicine').bonus,Math.floor(pb/2));
 assert.equal(checkProficiency(char,'wis',{save:true}).bonus,0);
});
test('fixed grants, trained choices and multiclass selections do not duplicate proficiency',()=>{
 const char=c('Rogue',3,'trained',{'class:Rogue':['stealth','perception','athletics','acrobatics'],'class:Ranger':['survival'],rogueExpertise:['athletics','survival','medicine']});
 char.race={name:'Tabaxi'};char.classLevels.Ranger=1;
 const p=skillTrainingPlan(char);
 assert.ok(p.proficiency.includes('stealth')&&p.proficiency.includes('perception'));
 assert.deepEqual(p.picks['class:Rogue'],['athletics','acrobatics']);
 assert.ok(p.proficiency.includes('survival'));assert.ok(!p.expertise.includes('medicine'));
 assert.equal(checkProficiency(char,'wis',{save:true}).bonus,0);
});
test('subclass choices, gear aliases and feat proficiencies appear in checks',()=>{
 const char=c('Ranger',3,'trained',{'class:Ranger':['athletics','nature','survival']});
 char.subclasses={Ranger:'Fey Wanderer'};
 char.abilities.subclassOptions={Ranger:{feySkill:'Persuasion'}};
 char.feats=[{name:'Skilled',choices:'Sleight of Hand, Medicine, Smith tools'},{name:'Resilient',ability:'wis'}];
 char.slots.hands='Gloves';char.items.Gloves={type:'magic',slot:'hands',bonuses:{sleight:3,persuasion:2}};
 assert.equal(checkProficiency(char,'sleightofhand').bonus,profBonus(3));
 assert.equal(checkProficiency(char,'wis',{save:true}).bonus,profBonus(3));
 assert.equal(skillCheckProfile(char,'sleightofhand').gear,3);
 assert.equal(skillCheckProfile(char,'persuasion').feature,2);
 const profile=skillCheckProfile(char,'persuasion');
 const prev=Math.random;Math.random=()=>.5;
 try{const result=useGame({charRef:{current:char},apiKey:'test'}).interceptRollRequest('[ROLL: persuasion check difficulty 10]',char);assert.equal(result.rollResult.value,11+profile.total);assert.match(result.resultText,/class feature/);}
 finally{Math.random=prev;}
});
test('old saves preserve their old full proficiency bonus; explicit training round trips',()=>{
 const char=c('Wizard',5,'legacy');delete char.abilities.skillTraining;char._v=22;
 const old=migrateCharacter(char).char;assert.equal(checkProficiency(old,'athletics').bonus,profBonus(5));assert.equal(checkProficiency(old,'str',{save:true}).bonus,profBonus(5));
 const trained=c('Wizard',5,'trained',{'class:Wizard':['arcana','history'],race:['insight']});
 const migrated=migrateCharacter(trained).char;assert.deepEqual(migrated.abilities.skillTraining,reviewSkillTraining(trained,trained.abilities.skillTraining));assert.equal(checkProficiency(migrated,'athletics').bonus,0);
 assert.ok(skillTrainingReviewNeeded(c('Fighter',1,'pending')));
});


test('legacy ability roll bonuses are retained; trained rolls do not double-count ability score gear',()=>{
 const char=c('Fighter',1,'legacy');char.slots.hands='Gloves';char.items.Gloves={type:'magic',slot:'hands',bonuses:{str:2}};
 const old=skillCheckProfile(char,'str',{ability:'str',save:true});assert.equal(old.mod,3);assert.equal(old.gear,2);
 char.abilities.skillTraining.mode='trained';const trained=skillCheckProfile(char,'str',{ability:'str',save:true});assert.equal(trained.mod,3);assert.equal(trained.gear,0);
});
