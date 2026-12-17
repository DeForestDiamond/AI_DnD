import { normalizeBardTechniques } from '../src/helpers/spellSelection.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../src/constants/classes.js';
import { EXPANSION_CLASSES, expansionCoreTechniques } from '../src/constants/expansionClasses.js';
import { CLASS_ABILITIES, getAvailableAbilities, getAbilityCounts, grantedSubclassMagic, characterSubclassChoiceFields, subclassChoicesContext, abilityReviewNeeded } from '../src/constants/abilities.js';
import { SUBCLASSES, SUBCLASS_PICK_LEVEL } from '../src/constants/subclasses.js';
import { SPELL_INFO } from '../src/constants/spellInfo.js';
const char=(cls,level,sub,options={})=>({cls:{name:cls},level,classLevels:{[cls]:level},subclasses:sub?{[cls]:sub}:{},abilities:{cantrips:[],spells:[],martial:[],infusions:[],subclassOptions:{[cls]:options}}});
test('audit all class and subclass ability tables for usable options and stable progression',()=>{
  assert.equal(CLASSES.length,32);
  for(const {name} of CLASSES){
    assert.ok(CLASS_ABILITIES[name],name);
    for(const sub of [null,...Object.keys(SUBCLASSES[name]||{})]){
      for(let lvl=1;lvl<=10;lvl++){
        const a=getAvailableAbilities(name,lvl,null,sub);
        const counts=getAbilityCounts(name,lvl,sub);
        for(const k of ['cantrips','spells','martial','infusions']){
          assert.ok(Array.isArray(a[k]));
          assert.ok(Number.isFinite(counts[k])&&counts[k]>=0);
          assert.equal(new Set(a[k]).size,a[k].length);
        }
      }
    }
  }
});
test('expanded spell lists retain previous spells and provide real choices at all tiers',()=>{
  for(const name of ['Apothecary','Witch','Necromancer','Magus','Martyr']){
    const d=EXPANSION_CLASSES[name];
    assert.ok(d.cantrips.length>=8,name);
    assert.ok(Object.values(d.spells).flat().length>=40,name);
    for(const spell of [...d.cantrips,...Object.values(d.spells).flat()])assert.ok(SPELL_INFO[spell],spell);
  }
  assert.ok(EXPANSION_CLASSES.Warmage.cantrips.length>=25);
  assert.equal(getAvailableAbilities('Warmage',10).spells.length,0);
  for(const cls of ['Psion','Talent','Binder'])assert.equal(getAvailableAbilities(cls,10).spells.length,0);
});
test('Genie elemental spells expand selectable list without granting every genie spell',()=>{
  const a=getAvailableAbilities('Warlock',2,null,'The Genie',{genie:'Dao'});
  assert.ok(a.spells.includes('Spike Growth'));assert.ok(!a.spells.includes('Control Water'));
  assert.ok(getAvailableAbilities('Warlock',9,null,'The Genie',{genie:'Dao'}).spells.includes('Wish'));
  assert.ok(!grantedSubclassMagic(char('Warlock',2,'The Genie',{genie:'Dao'})).some(x=>x.name==='Spike Growth'));
});
test('Arcana and Nature choices are separate, free and class-level gated',()=>{
  const arc=char('Cleric',1,'Arcana Domain',{arcanaCantrip1:'Fire Bolt',arcanaCantrip2:'Ray of Frost',arcaneMastery9:'Wish'});
  assert.ok(grantedSubclassMagic(arc).some(x=>x.name==='Fire Bolt'));
  assert.ok(!grantedSubclassMagic(arc).some(x=>x.name==='Wish'));
  arc.classLevels.Cleric=9;
  assert.ok(grantedSubclassMagic(arc).some(x=>x.name==='Wish'));
  assert.ok(characterSubclassChoiceFields(arc).some(x=>x.key==='arcaneMastery9'));
  const nature=char('Cleric',1,'Nature Domain',{natureCantrip:'Shillelagh',natureSkill:'Survival'});
  assert.ok(grantedSubclassMagic(nature).some(x=>x.name==='Shillelagh'));
  assert.match(subclassChoicesContext(nature),/Survival/);
  nature.abilities.subclassOptions.Cleric.natureCantrip='Wish';
  assert.ok(!grantedSubclassMagic(nature).some(x=>x.name==='Wish'));
});
test('missing subclass magic is surfaced at the right level',()=>{
  for(const [cls,sub,lvl,spell] of [['Ranger','Drakewarden',3,'Thaumaturgy'],['Ranger','Fey Wanderer',6,'Summon Fey'],['Wizard','School of Transmutation',5,'Polymorph'],['Fighter','Psi Warrior',9,'Telekinesis'],['Druid','Circle of Dreams',7,'Dream']]){
    assert.ok(grantedSubclassMagic(char(cls,lvl,sub)).some(x=>x.name===spell),spell);
    assert.ok(!grantedSubclassMagic(char(cls,lvl-1,sub)).some(x=>x.name===spell),spell);
    assert.ok(SPELL_INFO[spell],spell);
  }
});
test('expansion features remain automatic and review is offered at creation and class advancement',()=>{
  const p=char('Pugilist',4,'Bruiser');assert.ok(expansionCoreTechniques(p).includes('Street Fighting'));assert.ok(!expansionCoreTechniques(p).includes('Ring Legend'));
  assert.ok(abilityReviewNeeded(char('Witch',1)));
  assert.ok(abilityReviewNeeded(char('Pugilist',4),char('Pugilist',3)));
  assert.ok(abilityReviewNeeded(char('Warlock',1,'The Genie')));
  const saved=char('Witch',1);saved.abilities.reviewedLevels={Witch:1};
  assert.equal(abilityReviewNeeded(saved),false);
});


test('every Bard spell, cantrip and technique has a valid role and description',()=>{
 const bard=CLASS_ABILITIES.Bard;
 const names=[...new Set([...bard.cantrips,...Object.values(bard.spells).flat(),...Object.values(bard.martial).flat()])];
 for(const name of names){assert.ok(SPELL_INFO[name]?.desc?.trim(),name+' missing info');assert.ok(['damage','control','defense','healing','utility'].includes(SPELL_INFO[name].role),name+' invalid category');}
 for(const name of ['Magical Secrets - all tiers','Superior Inspiration','Peerless Bard'])assert.ok(!getAvailableAbilities('Bard',10).spells.includes(name));
});

test('old Bard capstone spell selections move to techniques without dropping real spells',()=>{
 const a={spells:['Power Word Heal','Magical Secrets - all tiers','Superior Inspiration','Peerless Bard'],martial:['Bardic Inspiration (d12)','Superior Inspiration']};
 const next=normalizeBardTechniques(a,{Bard:10});assert.deepEqual(next.spells,['Power Word Heal']);assert.deepEqual(next.martial,['Bardic Inspiration (d12)','Superior Inspiration','Magical Secrets Mastery','Peerless Bard']);assert.deepEqual(normalizeBardTechniques(next,{Bard:10}),next);
});
