import test from 'node:test';
import assert from 'node:assert/strict';
import { EXPANSION_CLASSES, expansionClassContext } from '../src/constants/expansionClasses.js';
import { CLASSES, RACES, STARTING_GEAR } from '../src/constants/classes.js';
import { HP_BASE, HP_PER_LEVEL } from '../src/constants/progression.js';
import { CLASS_ABILITIES, getAbilityCounts, getAvailableAbilities } from '../src/constants/abilities.js';
import { SUBCLASSES, SUBCLASS_PICK_LEVEL, owedSubclasses, subclassFeaturesAtLevel } from '../src/constants/subclasses.js';
import { MULTICLASS_OPTIONS, getClassFeatures } from '../src/constants/multiclass.js';
import { SPELL_INFO } from '../src/constants/spellInfo.js';
import { buildCharacterRevision } from '../src/helpers/characterTools.js';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { migrateCharacter } from '../src/hooks/character/migration.js';

test('all 14 expansion classes integrate with creation, level-up, abilities and subclasses',()=>{
  assert.equal(Object.keys(EXPANSION_CLASSES).length,14);
  assert.equal(new Set(CLASSES.map(c=>c.name)).size,CLASSES.length);
  for(const [name,d] of Object.entries(EXPANSION_CLASSES)){
    const cls=CLASSES.find(c=>c.name===name);
    assert.ok(cls && STARTING_GEAR[name] && CLASS_ABILITIES[name] && MULTICLASS_OPTIONS[name]);
    assert.ok(HP_BASE[name]>0 && HP_PER_LEVEL[name]>0);
    assert.equal(SUBCLASS_PICK_LEVEL[name],3);
    assert.equal(Object.keys(SUBCLASSES[name]).length,3);
    assert.equal(d.core.at(-1).level,10);
    assert.ok(d.core.every(f=>SPELL_INFO[f.name]));
    for(const spell of [...d.cantrips,...Object.values(d.spells).flat()]) assert.ok(SPELL_INFO[spell],name+': '+spell);
    for(let level=1;level<=10;level++){
      const a=getAvailableAbilities(name,level);
      assert.equal(getAbilityCounts(name,level).martial,a.martial.length,name+' '+level);
      assert.ok(getAbilityCounts(name,level).cantrips<=a.cantrips.length);
      assert.ok(getAbilityCounts(name,level).spells<=a.spells.length);
      for(const feature of d.core) assert.equal(a.martial.includes(feature.name),feature.level<=level);
      assert.ok(getClassFeatures(name,level).length);
    }
    for(const [sub,data] of Object.entries(SUBCLASSES[name])){
      assert.deepEqual(subclassFeaturesAtLevel(name,sub,2),[]);
      assert.equal(subclassFeaturesAtLevel(name,sub,10).length,data.features.length);
    }
    const source=structuredClone(EMPTY_CHAR);
    const created=buildCharacterRevision(source,{mode:'fresh',name:'Expansion test',race:RACES[0],cls,deity:null,startingGear:true});
    assert.deepEqual(created.classLevels,{[name]:1});
    const migrated=migrateCharacter(created).char;
    assert.equal(migrated.cls.name,name);
    assert.deepEqual(migrated.classLevels,created.classLevels);
    assert.deepEqual(owedSubclasses({...migrated,classLevels:{[name]:3}}),[name]);
  }
});
test('expansion class rules include multiclass and respect actual class levels',()=>{
  const text=expansionClassContext({cls:{name:'Fighter'},level:20,classLevels:{Fighter:16,Psion:1,Binder:3}});
  assert.match(text,/Psi points/);
  assert.match(text,/Binding Circle/);
  assert.doesNotMatch(text,/Mind Beyond Matter|Master Binder/);
  assert.match(SUBCLASSES.Binder['Monster Binder'].features[2].desc,/tarrasque/);
});
