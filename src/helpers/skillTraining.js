import { SKILL_KEYS, SKILL_LIST, CLASS_TRAINING, normalizeSkillKey } from '../constants/skillTraining.js';
import { RACE_TRAITS } from '../constants/raceTraits.js';
import { subclassFeaturesAtLevel, SUBCLASS_PICK_LEVEL } from '../constants/subclasses.js';
import { featName } from '../constants/feats.js';
import { effectiveStats, skillBonuses, allItems } from '../hooks/character/items.js';
import { profBonus, statMod } from '../hooks/character/stats.js';

export const pendingSkillTraining=()=>({mode:'pending',picks:{}});
export const skillTrainingMode=char=>char?.abilities?.skillTraining?.mode==='trained'?'trained':'legacy';
const levelsFor=char=>Object.keys(char?.classLevels||{}).length?char.classLevels:char.cls?.name?{[char.cls.name]:char.level||1}:{};
const validSkill=k=>SKILL_KEYS.includes(k);
const unique=values=>[...new Set(values)];
const pool=s=>s.split(' ');
const group=(id,label,count,options=SKILL_KEYS,rank=1)=>({id,label,count,options,rank});
const active=(char,cls,sub,level)=>levelsFor(char)[cls]>=Math.max(level,SUBCLASS_PICK_LEVEL[cls]||1)&&char.subclasses?.[cls]===sub;

export function skillTrainingPlan(char, draft=char.abilities?.skillTraining) {
 const levels=levelsFor(char),primary=char.cls?.name||Object.keys(levels)[0];
 const proficiency=new Set(),expertise=new Set(),groups=[],picks={};
 const add=(name,rank=1)=>{const k=normalizeSkillKey(name);if(validSkill(k)){proficiency.add(k);if(rank===2)expertise.add(k);}};
 const subOpts=char.abilities?.subclassOptions||{};
 const race=char.race?.name;
 const traits=RACE_TRAITS[race]?.traits||[];
 // Explicit permanent racial grants; situational/temporary bonuses remain DM-controlled.
 if(traits.some(t=>t.name==='Keen Senses')&&race!=='Astral Elf')add('perception');
 if(['Tabaxi'].includes(race)){add('perception');add('stealth');}
 if(['Bugbear','Owlin'].includes(race))add('stealth');
 if(race==='Harengon')add('perception');
 if(race==='Satyr'){add('performance');add('persuasion');}
 if(traits.some(t=>t.name==='Natural Athlete'))add('athletics');
 if(race==='Human')groups.push(group('race','Human — extra skill',1));
 if(traits.some(t=>t.name==='Skill Versatility'))groups.push(group('race','Half-elf — skill versatility',2));
 if(['Reborn','Hexblood'].includes(race))groups.push(group('race','Ancestral legacy — skill choices',2));
 if(race==='Warforged')groups.push(group('race','Specialized design — skill',1));
 if(race==='Astral Elf')groups.push(group('race','Keen senses',1,pool('perception insight investigation survival')));
 if(race==='Kender')groups.push(group('race','Kender aptitude',1,pool('insight investigation sleightofhand stealth survival')));
 if(race==='Kenku')groups.push(group('race','Kenku recall',2));
 if(race==='Lizardfolk')groups.push(group('race','Nature’s intuition',2,pool('animalhandling medicine nature perception stealth survival')));
 if(race==='Changeling')groups.push(group('race','Changeling instincts',2,pool('deception insight intimidation performance persuasion')));
 if(race==='Centaur')groups.push(group('race','Survivor',1,pool('animalhandling medicine nature survival')));
 if(race==='Leonin')groups.push(group('race','Hunter’s instincts',1,pool('athletics intimidation perception survival')));
 if(race==='Vedalken')groups.push(group('race','Tireless precision — skill',1,pool('arcana history investigation medicine performance sleightofhand')));
 // Existing free-text feat selection is respected only when a recognized skill
 // is named explicitly. Tools and conditional grants stay in the feat narrative.
 for(const feat of char.feats||[])if(featName(feat)==='Skilled'){
   unique(String(feat.choices||'').split(/[,;\n]/).map(normalizeSkillKey).filter(validSkill)).slice(0,3).forEach(k=>add(k));
 }
 if(active(char,'Cleric','Arcana Domain',1))add('arcana');
 if(active(char,'Cleric','Nature Domain',1)&&['animalhandling','nature','survival'].includes(normalizeSkillKey(subOpts.Cleric?.natureSkill)))add(subOpts.Cleric.natureSkill);
 if(active(char,'Cleric','Order Domain',1))groups.push(group('order','Order domain — social skill',1,pool('intimidation persuasion')));
 if(active(char,'Cleric','Knowledge Domain',1))groups.push(group('knowledge','Knowledge domain — expertise',2,pool('arcana history nature religion'),2));
 if(active(char,'Ranger','Fey Wanderer',3)&&['deception','performance','persuasion'].includes(normalizeSkillKey(subOpts.Ranger?.feySkill)))add(subOpts.Ranger.feySkill);
 if(active(char,'Rogue','Scout',3)){add('nature',2);add('survival',2);}
 if(active(char,'Bard','College of Lore',3))groups.push(group('lore','College of Lore — bonus skills',3));
 if(active(char,'Pugilist','Grappler',3))add('athletics');
 if(active(char,'Witch','Coven of Shadows',3))add('stealth');
 if(levels.Investigator>=1){add('investigation');groups.push(group('casework','Casework — bonus skill',1,pool('insight arcana religion perception')));}
 if(levels.Investigator>=4)add('investigation',2);
 if(active(char,'Investigator','Inquisitor',3))add('insight',2);
 if(active(char,'Investigator','Tracker',3))add('survival',2);
 if(active(char,'Investigator','Occult Detective',3))groups.push(group('occult','Occult detective — bonus skill',1,pool('arcana religion')));
 if(levels.Captain>=5&&['persuasion','intimidation'].includes(normalizeSkillKey(subOpts.Captain?.commandExpertise)))add(subOpts.Captain.commandExpertise,2);
 // Start with fixed grants, then let class and racial selections fill distinct
 // skills. Knowledge cleric expertise grants both proficiency and expertise.
 if(CLASS_TRAINING[primary])groups.unshift(group('class:'+primary,primary+' — class skills',CLASS_TRAINING[primary].count,CLASS_TRAINING[primary].pool));
 for(const cls of ['Bard','Rogue','Ranger'])if(cls!==primary&&levels[cls]>0)groups.push(group('class:'+cls,cls+' — multiclass skill',1,CLASS_TRAINING[cls].pool));
 const expertiseGroups=[];
 if(levels.Rogue>=1)expertiseGroups.push(group('rogueExpertise','Rogue — expertise',levels.Rogue>=3?4:2,SKILL_KEYS,2));
 if(levels.Bard>=2)expertiseGroups.push(group('bardExpertise','Bard — expertise',levels.Bard>=6?4:2,SKILL_KEYS,2));
 const result=[];
 for(const g of groups){
   // Knowledge domain can improve an already proficient skill.
   const options=g.options.filter(k=>g.rank===2?!expertise.has(k):!proficiency.has(k));
   const count=Math.min(g.count,options.length);
   const selected=unique((Array.isArray(draft?.picks?.[g.id])?draft.picks[g.id]:[]).map(normalizeSkillKey)).filter(k=>options.includes(k)).slice(0,count);
   picks[g.id]=selected;selected.forEach(k=>add(k,g.rank));
   result.push({...g,options,count,selected});
 }
 for(const g of expertiseGroups){
   const options=g.options.filter(k=>proficiency.has(k)&&!expertise.has(k));
   const count=Math.min(g.count,options.length);
   const selected=unique((Array.isArray(draft?.picks?.[g.id])?draft.picks[g.id]:[]).map(normalizeSkillKey)).filter(k=>options.includes(k)).slice(0,count);
   picks[g.id]=selected;selected.forEach(k=>add(k,2));result.push({...g,options,count,selected});
 }
 const saves=new Set(CLASS_TRAINING[primary]?.saves||[]);
 for(const feat of char.feats||[])if(featName(feat)==='Resilient'&&['str','dex','con','int','wis','cha'].includes(feat.ability))saves.add(feat.ability);
 return {groups:result,picks,proficiency:[...proficiency],expertise:[...expertise],saves:[...saves]};
}

export function reviewSkillTraining(char,draft){
 if(draft?.mode!=='trained')return {mode:draft?.mode==='pending'?'pending':'legacy',picks:draft?.picks||{}};
 return {mode:'trained',picks:skillTrainingPlan(char,draft).picks};
}
export function skillTrainingReviewNeeded(char) {
 const t=char.abilities?.skillTraining;
 if(t?.mode==='pending')return true;
 if(t?.mode!=='trained')return false;
 return skillTrainingPlan(char,t).groups.some(g=>g.selected.length<g.count);
}
export function checkProficiency(char,key,{save=false,ability}={}){
 const pb=profBonus(char.level||1);
 if(skillTrainingMode(char)!=='trained')return {bonus:pb,rank:1,label:'legacy'};
 const plan=skillTrainingPlan(char),k=normalizeSkillKey(key),levels=levelsFor(char);
 if(save){const yes=plan.saves.includes(ability||k);return {bonus:yes?pb:0,rank:yes?1:0,label:yes?'proficient':'untrained'};}
 if(plan.expertise.includes(k))return {bonus:pb*2,rank:2,label:'expertise'};
 if(plan.proficiency.includes(k))return {bonus:pb,rank:1,label:'proficient'};
 // Jack of All Trades affects ability checks, not saves or attacks.
 if(levels.Bard>=1)return {bonus:Math.floor(pb/2),rank:.5,label:'Jack of All Trades'};
 return {bonus:0,rank:0,label:'untrained'};
}
export function skillCheckProfile(char,key,{save=false,ability}={}){
 const k=normalizeSkillKey(key),a=ability||SKILL_LIST.find(s=>s.key===k)?.ability||k;
 const stats=effectiveStats(char.stats||{},char.slots||{},char.items||{});
 const p=checkProficiency(char,k,{save,ability:a});
 const legacy=skillTrainingMode(char)==='legacy';
 const db=allItems(char.items||{});
 const legacyGear=()=>Object.values(char.slots||{}).reduce((n,name)=>{const v=db[name]?.bonuses?.[k];return n+(typeof v==='number'?v:0);},0);
 const gear=legacy&&(save||!validSkill(k))?legacyGear():save?0:Object.entries(skillBonuses(char.slots||{},char.items||{})).filter(([name])=>normalizeSkillKey(name)===k).reduce((n,[,v])=>n+v,0);
 let feature=0;
 if(!save&&skillTrainingMode(char)==='trained'&&a==='cha'&&active(char,'Ranger','Fey Wanderer',3))feature+=statMod(stats.wis);
 const mod=statMod(stats[a]),total=mod+p.bonus+gear+feature;
 return {...p,ability:a,statValue:stats[a]||10,mod,gear,feature,total};
}
export function skillTrainingContext(char){
 if(skillTrainingMode(char)!=='trained')return '';
 const p=skillTrainingPlan(char),levels=levelsFor(char);
 return 'Skill training: proficient '+(p.proficiency.filter(k=>!p.expertise.includes(k)).join(', ')||'none')+'; expertise '+(p.expertise.join(', ')||'none')+'; saving throw proficiency '+(p.saves.join(', ')||'none')+(levels.Bard>=1?'; Jack of All Trades applied to untrained checks':'')+'. App ROLL results already include applicable training, equipped skill bonuses and automated Fey Wanderer Wisdom modifier; do not add them twice. Conditional grants and advantage remain DM-adjudicated.';
}
