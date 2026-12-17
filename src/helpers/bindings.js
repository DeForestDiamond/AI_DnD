import { DAMAGE_TYPES } from '../utils/weaponDamage.js';
import { canonicalUnarmedDice } from '../utils/unarmedDamage.js';
import { profBonus, statMod } from '../hooks/character/stats.js';
import { effectiveStats } from '../hooks/character/items.js';

export const binderLevel=char=>Number(char.classLevels?.Binder??(char.cls?.name==='Binder'?char.level||1:0))||0;
const sub=char=>char.subclasses?.Binder;
const clean=(v,max=180)=>String(v??'').trim().replace(/[\[\]\r\n|]/g,' ').slice(0,max).trim();
const key=v=>clean(v).toLowerCase();
const int=(v,min,max)=>Number.isSafeInteger(Number(v))&&String(v??'').trim()!==''&&Number(v)>=min&&Number(v)<=max?Number(v):null;
export const BINDING_KINDS=['vestige','monster','soul'];
export const BINDING_RECHARGES=['none','short','long'];
export const BINDING_SCOPES=['attack','unarmed'];
const BIND_FORMAT='[BIND: Entity | monster | Vessel | slots:2 | type:cold | legendary:yes | Description]';
const GIFT_FORMAT='[BIND GIFT: Entity | Gift | uses:3 | recharge:long | attack:0 | damage:none | scope:attack | Description]';
const feedbackKey=(tag,entity,gift)=>[tag,key(entity),key(gift)].join(':');
const baseCapacity=level=>level>=10?4:level>=7?3:level>=4?2:level>=1?1:0;
export function bindingAllowed(char,kind,legendary=false){
 const level=binderLevel(char);
 if(!level)return false;
 if(kind==='vestige')return true;
 if(kind==='monster')return sub(char)==='Monster Binder'&&level>=(legendary?9:3);
 return kind==='soul'&&sub(char)==='Soul Binder'&&level>=3;
}
const canExpand=char=>binderLevel(char)>=10||(binderLevel(char)>=6&&sub(char)==='Monster Binder');
const canSecondGift=char=>binderLevel(char)>=8;
export function bindingDC(char){
 const stats=effectiveStats(char.stats||{},char.slots||{},char.items||{});
 return 8+profBonus(char.level||1)+statMod(stats.cha);
}
const parseDamage=raw=>{
 const m=String(raw??'').trim().toLowerCase().match(/^(\d+d\d+)\s+([a-z]+)$/);
 if(!m||!DAMAGE_TYPES.includes(m[2]))return null;
 const dice=canonicalUnarmedDice(m[1]);
 return dice?{dice,type:m[2]}:null;
};
function normalizeGift(g){
 const name=clean(g?.name,100),desc=clean(g?.desc,900);
 const uses=int(g?.uses,0,999),attack=int(g?.attack??0,0,100);
 const recharge=String(g?.recharge||'none').toLowerCase(),scope=String(g?.scope||'attack').toLowerCase();
 const damage=g?.damage?parseDamage(typeof g.damage==='string'?g.damage:g.damage.dice+' '+g.damage.type):null;
 if(!name||!desc||uses===null||attack===null||!BINDING_RECHARGES.includes(recharge)||!BINDING_SCOPES.includes(scope)||(g.damage&&!damage))return null;
 if(uses===0&&recharge!=='none')return null;
 const remaining=uses===0?0:Math.min(uses,int(g.remaining,0,999)??uses);
 return {name,desc,uses,remaining,recharge,scope,attack,damage};
}
function normalizeEntry(e){
 const name=clean(e?.name,100),kind=String(e?.kind||'').toLowerCase(),vessel=clean(e?.vessel,180),desc=clean(e?.desc,900),slots=int(e?.slots,1,100),type=String(e?.type||'force').toLowerCase();
 if(!name||!vessel||!desc||slots===null||!BINDING_KINDS.includes(kind)||!DAMAGE_TYPES.includes(type))return null;
 const gifts=[];
 for(const raw of Array.isArray(e.gifts)?e.gifts:[]){
   const g=normalizeGift(raw);
   if(g&&!gifts.some(x=>key(x.name)===key(g.name))&&gifts.length<2)gifts.push(g);
 }
 return {name,kind,vessel,desc,slots,type,legendary:e.legendary===true,gifts};
}
export function normalizeBindings(raw){
 const entries=[];
 for(const e of Array.isArray(raw?.entries)?raw.entries:[]){
   const n=normalizeEntry(e);if(n&&!entries.some(x=>key(x.name)===key(n.name)))entries.push(n);
 }
 const a=raw?.armed;
 const armed=a&&['gift','manifested'].includes(a.mode)&&entries.some(e=>key(e.name)===key(a.entity)&&e.gifts.some(g=>key(g.name)===key(a.gift)))?{entity:clean(a.entity,100),gift:clean(a.gift,100),mode:a.mode}:null;
 return {extraCapacity:int(raw?.extraCapacity,0,100)??0,entries,armed};
}
export function bindingStatus(char){
 const data=normalizeBindings(char.bindings),level=binderLevel(char),base=baseCapacity(level);
 const extra=canExpand(char)?data.extraCapacity:0,capacity=base+extra;
 const used=data.entries.reduce((n,e)=>n+e.slots,0);
 return {...data,base,extra,capacity,used,level,overCapacity:used>capacity};
}
export const giftAvailable=g=>g.uses===0||g.remaining>0;
export const isAttackGift=g=>!!(g.attack||g.damage);
function liveGift(char,entity,gift){
 const s=bindingStatus(char),e=s.entries.find(e=>key(e.name)===key(entity));
 const g=e?.gifts.find(g=>key(g.name)===key(gift));
 if(!e||!g||s.overCapacity||!bindingAllowed(char,e.kind,e.legendary)||!giftAvailable(g))return null;
 if(e.gifts.indexOf(g)>0&&(!canSecondGift(char)||e.slots<2))return null;
 return {s,e,g};
}
const fail=(char,error)=>({char,error});
const success=(char,data)=>({char:{...char,bindings:data},error:null});
export function editBinding(char,action){
 const data=normalizeBindings(char.bindings),status=bindingStatus(char);
 if(!status.level)return fail(char,'A Binder class level is required.');
 if(action.type==='capacity'){
   const n=int(action.extra,0,100);
   if(n===null||!canExpand(char))return fail(char,'Additional capacity requires earned research or the appropriate Binder level.');
   return success(char,{...data,extraCapacity:n});
 }
 if(action.type==='record'){
   const e=normalizeEntry(action.entry);
   if(!e||!bindingAllowed(char,e.kind,e.legendary))return fail(char,'Incomplete binding or insufficient Binder subclass/level.');
   const prior=data.entries.find(x=>key(x.name)===key(e.name));
   const used=status.used-(prior?.slots||0)+e.slots;
   if(used>status.capacity)return fail(char,'Insufficient pact slots.');
   // Re-recording the same established pact preserves gifts and spent charges.
   const next={...e,gifts:prior?.gifts||[]};
   if(next.gifts.length>1&&next.slots<2)return fail(char,'Two gifts require at least two pact slots.');
   return success(char,{...data,entries:prior?data.entries.map(x=>x===prior?next:x):[...data.entries,next]});
 }
 if(action.type==='disarm')return success(char,{...data,armed:null});
 if(action.type==='rest'){
   if(!['short','long'].includes(action.rest))return fail(char,'Invalid rest.');
   return success(char,{...data,entries:data.entries.map(e=>({...e,gifts:e.gifts.map(g=>g.recharge==='short'||(action.rest==='long'&&g.recharge==='long')?{...g,remaining:g.uses}:g)}))});
 }
 const e=data.entries.find(x=>key(x.name)===key(action.entity));
 if(!e)return fail(char,'Unknown binding.');
 if(action.type==='release'){
   return success(char,{...data,entries:data.entries.filter(x=>x!==e),armed:key(data.armed?.entity)===key(e.name)?null:data.armed});
 }
 if(action.type==='gift'){
   const g=normalizeGift(action.gift);
   if(!g)return fail(char,'Invalid gift: name, description, valid uses/recharge and damage are required.');
   if(!bindingAllowed(char,e.kind,e.legendary)||status.overCapacity)return fail(char,'This binding cannot currently grant powers.');
   const prior=e.gifts.find(x=>key(x.name)===key(g.name));
   if(!prior&&e.gifts.length>=1&&(!canSecondGift(char)||e.slots<2||e.gifts.length>=2))return fail(char,'A second gift requires Binder level 8 and at least two pact slots.');
   // Definition updates must not refill charges. New gift begins at its full allowance.
   if(prior&&prior.uses>0&&g.uses>0)g.remaining=Math.max(0,g.uses-(prior.uses-prior.remaining));
   const next={...e,gifts:prior?e.gifts.map(x=>x===prior?g:x):[...e.gifts,g]};
   return success(char,{...data,entries:data.entries.map(x=>x===e?next:x)});
 }
 const live=liveGift(char,e.name,action.gift);
 if(!live)return fail(char,'Gift unavailable, exhausted or over capacity.');
 const g=live.g;
 if(action.type==='arm'){
   const mode=action.mode;
   if(mode==='gift'&&!isAttackGift(g))return fail(char,'This is a narrative gift, not an attack modifier.');
   if(mode==='manifested'&&status.level<5)return fail(char,'Manifested Gift unlocks at Binder level 5.');
   if(!['gift','manifested'].includes(mode))return fail(char,'Invalid channel mode.');
   return success(char,{...data,armed:{entity:e.name,gift:g.name,mode}});
 }
 if(action.type==='use'){
   // Attack gifts spend through the app's confirmed hit, not an extra DM tag.
   if(isAttackGift(g))return fail(char,'Attack gifts are spent automatically on the armed hit.');
   return spend(char,e.name,g.name,false);
 }
 return fail(char,'Unknown binding action.');
}
function spend(char,entity,gift,clearArmed){
 const data=normalizeBindings(char.bindings),live=liveGift(char,entity,gift);
 if(!live)return fail(char,'Gift unavailable.');
 return success(char,{...data,armed:clearArmed?null:data.armed,entries:data.entries.map(e=>key(e.name)!==key(entity)?e:{...e,gifts:e.gifts.map(g=>key(g.name)===key(gift)&&g.uses>0?{...g,remaining:g.remaining-1}:g)})});
}
export function bindingAttackProfile(char,weapon){
 const a=normalizeBindings(char.bindings).armed;
 if(!a)return null;
 const live=liveGift(char,a.entity,a.gift);
 if(!live)return null;
 const {e,g,s}=live;
 if(a.mode==='gift'&&(!isAttackGift(g)||(g.scope==='unarmed'&&!weapon.unarmed)))return null;
 if(a.mode==='manifested'&&s.level<5)return null;
 const extras=[];
 if(a.mode==='gift'&&g.damage)extras.push({...g.damage});
 // Both the gift's agreed dice and the distinct class feature are rolled.
 if(s.level>=5)extras.push({dice:'1d6',type:g.damage?.type||e.type});
 return {entity:e.name,gift:g.name,mode:a.mode,attack:a.mode==='gift'?g.attack:0,extras};
}
export function armedBinding(char){
 const a=normalizeBindings(char.bindings).armed;
 if(!a)return null;
 const live=liveGift(char,a.entity,a.gift);
 if(!live||(a.mode==='manifested'&&live.s.level<5)||(a.mode==='gift'&&!isAttackGift(live.g)))return null;
 return a;
}
export function consumeBindingAttack(char,use){
 const a=armedBinding(char);
 if(!a||!use||key(a.entity)!==key(use.entity)||key(a.gift)!==key(use.gift)||a.mode!==use.mode)return char;
 if(a.mode==='manifested')return {...char,bindings:{...normalizeBindings(char.bindings),armed:null}};
 return spend(char,a.entity,a.gift,true).char;
}
// Delimited state tags are processed in narrative order. Invalid or
// over-capacity requests never create a usable pact or silently refill it.
export function applyBindingTags(text,char,log){
 let current=char;
 let errors=Array.isArray(char.bindingTagErrors)?char.bindingTagErrors.slice(-12):[];
 let touched=false;
 for(const m of String(text||'').matchAll(/\[(BIND(?: GIFT| USE| RELEASE| CAPACITY| REST)?):\s*([^\]\r\n]*)\]/gi)){
   const tag=m[1].toUpperCase(),p=m[2].split('|').map(s=>s.trim());
   const id=feedbackKey(tag,p[0],tag==='BIND GIFT'||tag==='BIND USE'?p[1]:'');
   const reject=message=>{
     log?.('[BINDING] '+message+' — '+m[0]);
     // Preserve existing pact data; keep only concise diagnostic metadata.
     errors=[...errors.filter(e=>e.id!==id),{id,tag,entity:clean(p[0],100),gift:tag==='BIND GIFT'||tag==='BIND USE'?clean(p[1],100):'',message:clean(message,350)}].slice(-12);
     touched=true;
   };
   let action;
   if(tag==='BIND'){
     if(p.length!==7){reject('BIND requires all seven fields: entity, kind, vessel, slots, type, legendary, description.');continue;}
     const [,kind,vessel,slots,type,legendary,desc]=p;
     action={type:'record',entry:{name:p[0],kind,vessel,slots:slots.replace(/^slots:/i,''),type:type.replace(/^type:/i,''),legendary:legendary.toLowerCase()==='legendary:yes',desc}};
     if(!/^slots:\d+$/i.test(slots)||!/^type:/i.test(type)||!/^legendary:(yes|no)$/i.test(legendary)){reject('Invalid BIND fields: require slots:N, type:damageType and legendary:yes/no.');continue;}
   }else if(tag==='BIND GIFT'){
     if(p.length!==8){reject('BIND GIFT requires all eight fields, including attack:0, damage:none and scope:attack for nonattack gifts.');continue;}
     const [,name,uses,recharge,attack,damage,scope,desc]=p;
     if(!/^uses:\d+$/i.test(uses)||!/^recharge:/i.test(recharge)||!/^attack:\d+$/i.test(attack)||!/^damage:/i.test(damage)||!/^scope:/i.test(scope)){reject('Invalid BIND GIFT fields: uses, recharge, attack, damage and scope are mandatory.');continue;}
     const d=damage.replace(/^damage:/i,'').trim();
     action={type:'gift',entity:p[0],gift:{name,uses:uses.replace(/^uses:/i,''),recharge:recharge.replace(/^recharge:/i,''),attack:attack.replace(/^attack:/i,''),damage:d.toLowerCase()==='none'?null:d,scope:scope.replace(/^scope:/i,''),desc}};
   }else if(tag==='BIND USE'&&p.length===2)action={type:'use',entity:p[0],gift:p[1]};
   else if(tag==='BIND RELEASE'&&p.length===1)action={type:'release',entity:p[0]};
   else if(tag==='BIND CAPACITY'&&p.length===1)action={type:'capacity',extra:p[0]};
   else if(tag==='BIND REST'&&p.length===1)action={type:'rest',rest:p[0].toLowerCase()};
   if(!action){reject('Invalid binding state tag.');continue;}
   const result=editBinding(current,action);
   if(result.error){
     // Only creation/definition failures persist as repair requests; never
     // encourage the DM to replay a failed use, release, rest or capacity change.
     if(tag==='BIND'||tag==='BIND GIFT')reject(result.error);
     else log?.('[BINDING] '+result.error+' — '+m[0]);
   }else{
     current=result.char;
     const before=errors.length;
     errors=errors.filter(e=>e.id!==id);
     if(tag==='BIND RELEASE')errors=errors.filter(e=>key(e.entity)!==key(p[0]));
     touched=touched||before!==errors.length;
   }
 }
 if(!touched)return current;
 return {...current,bindingTagErrors:errors};
}
export function bindingContext(char){
 const s=bindingStatus(char);
 const errors=Array.isArray(char.bindingTagErrors)?char.bindingTagErrors.slice(-12):[];
 if(!s.level)return s.entries.length?'\nBINDINGS: Recorded pacts are dormant without Binder levels. Do not grant their powers.':'';
 const lines=s.entries.map(e=>{
   const dormant=s.overCapacity||!bindingAllowed(char,e.kind,e.legendary);
   return '- '+e.name+' ('+e.kind+(e.legendary?', legendary':'')+', '+e.slots+' slots; vessel '+e.vessel+'; '+e.type+' manifested damage'+(dormant?'; DORMANT':'')+'): '+e.desc+
     (e.gifts.length?'\n  Gifts: '+e.gifts.map((g,i)=>g.name+' — '+g.desc+'; '+(g.uses?g.remaining+'/'+g.uses+' uses, recharge '+g.recharge:'at will')+(g.attack?' +'+g.attack+' attack':'')+(g.damage?' +'+g.damage.dice+' '+g.damage.type:'')+(isAttackGift(g)?' ('+g.scope+' attack only)':'')+(i>0&&(!canSecondGift(char)||e.slots<2)?' DORMANT':'')).join(' | '):'');
 });
 const a=armedBinding(char);
 return '\nBINDER: level '+s.level+'; ritual save DC '+bindingDC(char)+'; pact capacity '+s.used+'/'+s.capacity+' ('+s.base+' base + '+s.extra+' earned). '+(s.overCapacity?'Over capacity; all gifts dormant. ':'')+
   '\n'+(lines.join('\n')||'No recorded pacts.')+
   (a?'\nARMED NEXT HIT: '+a.entity+' / '+a.gift+' ('+a.mode+'). The player selected this channel; do not activate another. For a declared qualifying attack request the normal named attack ROLL (or form ROLL); the app adds the armed bonus and spends it on a confirmed hit. Respect once-per-turn Manifested Gift. Do not add the bonus again or emit BIND USE for an attack gift.':'')+
   (errors.length?'\nBINDING REGISTRATION ERRORS (these tags were rejected; no corresponding state change occurred): '+errors.map(e=>clean(e.tag,30)+' / '+clean(e.entity,100)+(e.gift?' / '+clean(e.gift,100):'')+' — '+clean(e.message,350)).join('; ')+'. Repair rejected BIND/BIND GIFT records using the established facts and complete tags, in entity-before-gift order. Do not repeat a completed ritual, invent gifts, bypass capacity or replay use/rest/release tags. If the facts or eligibility are missing, resolve them explicitly before registering.':'');
}
// Stable rules belong in the developer/system block, not the volatile state tail.
export function bindingRules(char){
 return binderLevel(char)?'\nBINDING TAGS — MANDATORY STATE UPDATES: whenever a binding successfully completes, emit a full BIND tag in that SAME reply, followed by one full BIND GIFT tag for each agreed gift. Narrative alone never registers a binding. Never abbreviate, omit fields or send names alone. Required BIND format: '+BIND_FORMAT+'. Required BIND GIFT format: '+GIFT_FORMAT+'. Both examples are illustrative; use established facts, exact vessel name and actual gift terms. For a passive gift use uses:0 | recharge:none | attack:0 | damage:none | scope:attack | description. For a limited narrative gift use the agreed uses/recharge with attack:0 | damage:none | scope:attack. There is no narrative scope. At level 8 or higher and at least two slots a second gift may be registered; otherwise only one. Only after an actual completed ritual, agreed gift, release or rest; never grant for mere inspection. Confirm containment, eligible subclass, saves, legendary defenses and sufficient slots. Use BIND for the entity, not a duplicate construct ITEM; a real vessel can be an item. [BIND: Ember Drake | monster | Ruby Seal | slots:1 | type:fire | legendary:no | Contained drake and seal terms] then [BIND GIFT: Ember Drake | Flame Fist | uses:3 | recharge:long | attack:0 | damage:2d6 fire | scope:unarmed | Channel its flame on a hit]. Nonattack gift: attack:0, damage:none, scope:attack; uses:0 recharge:none means at will. Scope attack or unarmed. Use [BIND USE: Ember Drake | Gift Name] only after a narrative gift is actually used; app tracks charges. Attack gifts require player arming in Bindings and an app roll. [BIND REST: short] or long only on completed rest. [BIND RELEASE: Ember Drake] only after actual release/broken pact. [BIND CAPACITY: 2] sets total earned extra slots, never base or increment; only after qualifying research/artifact. Do not restate existing pacts or refill charges. Other effects, conditional restrictions and escape are DM-adjudicated.':'';
}
