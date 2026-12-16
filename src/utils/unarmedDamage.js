import { DAMAGE_TYPES } from './weaponDamage.js';

export function unarmedDamageType(key) {
  const k=String(key||'').toLowerCase();
  if(!k.startsWith('unarmed'))return null;
  const type=k.slice(7);
  return DAMAGE_TYPES.includes(type)?type:null;
}

// Positive dice only. Flat unarmed damage is deliberately a different key.
export function canonicalUnarmedDice(value) {
  const m=String(value??'').trim().match(/^(\d*)d(\d+)$/i);
  if(!m)return null;
  const count=Number(m[1]||1),sides=Number(m[2]);
  return Number.isSafeInteger(count)&&Number.isSafeInteger(sides)&&count>=1&&count<=10000&&sides>=2&&sides<=1000000?count+'d'+sides:null;
}
export function parseUnarmedDiceBonus(token) {
  const m=String(token||'').trim().match(/^([a-z]+):(.+)$/i);
  if(!m||!unarmedDamageType(m[1]))return null;
  const dice=canonicalUnarmedDice(m[2]);
  return dice?[m[1].toLowerCase(),dice]:null;
}
export function unarmedDiceAverage(dice) {
  const valid=canonicalUnarmedDice(dice);
  if(!valid)return null;
  const [n,s]=valid.split('d').map(Number);
  return n*(s+1)/2;
}

// Aggregate equivalent dice across equipped pieces, preserving every source.
// Mixed die sizes remain separate so the existing dice engine rolls each.
export function unarmedGearExtras(items) {
  const groups=new Map();
  for(const item of items)for(const [key,value] of Object.entries(item?.bonuses||{})){
    const type=unarmedDamageType(key),dice=canonicalUnarmedDice(value);
    if(!type||!dice)continue;
    const [count,sides]=dice.split('d').map(Number),k=type+':'+sides;
    groups.set(k,{type,sides,count:(groups.get(k)?.count||0)+count});
  }
  // Preserve duplicate equipment contributions without relying on the weapon
  // normalizer's deduplication of equivalent stored representations.
  const byType=new Map();
  for(const {type,sides,count} of groups.values()){
    // rollDice accepts at most 10,000 dice per term.
    const parts=byType.get(type)||[];
    for(let n=count;n>0;n-=10000)parts.push(Math.min(n,10000)+'d'+sides);
    byType.set(type,parts);
  }
  return [...byType].map(([type,terms])=>({type,dice:terms.join('+')}));
}
