import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBCLASSES, SUBCLASS_PICK_LEVEL, subclassFeaturesAtLevel } from '../src/constants/subclasses.js';
import { ADDITIONAL_SUBCLASSES, ADDITIONAL_BONUS_SPELLS, ADDITIONAL_EXPANDED_SPELLS } from '../src/constants/additionalSubclasses.js';
import { SUBCLASS_BONUS_SPELLS, SUBCLASS_EXPANDED_SPELLS } from '../src/constants/subclassAbilities.js';
import { SPELL_INFO } from '../src/constants/spellInfo.js';
test('61 additional 2014-era subclasses have stable names and class-level gates',()=>{
  assert.equal(Object.values(ADDITIONAL_SUBCLASSES).reduce((n,x)=>n+Object.keys(x).length,0),61);
  for(const [cls,paths] of Object.entries(ADDITIONAL_SUBCLASSES)) for(const [name,data] of Object.entries(paths)){
    assert.equal(SUBCLASSES[cls][name],data);
    assert.ok(data.features.length);
    assert.deepEqual(subclassFeaturesAtLevel(cls,name,SUBCLASS_PICK_LEVEL[cls]-1),[]);
    assert.ok(subclassFeaturesAtLevel(cls,name,SUBCLASS_PICK_LEVEL[cls]).length);
    assert.equal(subclassFeaturesAtLevel(cls,name,10).length,data.features.length);
  }
});


test('new subclass spell references resolve to ability information',()=>{
  for(const table of [ADDITIONAL_BONUS_SPELLS,ADDITIONAL_EXPANDED_SPELLS]){
    for(const paths of Object.values(table)) for(const tiers of Object.values(paths)) for(const spells of Object.values(tiers)) for(const spell of spells){
      assert.ok(SPELL_INFO[spell],spell);
    }
  }
});
