import test from 'node:test';
import assert from 'node:assert/strict';
import { RACES, RACE_TRAITS, RACE_TRAIT_STRINGS, raceGroups, migrateRace } from '../src/constants/raceTraits.js';
import { RACES as compatibility } from '../src/constants/classes.js';
import { migrateCharacter } from '../src/hooks/character/migration.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { SAVE_VERSION } from '../src/constants/progression.js';

test('race catalogue has unique complete entries and derived compatibility views',()=>{
  assert.equal(RACES,compatibility);
  assert.equal(new Set(RACES.map(r=>r.name)).size,RACES.length);
  for(const r of RACES){
    assert.ok(r.family && r.desc && r.bonus);
    assert.ok(RACE_TRAITS[r.name].traits.length);
    assert.ok(RACE_TRAIT_STRINGS[r.name]);
  }
  assert.equal(raceGroups().flatMap(g=>g.variants).length,RACES.length);
});
test('giant, elemental and draconic ancestry groups are complete',()=>{
  const groups=raceGroups();
  assert.equal(groups.find(g=>g.name==='Goliath').variants.length,6);
  assert.equal(groups.find(g=>g.name==='Genasi').variants.length,4);
  assert.equal(groups.find(g=>g.name==='Dragonborn').variants.length,16);
  assert.match(RACE_TRAIT_STRINGS['Storm Goliath'],/1d8 thunder/);
});
test('legacy and custom races preserve their names, bonuses and scores through migration',()=>{
  for(const name of ['Sun Elf','Dwarf','Human','Archfey']){
    const bonus={str:8,dex:2,con:0,int:0,wis:0,cha:0};
    const old={...structuredClone(EMPTY_CHAR),_v:21,race:{name,bonus},stats:{str:29,dex:18,con:20,int:15,wis:16,cha:14}};
    const {char}=migrateCharacter(old);
    assert.equal(char._v,SAVE_VERSION);
    assert.equal(char.race.name,name);
    assert.deepEqual(char.race.bonus,bonus);
    assert.deepEqual(char.stats,old.stats);
    assert.equal(char.race.family,name==='Sun Elf'?'Elf':name);
    assert.deepEqual(migrateRace(char.race),char.race);
    assert.ok(raceGroups(char.race).some(g=>g.variants.some(r=>r.name===name)));
  }
});


test('human DM context stays compact while retaining every racial mechanic',()=>{
  const text=RACE_TRAIT_STRINGS.Human;
  assert.ok(text.length<=103);
  assert.match(text,/extra skill/i);
  assert.match(text,/extra feat at level 1/i);
  assert.match(text,/no darkvision/i);
  assert.match(RACE_TRAITS.Human.traits.find(t=>t.name==='No Darkvision').desc,/light sources/);
});
