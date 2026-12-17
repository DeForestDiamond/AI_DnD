import test from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { movementProfile,monkMovement } from '../src/helpers/movement.js';
import { parseDMItem } from '../src/constants/items.js';
import { skillBonuses } from '../src/hooks/character/items.js';
import { getNaturalAttacks } from '../src/helpers/naturalAttacks.js';
const c=(name='Storm Goliath',classes={Barbarian:3})=>({...structuredClone(EMPTY_CHAR),race:{name},cls:{name:Object.keys(classes)[0]},classLevels:classes,level:10,stats:{str:12,dex:20,con:16,wis:14,int:10,cha:10}});
test('permanent movement stacks class levels, Mobile and clothing bonuses',()=>{
 const char=c('Storm Goliath',{Barbarian:3,Monk:10});
 char.feats=['Mobile'];
 const {name,data}=parseDMItem('Kilt | clothing | armor | speed:10,flyspeed:60 | Fine cloth');
 char.items[name]=data;char.slots.armor=name;
 assert.equal(movementProfile(char).walk,95);
 assert.equal(movementProfile(char).modes.fly,60);
 assert.equal(skillBonuses(char.slots,char.items).speed,undefined);
 assert.equal(getNaturalAttacks(char)[0].attackAbility,'dex');
 char.items[name]={type:'armor',dexBonus:false,ac:18};
 assert.equal(movementProfile(char).walk,45);
});
test('racial and subclass movement respects armor and permanent modes',()=>{
 const char=c('Aarakocra',{Fighter:1});
 assert.equal(movementProfile(char).modes.fly,30);
 char.slots.armor='Mail';char.items.Mail={type:'armor',dexBonus:true,maxDex:2};
 assert.equal(movementProfile(char).modes.fly,undefined);
 assert.equal(movementProfile(c('Centaur',{Fighter:1})).walk,40);
 assert.equal(movementProfile(c('Forest Gnome',{Fighter:1})).walk,25);
 const sea=c('Sea Elf',{Rogue:5});sea.subclasses={Rogue:'Scout'};
 assert.deepEqual(movementProfile(sea).modes,{walk:40,swim:40});
 const warlock=c('Human',{Warlock:1});warlock.subclasses={Warlock:'The Fathomless'};
 assert.equal(movementProfile(warlock).modes.swim,40);
 assert.equal(monkMovement(10),30);
});
test('all item parsers retain speed bonuses',()=>{
 for(const raw of ['Boots | magic | feet | speed:10,swimspeed:20 | movement','Sword | weapon | 1d6 | | melee | | speed:10,swimspeed:20','Armor | armor | 13 | true | 2 | | speed:10,swimspeed:20']){
 const d=parseDMItem(raw).data;assert.equal(d.bonuses.speed,10);assert.equal(d.bonuses.swimspeed,20);
 }
});
