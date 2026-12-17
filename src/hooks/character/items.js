import { RACIAL_AC } from '../../constants/raceTraits.js';
import { unarmedDamageType } from '../../utils/unarmedDamage.js';
import { hasFeat } from '../../constants/feats.js';
import { normalizeWeaponDamage } from '../../utils/weaponDamage.js';
import { SLOTS } from '../../constants/items.js';
import { stackHas, stackNames } from '../../utils/itemStacks.js';
import { statMod } from './stats.js';

// -- Item / slot helpers --------------------------------------------------------
export const allItems = (items) => ({ ...(items || {}) });

// True if any copy of a named item still exists anywhere the character owns it.
// Definitions live once in character.items, so this is the only condition under
// which a definition may be discarded.
export const itemExistsAnywhere = (c, name, overrides = {}) => {
  const inv = overrides.inventory ?? c.inventory ?? [];
  const stash = overrides.stash ?? c.stash ?? [];
  const slots = overrides.slots ?? c.slots ?? {};
  if (stackHas(inv, name) || stackHas(stash, name)) return true;
  if (Object.values(slots).some(v => v?.toLowerCase() === String(name).toLowerCase())) return true;
  for (const comp of Object.values(c.companions || {})) {
    if (Object.values(comp?.slots || {}).some(v => v?.toLowerCase() === String(name).toLowerCase())) return true;
  }
  const items = overrides.items ?? c.items ?? {};
  for (const d of Object.values(items)) {
    if (d?.type === 'bag' && d.contents && (d.contents[name] || 0) > 0) return true;
    if (d?.type === 'bag' && d.contents) {
      const k = Object.keys(d.contents).find(k => k.toLowerCase() === String(name).toLowerCase());
      if (k && (d.contents[k] || 0) > 0) return true;
    }
  }
  return false;
};

// Remove item definitions that are no longer referenced anywhere the character
// owns them. Definitions are shared metadata, so leaving dead entries behind
// bloats saves and makes old crafted/salvaged items linger forever.
export const pruneDeadItemDefinitions = (c) => {
  if (!c?.items || typeof c.items !== 'object') return c;
  const items = { ...c.items };
  let changed = false;
  for (const name of Object.keys(items)) {
    if (!itemExistsAnywhere({ ...c, items }, name)) {
      delete items[name];
      changed = true;
    }
  }
  return changed ? { ...c, items } : c;
};

export const ABILITY_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const effectiveStats = (baseStats, slots, customItems) => {
  const db = allItems(customItems);
  const s  = { ...baseStats };
  Object.values(slots).forEach(name => {
    if (!name) return;
    const d = db[name];
    // Any equipped item may grant stat bonuses — a hammer that grants STR, a
    // breastplate that grants CON. Only the six ABILITY scores belong here:
    // skill bonuses (intimidation, stealth ...) used to land in this object too
    // and rendered as unnamed ability rows with nonsense modifiers. AC is
    // handled separately in calcAC; skills via skillBonuses below.
    if (d?.bonuses) {
      Object.entries(d.bonuses).forEach(([k, v]) => {
        if (ABILITY_KEYS.includes(k)) s[k] = (s[k] || 0) + v;
      });
    }
  });
  return s;
};

// CON granted by equipped gear raises max HP the way 5e does: +1 hit point per
// level per point of CON modifier. maxHp stays a stored value (level-up, damage
// and healing all keep working on it); this is the gear contribution on top.
export const gearHpBonus = (char) => {
  if (!char?.stats) return 0;
  const eff = effectiveStats(char.stats, char.slots || {}, char.items || {});
  const modGain = statMod(eff.con) - statMod(char.stats.con);
  if (modGain === 0) return 0;
  const level = Math.max(1, char.level || 1);
  return modGain * level;
};

export const effectiveMaxHp = (char) => Math.max(1, (char?.maxHp || 0) + gearHpBonus(char) + (hasFeat(char, 'Tough') ? 2 * Math.max(1,char.level || 1) : 0));

// After anything that changes equipment, keep the player's HP RATIO intact
// rather than clamping or gifting. Swapping gear shouldn't cost hit points, and
// putting armour on shouldn't leave you looking half dead.
export const reconcileHp = (prev, next) => {
  const before = effectiveMaxHp(prev);
  const after  = effectiveMaxHp(next);
  if (before === after || before <= 0) return next;
  const ratio = Math.min(1, (prev.hp || 0) / before);
  return { ...next, hp: Math.max(1, Math.min(after, Math.round(ratio * after))) };
};


// Accumulated SKILL bonuses from equipped gear, e.g. { intimidation: 4 }.
// Keyed by whatever skill names the items use; the roll system matches on the
// same names when a [ROLL:] names a skill.
export const skillBonuses = (slots, customItems) => {
  const db = allItems(customItems);
  const out = {};
  Object.values(slots || {}).forEach(name => {
    if (!name) return;
    const b = db[name]?.bonuses;
    if (!b) return;
    Object.entries(b).forEach(([k, v]) => {
      if (!['ac','speed','swimspeed','climbspeed','flyspeed','unarmedattack','unarmeddamage'].includes(k.toLowerCase()) && !unarmedDamageType(k) && !ABILITY_KEYS.includes(k) && typeof v === 'number') {
        out[k] = (out[k] || 0) + v;
      }
    });
  });
  return out;
};

// Shared, pure character AC resolver. The same result is used by the sheet
// and all DM providers. Alternative base formulas never add together.
// This game's multiclass rules choose the highest currently eligible formula.
export function armorClassProfile(char) {
  const slots=char.slots||{},db=allItems(char.items||{});
  const stats=effectiveStats(char.stats||{},slots,char.items||{});
  const dex=statMod(stats.dex),con=statMod(stats.con),wis=statMod(stats.wis);
  const race=typeof char.race==='string'?char.race:char.race?.name;
  const racial=Object.hasOwn(RACIAL_AC,race)?RACIAL_AC[race]:null;
  const levels=Object.keys(char.classLevels||{}).length?char.classLevels:
    char.cls?.name?{[char.cls.name]:char.level||1}:{};
  const body=slots.armor?db[slots.armor]:null;
  const ignoredArmor=!!(racial?.noWornArmor&&body?.type==='armor');
  const armor=body?.type==='armor'&&!ignoredArmor?body:null;
  const off=slots.offhand?db[slots.offhand]:null;
  const shield=off?.type==='shield'?off:null;
  const candidates=[];
  const add=(source,formula,base)=>candidates.push({source,formula,base});
  if(armor){
    const dexPart=armor.dexBonus?(armor.maxDex!=null?Math.min(dex,armor.maxDex):dex):0;
    const base=Number.isFinite(armor.ac)?armor.ac:10;
    add(slots.armor,base+(armor.dexBonus?(armor.maxDex!=null?' + DEX (max '+armor.maxDex+')':' + DEX'):''),base+dexPart);
  }else{
    if(!racial?.noWornArmor)add('Unarmored','10 + DEX',10+dex);
    if(racial?.base!=null)add(race+' natural armor',String(racial.base)+(racial.ability?' + '+racial.ability.toUpperCase():''),racial.base+(racial.ability?statMod(stats[racial.ability]):0));
    if(levels.Barbarian>=1)add('Barbarian Unarmored Defense','10 + DEX + CON',10+dex+con);
    if(levels.Pugilist>=1&&!shield)add('Pugilist Iron Chin','10 + DEX + CON',10+dex+con);
    if(levels.Monk>=1&&!shield)add('Monk Unarmored Defense','10 + DEX + WIS',10+dex+wis);
    if(levels.Sorcerer>=1&&char.subclasses?.Sorcerer==='Draconic Bloodline')add('Draconic Resilience','13 + DEX',13+dex);
  }
  // Prefer the named feature on ties so the sheet explains its actual benefit.
  const selected=candidates.reduce((best,next)=>next.base>=best.base?next:best);
  const modifiers=[];
  const bonus=(source,value)=>{if(Number.isFinite(value)&&value!==0)modifiers.push({source,value});};
  if(shield)bonus(slots.offhand,shield.ac??2);
  bonus(race+' Integrated Protection',racial?.bonus);
  // Existing item bonuses stack independently with the selected base formula.
  for(const [slot,name] of Object.entries(slots)){
    if(!name||(slot==='armor'&&ignoredArmor))continue;
    bonus(name+' AC bonus',db[name]?.bonuses?.ac);
  }
  const styles=char.abilities?.martial||[];
  if(armor&&styles.includes('Fighting Style - Defense')&&['Fighter','Paladin','Ranger'].some(cls=>levels[cls]>=1))bonus('Defense fighting style',1);
  if(armor&&levels.Warden>=3&&char.subclasses?.Warden==='Stonewarden')bonus('Stonewarden',1);
  if(armor&&armor.dexBonus===false&&levels.Cleric>=3&&char.subclasses?.Cleric==='Forge Domain')bonus('Soul of the Forge',1);
  return {...selected,candidates,modifiers,ignoredArmor,ac:selected.base+modifiers.reduce((sum,m)=>sum+m.value,0)};
}
// Preserve the existing three-argument API for older callers; character-aware
// callers supply the full sheet to resolve class and racial defenses.
export const calcAC=(slots,baseStats,customItems,char={})=>armorClassProfile({...char,slots,stats:baseStats,items:customItems}).ac;

export function armorClassBreakdown(profile){
  return profile.source+' ('+profile.formula+' = '+profile.base+')'+profile.modifiers.map(m=>' '+(m.value>=0?'+':'−')+Math.abs(m.value)+' '+m.source).join('')+(profile.ignoredArmor?' (worn armor cannot benefit a Tortle)':'');
}
export function armorClassContext(char,profile=armorClassProfile(char)){
  // Normal characters need no extra prompt text; avoid expanding every request.
  const special=profile.candidates.some(c=>c.source==='Draconic Resilience'||c.source.includes('Unarmored Defense')||c.source.includes('Iron Chin')||c.source.includes('natural armor'))||
    profile.modifiers.some(m=>['Defense fighting style','Stonewarden','Soul of the Forge'].includes(m.source)||m.source.endsWith('Integrated Protection'))||profile.ignoredArmor;
  if(!special)return '';
  return '\nAC calculation: '+armorClassBreakdown(profile)+'. The displayed AC already includes this base formula and listed permanent modifiers. Do not stack alternative formulas or re-add included bonuses. Temporary forms, spells and situational reactions remain DM-adjudicated.';
}

export const getWeaponInSlot = (slots, stats, customItems, slot = 'mainhand') => {
  const db        = allItems(customItems);
  const effStats  = effectiveStats(stats, slots, customItems);
  const name      = slots?.[slot];
  if (!name) return null;
  const w = db[name];
  if (!w || w.type !== 'weapon') return null;
  // Choose the attack ability once, here, for every attack path.
  // Ranged weapons use Dexterity; finesse melee weapons use the better of
  // Strength/Dexterity; ordinary melee weapons use Strength. Explicit INT-based
  // arcane weapons keep their special rule.
  let attackAbility;
  if (w.label?.includes('INT-based') || name === 'Arcane Pistol') {
    attackAbility = 'int';
  } else if (w.range === 'ranged') {
    attackAbility = 'dex';
  } else if (w.finesse && statMod(effStats.dex) >= statMod(effStats.str)) {
    attackAbility = 'dex';
  } else {
    attackAbility = 'str';
  }
  const statBonus = statMod(effStats[attackAbility]);
  return normalizeWeaponDamage({ name, ...w, statBonus, attackAbility });
};

export const getMainWeapon = (slots, stats, customItems) => getWeaponInSlot(slots,stats,customItems,'mainhand');

export const equippableInSlot = (char, slotId) => {
  const slot = SLOTS.find(s => s.id === slotId);
  if (!slot) return [];
  const db = allItems(char.items);
  const validSlotIds = SLOTS.map(s => s.id);
  return stackNames(char.inventory).filter(name => {
    const data = db[name];
    if (!data) return slot.accepts.includes('magic');
    if (slotId === 'offhand' && data.type === 'shield') return true;
    if (!slot.accepts.includes(data.type)) return false;
    if (data.type === 'clothing') return slotId === 'armor';
    if (data.type === 'magic' && data.slot) {
      if (/^ring[12]?$/.test(data.slot)) return slotId === 'ring1' || slotId === 'ring2';
      if (validSlotIds.includes(data.slot)) return data.slot === slotId;
    }
    return true;
  });
};



