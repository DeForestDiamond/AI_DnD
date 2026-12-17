// Canonical skill catalogue and class training pools. Core classes use the
// 2014-style skill pools; expansion class pools are original app adaptations.
export const SKILL_LIST = [
  { key: 'athletics',      label: 'Athletics',       ability: 'str' },
  { key: 'acrobatics',     label: 'Acrobatics',      ability: 'dex' },
  { key: 'sleightofhand',  label: 'Sleight of Hand', ability: 'dex' },
  { key: 'stealth',        label: 'Stealth',         ability: 'dex' },
  { key: 'arcana',         label: 'Arcana',          ability: 'int' },
  { key: 'history',        label: 'History',         ability: 'int' },
  { key: 'investigation',  label: 'Investigation',   ability: 'int' },
  { key: 'nature',         label: 'Nature',          ability: 'int' },
  { key: 'religion',       label: 'Religion',        ability: 'int' },
  { key: 'animalhandling', label: 'Animal Handling', ability: 'wis' },
  { key: 'insight',        label: 'Insight',         ability: 'wis' },
  { key: 'medicine',       label: 'Medicine',        ability: 'wis' },
  { key: 'perception',     label: 'Perception',      ability: 'wis' },
  { key: 'survival',       label: 'Survival',        ability: 'wis' },
  { key: 'deception',      label: 'Deception',       ability: 'cha' },
  { key: 'intimidation',   label: 'Intimidation',    ability: 'cha' },
  { key: 'performance',    label: 'Performance',     ability: 'cha' },
  { key: 'persuasion',     label: 'Persuasion',      ability: 'cha' },
];

export const SKILL_ABILITY = {
  athletics:'str',
  acrobatics:'dex', stealth:'dex', sleight:'dex', sleightofhand:'dex', initiative:'dex',
  arcana:'int', history:'int', investigation:'int', nature:'int', religion:'int',
  animal:'wis', animalhandling:'wis', insight:'wis', medicine:'wis', perception:'wis', survival:'wis',
  deception:'cha', intimidation:'cha', performance:'cha', persuasion:'cha',
};
export const SKILL_KEYS=SKILL_LIST.map(s=>s.key);
const all=SKILL_KEYS.join(' ');
const rows={
 Artificer:[2,'arcana history investigation medicine nature perception sleightofhand','con int'],
 Barbarian:[2,'animalhandling athletics intimidation nature perception survival','str con'],
 Bard:[3,all,'dex cha'],
 Cleric:[2,'history insight medicine persuasion religion','wis cha'],
 Druid:[2,'arcana animalhandling insight medicine nature perception religion survival','int wis'],
 Fighter:[2,'acrobatics animalhandling athletics history insight intimidation perception survival','str con'],
 Monk:[2,'acrobatics athletics history insight religion stealth','str dex'],
 Paladin:[2,'athletics insight intimidation medicine persuasion religion','wis cha'],
 Ranger:[3,'animalhandling athletics insight investigation nature perception stealth survival','str dex'],
 Rogue:[4,'acrobatics athletics deception insight intimidation investigation perception performance persuasion sleightofhand stealth','dex int'],
 Sorcerer:[2,'arcana deception insight intimidation persuasion religion','con cha'],
 Warlock:[2,'arcana deception history intimidation investigation nature religion','wis cha'],
 Wizard:[2,'arcana history insight investigation medicine religion','int wis'],
 'Blood Hunter':[3,'acrobatics arcana athletics history insight investigation religion survival','dex int'],
 Illrigger:[2,'athletics deception insight intimidation persuasion religion','str cha'],
 'Monster Hunter':[3,'arcana athletics insight investigation nature perception religion survival','str wis'],
 Beastheart:[3,'animalhandling athletics insight nature perception survival','str wis'],
 Gunslinger:[2,'acrobatics athletics insight intimidation perception sleightofhand survival','dex wis'],
 Psion:[2,'arcana history insight investigation perception persuasion','int wis'],
 Talent:[2,'arcana deception insight investigation perception persuasion','int wis'],
 Apothecary:[2,'arcana investigation medicine nature perception survival','con int'],
 Witch:[2,'arcana deception insight medicine nature religion','wis cha'],
 Necromancer:[2,'arcana history investigation medicine religion intimidation','int wis'],
 Pugilist:[2,'acrobatics athletics intimidation perception sleightofhand survival','str con'],
 Magus:[2,'acrobatics arcana athletics history investigation perception','str int'],
 Warmage:[2,'arcana history insight investigation perception','con int'],
 Warden:[3,'animalhandling athletics insight nature perception survival','str con'],
 Captain:[3,'athletics history insight intimidation perception persuasion','str cha'],
 Investigator:[3,'arcana history insight investigation medicine perception religion stealth survival','dex int'],
 Binder:[2,'arcana deception history insight persuasion religion','wis cha'],
 Martyr:[2,'athletics insight medicine persuasion religion','con cha'],
 Craftsman:[2,'arcana athletics history investigation nature sleightofhand','con int'],
};
export const CLASS_TRAINING=Object.fromEntries(Object.entries(rows).map(([cls,[count,pool,saves]])=>[cls,{count,pool:pool.split(' '),saves:saves.split(' ')}]));
export const normalizeSkillKey=value=>{
 const k=String(value||'').toLowerCase().replace(/[^a-z]/g,'');
 return k==='sleight'?'sleightofhand':k==='animal'?'animalhandling':k;
};
