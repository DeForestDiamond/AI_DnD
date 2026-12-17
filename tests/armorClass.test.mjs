import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { armorClassProfile, calcAC } from '../src/hooks/character/items.js';
import { RACIAL_AC,RACE_TRAITS } from '../src/constants/raceTraits.js';
import { buildSystemPrompt, buildSystemPromptSol, buildSystemPromptTerra, buildSystemPromptSonnet, buildSystemPromptGrok43, buildSystemPromptGrok46 } from '../src/hooks/useGame.js';
const c=(race='Human',classes={Fighter:1})=>({...structuredClone(EMPTY_CHAR),name:'AC Test',race:{name:race},cls:{name:Object.keys(classes)[0]},classLevels:classes,level:Object.values(classes).reduce((s,n)=>s+n,0),stats:{str:20,dex:16,con:20,int:12,wis:18,cha:10},hp:20,maxHp:20});
const p=char=>armorClassProfile(char);
const shield=char=>{char.slots.offhand='Shield';char.items.Shield={type:'shield',ac:2};return char;};
const armor=(char,name='Plate')=>{char.slots.armor=name;char.items[name]={type:'armor',ac:18,dexBonus:false,maxDex:0};return char;};
test('all three unarmored classes use the correct ability scores and do not stack',()=>{
 assert.equal(p(c()).ac,13);
 for(const cls of ['Barbarian','Pugilist'])assert.equal(p(c('Human',{[cls]:1})).ac,18);
 assert.equal(p(c('Human',{Monk:1})).ac,17);
 const char=c('Human',{Barbarian:1,Pugilist:10,Monk:10});
 assert.equal(p(char).ac,18);
 char.stats.wis=24;assert.equal(p(char).ac,20);
 assert.equal(p(char).source,'Monk Unarmored Defense');
 assert.equal(p(shield(char)).ac,20);
 assert.equal(p(char).source,'Barbarian Unarmored Defense');
 assert.equal(p(shield(c('Human',{Monk:1}))).ac,15);
 assert.equal(p(shield(c('Human',{Pugilist:1}))).ac,15);
});
test('racial natural armor and integrated protection match the race catalogue',()=>{
 for(const name of Object.keys(RACIAL_AC))assert.ok(RACE_TRAITS[name],name);
 for(const name of ['Lizardfolk','Thri-kreen','Autognome'])assert.equal(p(c(name)).ac,16,name);
 assert.equal(p(c('Loxodon')).ac,17);
 const tortle=c('Tortle');tortle.stats.dex=30;assert.equal(p(tortle).ac,17);
 assert.equal(p(shield(tortle)).ac,19);
 assert.equal(p(armor(tortle)).ac,19);assert.ok(p(tortle).ignoredArmor);
 const warforged=shield(armor(c('Warforged')));
 assert.equal(p(warforged).ac,21);
 assert.equal(p(c('Warforged',{Barbarian:1})).ac,19);
 const lizard=c('Lizardfolk',{Barbarian:1});assert.equal(p(lizard).ac,18);
});
test('draconic resilience, armor, fighting styles and equipment bonuses resolve once',()=>{
 const sorc=c('Human',{Sorcerer:1});sorc.subclasses={Sorcerer:'Draconic Bloodline'};assert.equal(p(sorc).ac,16);
 const char=c('Warforged',{Barbarian:1,Fighter:1,Warden:3,Cleric:3});
 char.subclasses={Warden:'Stonewarden',Cleric:'Forge Domain'};
 char.abilities.martial=['Fighting Style - Defense'];
 char.slots.hands='Gauntlets';char.items.Gauntlets={type:'magic',bonuses:{dex:2,con:2,ac:3}};
 assert.equal(p(char).ac,24); // 10+4+6+1 racial+3 gear
 armor(shield(char));char.items.Plate.bonuses={ac:2};
 assert.equal(p(char).ac,29); // 18+2 shield+1 racial+3 gloves+2 armor+1 defense+1 Warden+1 Forge
 assert.equal(calcAC(char.slots,char.stats,char.items,char),29);
 assert.equal(calcAC(char.slots,char.stats,char.items),25);
 char.items.Plate.dexBonus=true;char.items.Plate.maxDex=2;char.items.Plate.ac=14;
 assert.equal(p(char).ac,26);
});
test('all gameplay prompts report the same permanent AC as the character sheet',()=>{
 const char=c('Warforged',{Pugilist:10,Barbarian:10,Druid:10});
 const ac=p(char).ac;
 for(const build of [buildSystemPrompt,buildSystemPromptSol,buildSystemPromptTerra,buildSystemPromptSonnet,buildSystemPromptGrok43,buildSystemPromptGrok46]){
   const s=JSON.stringify(build(char));
   assert.match(s,new RegExp('(?:AC:|Armor Class) '+ac+'\\b'));
   assert.match(s,/AC calculation:/);
   assert.match(s,/Do not stack alternative formulas/);
 }
});
