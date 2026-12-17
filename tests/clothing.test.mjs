import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDMItem,slotFromItemName,EMPTY_SLOTS } from '../src/constants/items.js';
import { armorClassProfile,equippableInSlot,effectiveStats } from '../src/hooks/character/items.js';
import { getNaturalAttacks } from '../src/helpers/naturalAttacks.js';
import { migrateCharacter } from '../src/hooks/character/migration.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { singleItemSchema,setSchema,buildGptCraftingPrompt } from '../src/helpers/openai/crafting.js';
const make=(name='Great Kilt')=>parseDMItem(name+' | clothing | armor | ac:2,con:2,unarmeddamage:3,unarmedfire:2d6 | Unarmored garment');
const fixture=()=>({...structuredClone(EMPTY_CHAR),name:'Aukan',race:{name:'Goliath'},cls:{name:'Pugilist'},classLevels:{Pugilist:10,Barbarian:10},level:20,stats:{str:20,dex:16,con:20,int:10,wis:10,cha:10},hp:100,maxHp:100});
test('clothing parses as wearable body gear with existing bonus syntax',()=>{
 const {name,data}=make();
 assert.equal(name,'Great Kilt');
 assert.equal(data.type,'clothing');assert.equal(data.slot,'armor');assert.equal(data.ac,undefined);
 assert.deepEqual(data.bonuses,{ac:2,con:2,unarmeddamage:3,unarmedfire:'2d6'});
 assert.equal(slotFromItemName(name),'armor');
 const char=fixture();char.items[name]=data;char.inventory=[{name,qty:1}];
 assert.deepEqual(equippableInSlot(char,'armor'),[name]);assert.deepEqual(equippableInSlot(char,'torso'),[]);
 char.slots.armor=name;
 assert.equal(armorClassProfile(char).ac,21); // 10 +3 DEX +6 CON +2 clothing
 assert.equal(effectiveStats(char.stats,char.slots,char.items).con,22);
 const attack=getNaturalAttacks(char)[0];
 assert.equal(attack.damageBonus,3);assert.ok(attack.extras.some(x=>x.dice==='2d6'&&x.type==='fire'));
 const loaded=migrateCharacter(char).char;
 assert.equal(loaded.items[name].type,'clothing');assert.equal(armorClassProfile(loaded).ac,21);
});
test('ordinary armor still replaces unarmored defense, and slot cannot be misassigned',()=>{
 const char=fixture(),{name,data}=parseDMItem('Padded Armor | armor | 11 | true | null | Actual light armor');
 char.items[name]=data;char.slots.armor=name;
 assert.equal(armorClassProfile(char).ac,14);
 assert.equal(parseDMItem('Robe | clothing | neck | ac:1 | Clothing').data.slot,'armor');
});
test('GPT crafting schemas allow clothing in individual items and sets',()=>{
 assert.ok(singleItemSchema.properties.options.items.properties.type.enum.includes('clothing'));
 assert.ok(setSchema.properties.options.items.properties.pieces.items.properties.type.enum.includes('clothing'));
 const prompt=buildGptCraftingPrompt({materialsText:'Silk',characterLevel:10,intent:'great kilt',quantity:1});
 assert.match(prompt,/clothing\/armor/);assert.match(prompt,/never counts as armor/);
});
