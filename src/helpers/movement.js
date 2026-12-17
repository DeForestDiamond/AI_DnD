import { RACIAL_MOVEMENT } from '../constants/raceTraits.js';
import { hasFeat } from '../constants/feats.js';
export const MOVEMENT_KEYS=['speed','swimspeed','climbspeed','flyspeed'];
export const monkMovement=level=>level>=10?30:level>=9?25:level>=7?20:level>=5?15:level>=1?10:0;
export function movementProfile(char){
 const name=typeof char.race==='string'?char.race:char.race?.name;
 const race=Object.hasOwn(RACIAL_MOVEMENT,name)?RACIAL_MOVEMENT[name]:{};
 const levels=Object.keys(char.classLevels||{}).length?char.classLevels:{[char.cls?.name]:char.level||1};
 const slots=char.slots||{},items=char.items||{},body=items[slots.armor];
 const armored=!!slots.armor&&(!body||body.type==='armor');
 const heavy=armored&&(!body||body.dexBonus===false);
 const medium=armored&&body?.dexBonus===true&&body.maxDex!=null;
 const shield=items[slots.offhand]?.type==='shield';
 const base=race.walk??30, bonuses=[];
 const add=(source,value,modes)=>{if(value)bonuses.push({source,value,modes});};
 const all=['walk','swim','climb','fly'];
 // Match the compressed abilities catalogue: Fast Movement is level 3,
 // Unarmored Movement starts early, reaching +30 at the level-10 cap.
 if(levels.Barbarian>=3&&!heavy)add('Barbarian Fast Movement',10,all);
 if(levels.Monk>=1&&!armored&&!shield)add('Monk Unarmored Movement',monkMovement(levels.Monk),all);
 if(hasFeat(char,'Mobile'))add('Mobile feat',10,all);
 if(levels.Rogue>=5&&char.subclasses?.Rogue==='Scout')add('Scout Superior Mobility',10,['walk','swim','climb']);
 const itemBonuses={walk:0,swim:0,climb:0,fly:0};
 for(const n of Object.values(slots)){
  if(!n)continue;
  for(const [i,mode] of all.entries()){
   const v=items[n]?.bonuses?.[MOVEMENT_KEYS[i]];
   if(typeof v==='number'&&Number.isFinite(v)&&v){itemBonuses[mode]+=v;add(n,v,[mode]);}
  }
 }
 const classBonus=mode=>bonuses.filter(b=>b.modes.includes(mode)).reduce((a,b)=>a+b.value,0)-itemBonuses[mode];
 const walk=Math.max(0,base+classBonus('walk')+itemBonuses.walk);
 const modes={walk};
 for(const mode of ['swim','climb','fly']){
   let racial=race[mode];
   if(mode==='climb'&&race.climbLevel&&(char.level||1)<race.climbLevel)racial=undefined;
   if(mode==='fly'&&race.lightOnly&&(heavy||medium))racial=undefined;
   const fixed=mode==='swim'&&levels.Warlock>=1&&char.subclasses?.Warlock==='The Fathomless'?40:0;
   const inherited=racial==='walk'?walk:typeof racial==='number'?racial+classBonus(mode):0;
   // Movement bonuses can establish a new mode; no ordinary swim/climb
   // speed is inferred from movement at the usual extra movement cost.
   const speed=Math.max(inherited,fixed?fixed+classBonus(mode):0,0)+itemBonuses[mode];
   if(speed>0)modes[mode]=speed;
 }
 return {base,walk,modes,bonuses};
}
export function movementLine(char){
 const p=movementProfile(char);
 return Object.entries(p.modes).map(([mode,n])=>mode+' '+n+' ft').join(', ');
}
export function movementContext(char){
 const p=movementProfile(char);
 return '\nMovement: '+Object.entries(p.modes).map(([mode,n])=>mode+' '+n+' ft').join(', ')+'. Permanent racial, class, feat and equipped speed bonuses are already included; do not add them twice. Adjudicate temporary forms, spells, terrain, conditional movement and outdoor-only flight separately.';
}
