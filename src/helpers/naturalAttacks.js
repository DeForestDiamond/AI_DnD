import { unarmedGearExtras } from '../utils/unarmedDamage.js';
import { effectiveStats, getWeaponInSlot } from '../hooks/character/items.js';
import { statMod, profBonus } from '../hooks/character/stats.js';
import { hasFeat } from '../constants/feats.js';

// These are alternatives to equipped weapons, never synthetic inventory items.
// Keep the 2014-style monk progression compressed into the game's ten class levels.
const RACIAL_ATTACKS = {
  Aarakocra: ['Talons',6,'slashing','str'],
  Centaur: ['Hooves',6,'bludgeoning','str'],
  Dhampir: ['Vampiric Bite',4,'piercing','con'],
  Leonin: ['Claws',4,'slashing','str'],
  Lizardfolk: ['Bite',6,'piercing','str'],
  Minotaur: ['Horns',6,'piercing','str'],
  Satyr: ['Ram',6,'bludgeoning','str'],
  Tabaxi: ['Claws',6,'slashing','str'],
  Tortle: ['Claws',6,'slashing','str'],
};
const levelsFor = char => Object.keys(char.classLevels || {}).length ? char.classLevels : (char.cls?.name ? {[char.cls.name]:char.level || 1} : {});
export const monkDie = level => level>=9?10:level>=6?8:level>=3?6:4;
export const pugilistDie = level => level>=10?12:level>=7?10:level>=4?8:6;
const hasUnarmedStyle = char => (levelsFor(char).Fighter || 0)>0 && (char.abilities?.martial || []).some(s=>/^(?:fighting style\s*-\s*)?unarmed fighting$/i.test(s));
const gearBonuses = char => {
  let attack=0,damage=0;
  for(const name of Object.values(char.slots || {})){
    for(const [k,v] of Object.entries(char.items?.[name]?.bonuses || {})){
      if(typeof v!=='number'||!Number.isFinite(v))continue;
      if(k.toLowerCase()==='unarmedattack')attack+=v;
      if(k.toLowerCase()==='unarmeddamage')damage+=v;
    }
  }
  const extras=unarmedGearExtras(Object.values(char.slots||{}).filter(Boolean).map(name=>char.items?.[name]));
  return {attack,damage,extras};
};

export function getNaturalAttacks(char) {
  if(!char?.stats || !Object.keys(char.stats).length)return [];
  const slots=char.slots || {}, items=char.items || {};
  const stats=effectiveStats(char.stats,slots,items), levels=levelsFor(char);
  const monk=levels.Monk || 0, pugilist=levels.Pugilist || 0;
  const armored=!!slots.armor && (!items[slots.armor] || items[slots.armor].type==='armor');
  const shield=items[slots.offhand]?.type==='shield';
  // Martial Arts also requires no shield and only monk-compatible weapons.
  // Simple melee weapons without heavy/two-handed properties, plus shortswords.
  // Unknown or custom weapons must explicitly declare monkWeapon eligibility.
  const simpleMonkWeapons=new Set(['Club','Dagger','Greatclub','Handaxe','Javelin','Light Hammer','Mace','Quarterstaff','Sickle','Spear','Shortsword','Hunting Knife']);
  simpleMonkWeapons.delete('Greatclub');
  const monkHands=['mainhand','offhand'].every(hand=>{
    const name=slots[hand];
    if(!name)return true;
    const w=items[name];
    return w?.type!=='weapon' ? !!w && w.type!=='shield' : w.monkWeapon===true || (simpleMonkWeapons.has(name) && !w.heavy && !w.twoHanded);
  });
  const monkActive=monk>0 && !armored && !shield && monkHands;
  const dexBetter=statMod(stats.dex)>statMod(stats.str);
  const gear=gearBonuses(char);
  const make=(name,id,sides,ability,type,source,unarmed=true,magical=false)=>({
    name,id,source,damage:sides>0?'1d'+sides:'0d1',
    damageBonus:(sides>0?0:1)+(unarmed?gear.damage:0),
    statBonus:statMod(stats[ability]),attackAbility:ability,
    bonus:0,attackOnlyBonus:unarmed?gear.attack:0,
    damageType:type,natural:true,unarmed,magical,extras:unarmed?gear.extras:[],range:'melee'
  });
  const score=w=>(w.damage==='0d1'?0:(Number(w.damage.split('d')[1])+1)/2)+w.statBonus+w.damageBonus;
  const best=options=>options.reduce((a,b)=>score(b)>score(a)||(score(b)===score(a)&&b.statBonus+b.attackOnlyBonus>a.statBonus+a.attackOnlyBonus)?b:a);
  const unarmedChoices=(name,id,baseSides,type,source)=>{
    const options=[make(name,id,baseSides,'str',type,source,true,monk>=3||pugilist>=7)];
    if(hasFeat(char,'Tavern Brawler'))options.push(make(name,id,Math.max(4,baseSides),'str',type,'Tavern Brawler',true,monk>=3||pugilist>=7));
    if(hasUnarmedStyle(char)){
      const handsFree=!['mainhand','offhand'].some(hand=>slots[hand]&&(!items[slots[hand]]||['weapon','shield'].includes(items[slots[hand]].type)));
      options.push(make(name,id,Math.max(handsFree?8:6,baseSides),'str',type,'Unarmed Fighting',true,monk>=3||pugilist>=7));
    }
    if(pugilist)options.push(make(name,id,Math.max(baseSides,pugilistDie(pugilist)),'str',type,'Pugilist',true,monk>=3||pugilist>=7));
    if(monkActive)options.push(make(name,id,Math.max(baseSides,monkDie(monk)),dexBetter?'dex':'str',type,'Martial Arts',true,monk>=3||pugilist>=7));
    return best(options);
  };
  const result=[unarmedChoices('Unarmed Strike','unarmed',0,'bludgeoning','Unarmed')];
  const race=RACIAL_ATTACKS[char.race?.name];
  if(race){
    const [name,sides,type,ability]=race;
    const id=name.toLowerCase().replace(/\s+/g,'-');
    // Dhampir bite is a Constitution-based natural weapon, not an unarmed strike.
    result.push(ability==='con'?make(name,id,sides,ability,type,'Dhampir',false,false):unarmedChoices(name,id,sides,type,char.race.name));
  }
  return result;
}

export function naturalAttackByName(char,name='unarmed') {
  const key=String(name).toLowerCase().replace(/[^a-z]/g,'').replace(/attack(?:roll)?$/,'');
  const attacks=getNaturalAttacks(char);
  const alias={punch:'unarmed',fist:'unarmed',fists:'unarmed',kick:'unarmed',headbutt:'unarmed',unarmedstrike:'unarmed',claw:'claws',talon:'talons',hoof:'hooves',horn:'horns',gore:'horns',bite:'bite',vampiricbite:'bite'};
  const wanted=alias[key]||key;
  return attacks.find(a=>(alias[a.id.replace(/[^a-z]/g,'')]||a.id.replace(/[^a-z]/g,''))===wanted) || null;
}

// Intent only. A natural attack never means "the weapon in the mainhand."
// Ambiguous transforms are deliberately sent to the DM instead of guessing a form.
export function declaredNaturalAttack(text) {
  const s=String(text||'').toLowerCase();
  // Explicit anatomical attacks are distinct from a weapon attack. Bare
  // "I bite" / "I claw" also identify the attack, not a held sword.
  if(/\b(?:with (?:my |the )?claws?|claw(?:s|ed|ing)?(?:\s|[.!?]|$))/.test(s))return 'claws';
  if(/\b(?:with (?:my |the )?talons?|talon attack)\b/.test(s))return 'talons';
  if(/\b(?:with (?:my |the )?(?:hooves|hoof)|hoof attack)\b/.test(s))return 'hooves';
  if(/\b(?:with (?:my |the )?horns?|gore(?:s|d|ing)?(?:\s|[.!?]|$))/.test(s))return 'horns';
  if(/\b(?:ram(?:s|med|ming)?(?:\s|[.!?]|$))/.test(s))return 'ram';
  if(/\b(?:with (?:my |the )?tail|tail (?:whip|strike|attack))\b/.test(s))return 'tail';
  if(/\b(?:with (?:my |the )?(?:fangs?|bite)|bite(?:s|ing)?(?:\s|[.!?]|$)|biting\b)/.test(s))return 'bite';
  if(/\b(?:unarmed|bare[- ]handed|bare fists?|(?:with|using) (?:my |the )?fists?|punch(?:es|ing|ed)?|kick(?:s|ing|ed)?|headbutt(?:s|ing|ed)?)\b/.test(s))return 'unarmed';
  return null;
}

export function needsFormAdjudication(char) {
  const l=levelsFor(char);
  // No active-form state exists yet. Don't silently use humanoid damage for a
  // character who may have transformed; let the DM identify the current form.
  return (l.Druid || 0)>=2 || ((l.Barbarian || 0)>=3 && char.subclasses?.Barbarian==='Path of the Beast') || ((l.Apothecary || 0)>=3 && char.subclasses?.Apothecary==='Mutagenist') || (char.abilities?.spells||[]).some(s=>['Alter Self','Polymorph','Shapechange','True Polymorph'].includes(s));
}
export function resolveAttackProfile(char,hand,{automatic=false}={}) {
  if(hand!=='mainhand'&&hand!=='offhand') {
    if(automatic && needsFormAdjudication(char))return null;
    return naturalAttackByName(char,hand);
  }
  const weapon=getWeaponInSlot(char.slots||{},char.stats,char.items||{},hand);
  if(weapon)return weapon;
  // An unregistered or non-weapon item isn't automatically an unarmed attack.
  if(hand==='offhand'||char.slots?.[hand])return null;
  if(automatic && needsFormAdjudication(char))return null;
  return naturalAttackByName(char);
}
const signed=n=>n>=0?'+'+n:String(n);
export function describeAttackDamage(w) {
  const flat=w.statBonus+(w.bonus||0)+(w.damageBonus||0);
  return (w.damage==='0d1'?String(Math.max(0,flat)):w.damage+(flat?signed(flat):''))+(w.damageType?' '+w.damageType:'')+(w.magical?' (magical)':'')+(w.extras||[]).map(e=>' + '+e.dice+' '+e.type).join('');
}
export function attackToHit(w,level){return w.statBonus+profBonus(level)+(w.bonus||0)+(w.attackOnlyBonus||0);}
export function naturalAttackLine(char){
  return getNaturalAttacks(char).map(w=>w.name+' '+describeAttackDamage(w)+', atk '+signed(attackToHit(w,char.level))+' '+w.attackAbility.toUpperCase()).join('; ');
}

// The DM supplies the established temporary creature stat block, not an
// inferred player stat. Actual rolls still happen in the app.
export function parseFormAttack(text){
  const m=String(text||'').match(/\[ROLL:\s*form attack\s+(?:difficulty|dc)\s*(\d+)\s*\|\s*damage:\s*(\d{1,3}d\d{1,4}(?:[+-]\d{1,4})?|[+-]?\d{1,4})\s*\|\s*tohit:\s*([+-]?\d{1,4})\s*\|\s*type:\s*(bludgeoning|piercing|slashing|acid|cold|fire|force|lightning|necrotic|poison|psychic|radiant|thunder)\s*\]/i);
  if(!m)return null;
  const [,dc,damage,tohit,type]=m;
  const flat=/^[+-]?\d+$/.test(damage);
  if(+dc<0||+dc>1000||Math.abs(+tohit)>1000)return null;
  if(!flat){const [count,sides]=damage.split('d');if(+count<1||parseInt(sides)<1)return null;}
  return {dc:+dc,weapon:{name:'Form Attack',damage:flat?'0d1':damage,damageBonus:flat?+damage:0,statBonus:0,attackAbility:'form',fixedAttackBonus:+tohit,bonus:0,damageType:type.toLowerCase(),natural:true,extras:[]}};
}
