// Independent, persistent subclass selections. Existing saves use the same
// abilities.subclassOptions map as Divine Soul and Circle of the Land.
export const GENIE_SPELLS = {
  Dao:{1:['Sanctuary'],2:['Spike Growth'],3:['Meld into Stone'],4:['Stone Shape'],5:['Wall of Stone']},
  Djinni:{1:['Thunderwave'],2:['Gust of Wind'],3:['Wind Wall'],4:['Greater Invisibility'],5:['Seeming']},
  Efreeti:{1:['Burning Hands'],2:['Scorching Ray'],3:['Fireball'],4:['Fire Shield'],5:['Flame Strike']},
  Marid:{1:['Fog Cloud'],2:['Blur'],3:['Sleet Storm'],4:['Control Water'],5:['Cone of Cold']},
};
const field=(key,label,values,magic=false)=>({key,label,values:[...new Set(values||[])],magic});
const elements=['Acid','Cold','Fire','Lightning','Poison'];
export function subclassChoiceFields(cls,sub,level,classes) {
  if(cls==='Warlock'&&sub==='The Genie'&&level>=1)return [field('genie','Genie kind',Object.keys(GENIE_SPELLS))];
  if(cls==='Cleric'&&sub==='Nature Domain'&&level>=1)return [field('natureCantrip','Druid cantrip',classes.Druid.cantrips,true),field('natureSkill','Nature skill',['Animal Handling','Nature','Survival'])];
  if(cls==='Cleric'&&sub==='Arcana Domain'&&level>=1)return [
    field('arcanaCantrip1','Wizard cantrip 1',classes.Wizard.cantrips,true),
    field('arcanaCantrip2','Wizard cantrip 2',classes.Wizard.cantrips,true),
    ...(level>=9?[6,7,8,9].map(tier=>field('arcaneMastery'+tier,'Arcane Mastery — tier '+tier,classes.Wizard.spells[tier],true)):[])
  ];
  if(cls==='Ranger'&&sub==='Drakewarden'&&level>=3)return [field('drakeElement','Drake essence',elements)];
  if(cls==='Ranger'&&sub==='Fey Wanderer'&&level>=3)return [field('feySkill','Otherworldly Glamour skill',['Deception','Performance','Persuasion'])];
  if(cls==='Magus'&&sub==='Runeblade'&&level>=3)return [field('runeElement','Runeblade element',['Acid','Cold','Fire','Lightning'])];
  if(cls==='Bard'&&sub==='College of Swords'&&level>=3)return [field('swordsStyle','College of Swords fighting style',['Dueling','Two-Weapon Fighting'])];
  if(cls==='Fighter'&&sub==='Arcane Archer'&&level>=3){const shots=['Banishing Arrow','Beguiling Arrow','Bursting Arrow','Enfeebling Arrow','Grasping Arrow','Piercing Arrow','Seeking Arrow','Shadow Arrow'];return Array.from({length:Math.min(6,2+Math.floor((level-3)/2))},(_,i)=>field('arcaneShot'+(i+1),'Arcane Shot '+(i+1),shots));}
  if(cls==='Monk'&&sub==='Way of the Kensei'&&level>=3)return [field('kenseiMelee','Kensei melee weapon',['Club','Dagger','Handaxe','Javelin','Light Hammer','Mace','Quarterstaff','Sickle','Spear','Battleaxe','Flail','Longsword','Morningstar','Rapier','Scimitar','Shortsword','Trident','War Pick','Warhammer','Whip']),field('kenseiRanged','Kensei ranged weapon',['Shortbow','Longbow','Light Crossbow','Sling','Dart','Hand Crossbow']),field('kenseiArt','Kensei art',['Calligraphy','Painting'])];
  if(cls==='Captain'&&level>=5)return [field('commandExpertise','Commanding Presence expertise',['Persuasion','Intimidation'])];
  return [];
}
export function validSubclassChoices(cls,sub,level,classes,options={}) {
  const fields=subclassChoiceFields(cls,sub,level,classes);
  const chosen={};
  const seenMagic=new Set();
  for(const f of fields){
    const value=options[f.key];
    if(!f.values.includes(value)||((f.magic||f.key.startsWith('arcaneShot'))&&seenMagic.has(value)))continue;
    chosen[f.key]=value;
    if(f.magic||f.key.startsWith('arcaneShot'))seenMagic.add(value);
  }
  return chosen;
}
