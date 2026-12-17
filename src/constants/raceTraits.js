// Unified playable race catalogue. Race entries retain unique legacy names for saves and prompt lookups.

const CATALOG = {
  'Human': {
    emoji:'👤', desc:'Adaptable and ambitious. +2 Strength, +1 Constitution.', bonus:{str:2,dex:0,con:1,int:0,wis:0,cha:0},
    traits: [
      { name: 'Extra Skill',         desc: 'Proficiency in one extra skill of your choice.', prompt:'Proficiency in one extra skill of your choice.' },
      { name: 'Bonus Feat',          desc: 'Gain one extra feat at level 1.', prompt:'One extra feat at level 1.' },
      { name: 'No Darkvision',       desc: 'Humans rely on light sources in the dark.', prompt:'No darkvision.' },
    ],
  },
  'Elf': {
    emoji:'🧝', desc:'Graceful and perceptive. +2 Dexterity, +1 Intelligence.', bonus:{str:0,dex:2,con:0,int:1,wis:0,cha:0},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if it were bright, and in darkness as if dim.' },
      { name: 'Keen Senses',         desc: 'Proficiency in Perception.' },
      { name: 'Fey Ancestry',        desc: 'Advantage on saves vs. charm. Immune to magical sleep.' },
      { name: 'Trance',              desc: 'Meditate for 4 hours instead of sleeping. Fully rested.' },
      { name: 'Weapon Training',     desc: 'Proficiency with longswords, shortswords, shortbows, longbows.' },
    ],
  },
  'Sun Elf': {
    emoji:'☀️', desc:'High elves of Faerûn known for ancient magical traditions, patience, and formidable arcane learning. Fey Ancestry, Darkvision, Keen Senses, and innate elven magic. +2 Dexterity, +1 Intelligence.', bonus:{str:0,dex:2,con:0,int:1,wis:0,cha:0}, family:'Elf', ancestry:'Sun Elf',
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if it were bright, and in darkness as if dim.' },
      { name: 'Keen Senses',         desc: 'Proficiency in Perception.' },
      { name: 'Fey Ancestry',        desc: 'Advantage on saves vs. charm. Immune to magical sleep.' },
      { name: 'Trance',              desc: 'Meditate for 4 hours instead of sleeping. Fully rested.' },
      { name: 'Cantrip',             desc: 'Know one wizard cantrip of your choice. Intelligence is your spellcasting ability for it.' },
      { name: 'Sun Elf Weapon Training', desc: 'Proficiency with longswords, shortswords, shortbows, and longbows.' },
    ],
  },
  'Moon Elf': {
    emoji:'🌙', desc:'The most widely traveled of Faerûn\'s high elves — curious, expressive, and comfortable among other peoples. Fey Ancestry, Darkvision, Keen Senses, and innate elven magic. +2 Dexterity, +1 Intelligence.', bonus:{str:0,dex:2,con:0,int:1,wis:0,cha:0}, family:'Elf', ancestry:'Moon Elf',
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if it were bright, and in darkness as if dim.' },
      { name: 'Keen Senses',         desc: 'Proficiency in Perception.' },
      { name: 'Fey Ancestry',        desc: 'Advantage on saves vs. charm. Immune to magical sleep.' },
      { name: 'Trance',              desc: 'Meditate for 4 hours instead of sleeping. Fully rested.' },
      { name: 'Cantrip',             desc: 'Know one wizard cantrip of your choice. Intelligence is your spellcasting ability for it.' },
      { name: 'Moon Elf Weapon Training', desc: 'Proficiency with longswords, shortswords, shortbows, and longbows.' },
    ],
  },
  'Eladrin': {
    emoji:'🍂', desc:'Feywild elves whose appearance reflects their chosen season. Their Fey Step carries them through space and gains a seasonal effect at level 3. +2 Dexterity, +1 Charisma.', bonus:{str:0,dex:2,con:0,int:0,wis:0,cha:1}, family:'Elf', ancestry:'Eladrin',
    traits: [
      { name: 'Darkvision', desc: 'Within 60 feet, treat dim light as bright and darkness as dim. In darkness you see shades of gray.' },
      { name: 'Keen Senses', desc: 'You are proficient in Perception.' },
      { name: 'Fey Ancestry', desc: 'You have advantage on saves against charm and are immune to magical sleep.' },
      { name: 'Trance and Seasons', desc: 'Meditate for four hours in place of sleep. Choose your starting season. You may keep or change it at the end of each long rest.' },
      { name: 'Fey Step', desc: 'Once per short or long rest, use a bonus action to teleport to a visible vacant space within 30 feet. From character level 3, apply the effect of your current season. Save DC = 8 + proficiency bonus + Charisma modifier.' },
      { name: 'Spring', desc: 'From level 3, you can send a willing creature you touch within 5 feet to your Fey Step destination while you stay behind.' },
      { name: 'Summer', desc: 'From level 3, after arriving, deal fire damage equal to your Charisma modifier (minimum 1) to each visible creature you choose within 5 feet.' },
      { name: 'Autumn', desc: 'From level 3, after arriving, choose up to two creatures you see within 10 feet. A failed Wisdom save charms the target for one minute, ending early if you or your companions damage it.' },
      { name: 'Winter', desc: 'From level 3, choose one creature you see within 5 feet of your departure point. A failed Wisdom save frightens it until your next turn ends.' },
    ],
  },
  'Dwarf': {
    emoji:'⛏️', desc:'Tough and resilient. +2 Constitution, +1 Strength.', bonus:{str:1,dex:0,con:2,int:0,wis:0,cha:0},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Dwarven Resilience',  desc: 'Advantage on poison saves. Resistance to poison damage.' },
      { name: 'Stonecunning',        desc: 'Expertise on History checks related to stonework.' },
      { name: 'Weapon Training',     desc: 'Proficiency with battleaxes, handaxes, throwing hammers, warhammers.' },
    ],
  },
  'Halfling': {
    emoji:'🍀', desc:'Lucky and nimble. +2 Dexterity, +1 Charisma.', bonus:{str:0,dex:2,con:0,int:0,wis:0,cha:1},
    traits: [
      { name: 'Lucky',               desc: 'Reroll any attack, ability, or save roll of 1. Must use the new result.' },
      { name: 'Brave',               desc: 'Advantage on saving throws vs. the frightened condition.' },
      { name: 'Nimbleness',          desc: 'Move through the space of any creature larger than you.' },
      { name: 'Small',               desc: 'About 3 feet tall. No darkvision.' },
    ],
  },
  'Kender': {
    emoji:'🪶', desc:'Fearless, intensely curious wanderers with a talent for slipping free of danger and getting into places they probably should not be. Brave, nimble, and irrepressibly social. +2 Dexterity, +1 Charisma.', bonus:{str:0,dex:2,con:0,int:0,wis:0,cha:1},
    traits: [
      { name: 'Fearless',            desc: 'Advantage on saving throws to avoid or end the frightened condition.' },
      { name: 'Kender Aptitude',      desc: 'Choose proficiency in one skill from Insight, Investigation, Sleight of Hand, Stealth, or Survival.' },
      { name: 'Taunt',               desc: 'Bonus action: provoke a creature within 60ft that can hear and understand you. On a failed Wisdom save, it has disadvantage on attacks against targets other than you until your next turn.' },
      { name: 'Small',               desc: 'Roughly halfling-sized, quick, nimble, and famously difficult to intimidate.' },
    ],
  },
  'Tiefling': {
    emoji:'😈', desc:'Infernal heritage — born with devil\'s blood. Darkvision, fire resistance, and natural dark magic. +2 Charisma, +1 Intelligence.', bonus:{str:0,dex:0,con:0,int:1,wis:0,cha:2},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Fire Resistance',     desc: 'Resistance to fire damage.' },
      { name: 'Thaumaturgy',         desc: 'Innate cantrip — minor magical effects (booming voice, flickering flames, etc.).' },
      { name: 'Hellish Rebuke',      desc: '1/day: reaction to being damaged — deal 2d10 fire damage to attacker.' },
      { name: 'Darkness',            desc: '1/day: create a 15ft sphere of magical darkness.' },
    ],
  },
  'Cambion': {
    emoji:'🦇', desc:'Winged offspring of a mortal and a fiend. Darkvision, fire resistance, and innate Alter Self. +2 Charisma, +1 Intelligence.', bonus:{str:0,dex:0,con:0,int:1,wis:0,cha:2},
    traits: [
      { name: 'Darkvision 60ft', desc: 'Within 60ft, see in dim light as if it were bright and in darkness as if it were dim.' },
      { name: 'Fiendish Wings', desc: 'Your wings grant a flying speed of 30ft while you wear light armor or no armor.' },
      { name: 'Fire Resistance', desc: 'You have resistance to fire damage.' },
      { name: 'Alter Self', desc: 'Once per long rest, cast Alter Self without a spell slot. Charisma is your spellcasting ability for it.' },
    ],
  },
  'Shadar-kai': {
    emoji:'🌑', desc:'Shadow-touched elves from the Shadowfell. Necrotic resistance, Blessing of the Raven Queen teleport, and supernatural calm. +2 Dexterity, +1 Wisdom.', bonus:{str:0,dex:2,con:0,int:0,wis:1,cha:0}, family:'Elf', ancestry:'Shadar-kai',
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Necrotic Resistance', desc: 'Resistance to necrotic damage.' },
      { name: 'Blessing of the Raven Queen', desc: '1/long rest: teleport up to 30ft as a bonus action. Briefly become incorporeal — resistance to all damage until start of next turn.' },
    ],
  },
  'Half-Elf': {
    emoji:'🧬', desc:'Born of two worlds — human ambition and elven grace. Darkvision, Fey Ancestry (charm resistance), and a free +1 to any two stats of your choice. +1 Charisma, +1 Dexterity, +1 Wisdom.', bonus:{str:0,dex:1,con:0,int:0,wis:1,cha:1},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Fey Ancestry',        desc: 'Advantage on saves vs. charm. Immune to magical sleep.' },
      { name: 'Skill Versatility',   desc: 'Proficiency in any two skills of your choice.' },
    ],
  },
  'Half-Orc': {
    emoji:'💪', desc:'Fierce and relentless. Relentless Endurance lets you survive a killing blow once per rest. Savage Attacks add an extra weapon die on crits. +2 Strength, +1 Constitution.', bonus:{str:2,dex:0,con:1,int:0,wis:0,cha:0},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Relentless Endurance', desc: '1/long rest: when reduced to 0 HP, drop to 1 HP instead.' },
      { name: 'Savage Attacks',      desc: 'On a critical hit with a melee weapon, add one extra weapon damage die.' },
    ],
  },
  'Gnome': {
    emoji:'🔬', desc:'Small but brilliant. Gnome Cunning grants advantage on all INT, WIS, and CHA saves vs. magic. Tinker proficiency. +2 Intelligence, +1 Constitution.', bonus:{str:0,dex:0,con:1,int:2,wis:0,cha:0},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Gnome Cunning',       desc: 'Advantage on ALL Intelligence, Wisdom, and Charisma saving throws vs. magic.' },
      { name: 'Tinker',              desc: 'Proficiency with artisan tools. Can craft small clockwork devices.' },
      { name: 'Small',               desc: '3 to 4 feet tall.' },
    ],
  },
  'Dragonborn': {
    emoji:'🐉', desc:'Draconic heritage runs through your veins. Choose a color — each grants a breath weapon and elemental resistance. Commanding presence. +2 Strength, +1 Charisma.', bonus:{str:2,dex:0,con:0,int:0,wis:0,cha:1},
    traits: [
      { name: 'Breath Weapon',       desc: '1/rest: 15ft cone or 30ft line of elemental damage. Dex save (DC 8 + CON mod + proficiency). Damage type matches your draconic color.' },
      { name: 'Elemental Resistance', desc: 'Resistance to the damage type of your breath weapon.' },
      { name: 'Draconic Appearance', desc: 'Scales, clawed hands, and reptilian features. Commanding presence.' },
    ],
  },
  'Aasimar': {
    emoji:'😇', desc:'Celestial lineage — touched by divine light. Healing Hands, Darkvision, and Radiant Soul form that adds radiant damage and grants flight. +2 Charisma, +1 Wisdom.', bonus:{str:0,dex:0,con:0,int:0,wis:1,cha:2},
    traits: [
      { name: 'Darkvision 60ft',     desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Healing Hands',       desc: '1/long rest: touch a creature to heal HP equal to your level.' },
      { name: 'Light Cantrip',       desc: 'Innate Light cantrip — no spell slot required.' },
      { name: 'Radiant Soul',        desc: '1/long rest: wings sprout for 1 minute. Fly speed 30ft. Add radiant damage equal to your level to one attack per turn.' },
    ],
  },
  'Githyanki': {
    emoji:'⚔️', desc:'Astral warriors bred to hunt mind flayers. Psionic abilities, martial training, and Astral Knowledge for situational expertise. Proud and ruthless. +2 Strength, +1 Intelligence.', bonus:{str:2,dex:0,con:0,int:1,wis:0,cha:0},
    traits: [
      { name: 'Astral Knowledge',    desc: '1/long rest: gain proficiency in any one skill until next rest.' },
      { name: 'Martial Prodigy',     desc: 'Proficiency with light armor, medium armor, shortswords, longswords, greatswords.' },
      { name: 'Mage Hand',           desc: 'Innate Mage Hand cantrip — psionically conjure a spectral hand.' },
      { name: 'Jump (Psionic)',       desc: '1/day at level 3: triple jump distance for 1 minute.' },
      { name: 'Misty Step (Psionic)', desc: '1/day at level 5: teleport up to 30ft to an unoccupied space you can see.' },
    ],
  },
  'Astral Elf': {
    emoji:'✨', desc:'Elves who dwelt on the Astral Plane near their gods, their souls touched by divine light. Astral Fire cantrip, Fey Ancestry, Starlight Step teleport, and Astral Trance for shifting proficiencies. +2 Dexterity, +1 Wisdom.', bonus:{str:0,dex:2,con:0,int:0,wis:1,cha:0}, family:'Elf', ancestry:'Astral Elf',
    traits: [
      { name: 'Astral Fire',      desc: 'Innate cantrip — choose Dancing Lights, Light, or Sacred Flame (Int, Wis, or Cha based).' },
      { name: 'Darkvision 60ft',  desc: 'See in dim light as if bright, darkness as if dim.' },
      { name: 'Fey Ancestry',     desc: 'Advantage on saves vs. charm. Magic cannot put you to sleep.' },
      { name: 'Keen Senses',      desc: 'Proficiency in one of Perception, Insight, Investigation, or Survival.' },
      { name: 'Starlight Step',   desc: 'Bonus action: teleport up to 30ft to a space you can see. Proficiency-bonus times per long rest.' },
      { name: 'Astral Trance',    desc: 'Meditate 4 hours instead of sleeping. Each long rest, gain two chosen proficiencies (skills, tools, or weapons).' },
    ],
  },
  'Reborn': {
    emoji:'🪦', desc:'Those who died and yet still live, carrying memories from a past life. Deathless Nature (no need to eat, drink, or breathe; advantage on death saves) and Knowledge from a Past Life. +2 Constitution, +1 Intelligence.', bonus:{str:0,dex:0,con:2,int:1,wis:0,cha:0},
    traits: [
      { name: 'Ancestral Legacy',           desc: 'Keep skill or tool proficiencies from the race you were before, or gain two new ones.' },
      { name: 'Deathless Nature',           desc: 'No need to eat, drink, breathe, or sleep. Advantage on death saves and saves vs. disease and poison; resistance to poison damage.' },
      { name: 'Knowledge from a Past Life', desc: 'Add 1d6 to an ability check for a skill you lack. Proficiency-bonus times per long rest.' },
    ],
  },
  'Kalashtar': {
    emoji:'🌙', desc:'A compound people born of humanity bonded with renegade spirits from the plane of dreams. Dual Mind, psychic resistance, telepathic Mind Link, and immunity to dream magic. +2 Wisdom, +1 Charisma.', bonus:{str:0,dex:0,con:0,int:0,wis:2,cha:1},
    traits: [
      { name: 'Dual Mind',           desc: 'Advantage on all Wisdom saving throws.' },
      { name: 'Mental Discipline',   desc: 'Resistance to psychic damage.' },
      { name: 'Mind Link',           desc: 'Speak telepathically to any creature you can see (range scales with level). Can let one creature reply telepathically.' },
      { name: 'Severed from Dreams', desc: 'Immune to magic that affects dreams or causes magical sleep. You do not dream and rest in a wakeful trance.' },
    ],
  },
  'Dhampir': {
    emoji:'🧛', desc:'Living people cursed with vampiric hunger and prowess. Darkvision, Spider Climb, a life-draining Vampiric Bite, and a trace of undeath. +2 Dexterity, +1 Constitution.', bonus:{str:0,dex:2,con:1,int:0,wis:0,cha:0},
    traits: [
      { name: 'Darkvision',     desc: 'See in dim light as if bright, darkness as if dim — out to 120ft.' },
      { name: 'Spider Climb',   desc: 'Climb difficult surfaces, including ceilings, without a check. Climb speed equal to your walking speed (higher levels).' },
      { name: 'Trace of Undeath', desc: 'Touched by undeath — you need only half the food and sleep of the living, and read as faintly undead to some magic.' },
      { name: 'Vampiric Bite',  desc: 'A Constitution-based bite that damages a creature and lets you regain hit points or empower your next roll.' },
    ],
  },
  'Warforged': {
    emoji:'🤖', desc:'Living constructs built for war and capable of becoming far more than their original purpose. Constructed Resilience, tireless sentry-like rest, and integrated armor make them exceptionally durable. +2 Constitution, +1 Strength.', bonus:{str:1,dex:0,con:2,int:0,wis:0,cha:0},
    traits: [
      { name: 'Constructed Resilience', desc: 'Advantage on saves against poison, resistance to poison damage, immunity to disease, and no need to eat, drink, or breathe.' },
      { name: 'Sentry’s Rest',          desc: 'When taking a long rest, remain motionless and inactive for 6 hours while staying conscious and aware of your surroundings.' },
      { name: 'Integrated Protection',  desc: 'Your body incorporates protective plating. Gain +1 AC, and armor you wear integrates into your frame and cannot be removed against your will while you live.' },
      { name: 'Specialized Design',     desc: 'Gain proficiency in one skill and one tool of your choice.' },
    ],
  },
  "Gold Dwarf": {
    emoji:"⛏️", desc:"Sturdy southern dwarves.",
    bonus:{"str":0,"dex":0,"con":2,"int":0,"wis":1,"cha":0},
    family:"Dwarf", ancestry:"Gold Dwarf",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Dwarven Resilience","desc":"Advantage on saves against poison and resistance to poison damage."},
      {"name":"Stonecunning","desc":"Double proficiency on History checks about stonework."},
      {"name":"Weapon Training","desc":"Proficiency with battleaxes, handaxes, light hammers and warhammers."},
      {"name":"Dwarven Toughness","desc":"Maximum HP increases by 1 per character level."},
    ],
  },
  "Shield Dwarf": {
    emoji:"⛏️", desc:"Northern mountain dwarves.",
    bonus:{"str":2,"dex":0,"con":2,"int":0,"wis":0,"cha":0},
    family:"Dwarf", ancestry:"Shield Dwarf",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Dwarven Resilience","desc":"Advantage on saves against poison and resistance to poison damage."},
      {"name":"Stonecunning","desc":"Double proficiency on History checks about stonework."},
      {"name":"Weapon Training","desc":"Proficiency with battleaxes, handaxes, light hammers and warhammers."},
      {"name":"Armor Training","desc":"Proficient with light and medium armor."},
    ],
  },
  "Duergar": {
    emoji:"⛏️", desc:"Deep-dwelling gray dwarves.",
    bonus:{"str":1,"dex":0,"con":2,"int":0,"wis":0,"cha":0},
    family:"Dwarf", ancestry:"Duergar",
    traits: [
      {"name":"Superior Darkvision","desc":"Darkvision 120 ft."},
      {"name":"Dwarven Resilience","desc":"Resist poison damage and have advantage against poison."},
      {"name":"Psionic Fortitude","desc":"Advantage against charm and stun."},
      {"name":"Duergar Magic","desc":"At level 3, Enlarge/Reduce (enlarge only); at level 5, Invisibility on self. Each once per long rest; Int, Wis or Cha."},
    ],
  },
  "High Elf": {
    emoji:"🧝", desc:"Elves with an arcane tradition.",
    bonus:{"str":0,"dex":2,"con":0,"int":1,"wis":0,"cha":0},
    family:"Elf", ancestry:"High Elf",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Keen Senses","desc":"Perception proficiency."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Trance","desc":"Meditate four hours instead of sleeping."},
      {"name":"High Elf Magic","desc":"One wizard cantrip using Intelligence."},
      {"name":"Weapon Training","desc":"Proficiency with longsword, shortsword, shortbow and longbow."},
    ],
  },
  "Wood Elf": {
    emoji:"🌿", desc:"Forest elves with exceptional mobility.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    family:"Elf", ancestry:"Wood Elf",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Keen Senses","desc":"Perception proficiency."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Trance","desc":"Meditate four hours instead of sleeping."},
      {"name":"Fleet of Foot","desc":"35 ft walking speed."},
      {"name":"Mask of the Wild","desc":"May hide in light natural obscurement."},
      {"name":"Weapon Training","desc":"Proficiency with longsword, shortsword, shortbow and longbow."},
    ],
  },
  "Drow": {
    emoji:"🌑", desc:"Elves of the Underdark.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    family:"Elf", ancestry:"Drow",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Keen Senses","desc":"Perception proficiency."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Trance","desc":"Meditate four hours instead of sleeping."},
      {"name":"Superior Darkvision","desc":"120 ft darkvision replaces 60 ft."},
      {"name":"Sunlight Sensitivity","desc":"Disadvantage on attacks and sight-based Perception when you or the target is in direct sunlight."},
      {"name":"Drow Magic","desc":"Dancing Lights; at level 3 Faerie Fire and at level 5 Darkness, each once per long rest using Charisma."},
      {"name":"Weapon Training","desc":"Rapier, shortsword and hand crossbow proficiency."},
    ],
  },
  "Sea Elf": {
    emoji:"🌊", desc:"Elves adapted to the sea.",
    bonus:{"str":0,"dex":2,"con":1,"int":0,"wis":0,"cha":0},
    family:"Elf", ancestry:"Sea Elf",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Keen Senses","desc":"Perception proficiency."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Trance","desc":"Meditate four hours instead of sleeping."},
      {"name":"Amphibious","desc":"Breathe air and water."},
      {"name":"Child of the Sea","desc":"Swim speed equals walking speed; resistance to cold damage."},
      {"name":"Friend of the Sea","desc":"Communicate simple ideas to beasts with a swimming speed."},
    ],
  },
  "Forest Gnome": {
    emoji:"🌲", desc:"Woodland illusionists.",
    bonus:{"str":0,"dex":1,"con":0,"int":2,"wis":0,"cha":0},
    family:"Gnome", ancestry:"Forest Gnome",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Gnome Cunning","desc":"Advantage on Intelligence, Wisdom and Charisma saves against magic."},
      {"name":"Small","desc":"Small size; walking speed 25 ft."},
      {"name":"Natural Illusionist","desc":"Minor Illusion cantrip using Intelligence."},
      {"name":"Speak with Small Beasts","desc":"Communicate simple ideas to Small or smaller beasts."},
    ],
  },
  "Rock Gnome": {
    emoji:"⚙️", desc:"Inventive artisans.",
    bonus:{"str":0,"dex":0,"con":1,"int":2,"wis":0,"cha":0},
    family:"Gnome", ancestry:"Rock Gnome",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Gnome Cunning","desc":"Advantage on Intelligence, Wisdom and Charisma saves against magic."},
      {"name":"Small","desc":"Small size; walking speed 25 ft."},
      {"name":"Artificer's Lore","desc":"Double proficiency on History checks about magic items, alchemy and technology."},
      {"name":"Tinker","desc":"Tinker's tools proficiency; build tiny clockwork devices."},
    ],
  },
  "Deep Gnome": {
    emoji:"💎", desc:"Svirfneblin of the Underdark.",
    bonus:{"str":0,"dex":1,"con":0,"int":2,"wis":0,"cha":0},
    family:"Gnome", ancestry:"Deep Gnome",
    traits: [
      {"name":"Superior Darkvision","desc":"120 ft darkvision."},
      {"name":"Gnomish Magic Resistance","desc":"Advantage on Intelligence, Wisdom and Charisma saves against spells."},
      {"name":"Svirfneblin Camouflage","desc":"Advantage on Dexterity (Stealth) checks, proficiency bonus times per long rest."},
      {"name":"Gift of the Svirfneblin","desc":"Disguise Self at level 3 and Nondetection at level 5, each once per long rest; Int, Wis or Cha."},
    ],
  },
  "Lightfoot Halfling": {
    emoji:"🍀", desc:"Sociable, nimble wanderers.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    family:"Halfling", ancestry:"Lightfoot Halfling",
    traits: [
      {"name":"Lucky","desc":"Reroll a natural 1 on an attack, check or save."},
      {"name":"Brave","desc":"Advantage on saves against fear."},
      {"name":"Nimbleness","desc":"Move through spaces of larger creatures."},
      {"name":"Small","desc":"Small size; 25 ft walking speed."},
      {"name":"Naturally Stealthy","desc":"May hide behind a creature at least one size larger."},
    ],
  },
  "Stout Halfling": {
    emoji:"🍀", desc:"Hardy halflings.",
    bonus:{"str":0,"dex":2,"con":1,"int":0,"wis":0,"cha":0},
    family:"Halfling", ancestry:"Stout Halfling",
    traits: [
      {"name":"Lucky","desc":"Reroll a natural 1 on an attack, check or save."},
      {"name":"Brave","desc":"Advantage on saves against fear."},
      {"name":"Nimbleness","desc":"Move through spaces of larger creatures."},
      {"name":"Small","desc":"Small size; 25 ft walking speed."},
      {"name":"Stout Resilience","desc":"Resistance to poison and advantage on poison saves."},
    ],
  },
  "Ghostwise Halfling": {
    emoji:"🍀", desc:"Secluded halflings with telepathy.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    family:"Halfling", ancestry:"Ghostwise Halfling",
    traits: [
      {"name":"Lucky","desc":"Reroll a natural 1 on an attack, check or save."},
      {"name":"Brave","desc":"Advantage on saves against fear."},
      {"name":"Nimbleness","desc":"Move through spaces of larger creatures."},
      {"name":"Small","desc":"Small size; 25 ft walking speed."},
      {"name":"Silent Speech","desc":"Speak telepathically to one creature within 30 ft that shares a language."},
    ],
  },
  "Protector Aasimar": {
    emoji:"😇", desc:"Celestial lineage with a distinctive transformation.",
    bonus:{"str":0,"dex":0,"con":0,"int":0,"wis":1,"cha":2},
    family:"Aasimar", ancestry:"Protector Aasimar",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Celestial Resistance","desc":"Resistance to radiant and necrotic damage."},
      {"name":"Healing Hands","desc":"Once per long rest, touch to heal HP equal to character level."},
      {"name":"Light","desc":"Light cantrip using Charisma."},
      {"name":"Radiant Soul","desc":"From level 3, once per long rest transform for 1 minute; fly 30 ft and add radiant damage equal to level once per turn."},
    ],
  },
  "Scourge Aasimar": {
    emoji:"😇", desc:"Celestial lineage with a distinctive transformation.",
    bonus:{"str":0,"dex":0,"con":1,"int":0,"wis":0,"cha":2},
    family:"Aasimar", ancestry:"Scourge Aasimar",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Celestial Resistance","desc":"Resistance to radiant and necrotic damage."},
      {"name":"Healing Hands","desc":"Once per long rest, touch to heal HP equal to character level."},
      {"name":"Light","desc":"Light cantrip using Charisma."},
      {"name":"Radiant Consumption","desc":"From level 3, once per long rest for 1 minute shed bright light; at end of turns you and creatures within 10 ft take radiant damage equal to half level (round up); add radiant damage equal to level once per turn."},
    ],
  },
  "Fallen Aasimar": {
    emoji:"😇", desc:"Celestial lineage with a distinctive transformation.",
    bonus:{"str":1,"dex":0,"con":0,"int":0,"wis":0,"cha":2},
    family:"Aasimar", ancestry:"Fallen Aasimar",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Celestial Resistance","desc":"Resistance to radiant and necrotic damage."},
      {"name":"Healing Hands","desc":"Once per long rest, touch to heal HP equal to character level."},
      {"name":"Light","desc":"Light cantrip using Charisma."},
      {"name":"Necrotic Shroud","desc":"From level 3, once per long rest transform for 1 minute; nearby creatures within 10 ft make Charisma saves or are frightened until end of next turn; add necrotic damage equal to level once per turn."},
    ],
  },
  "Infernal Tiefling": {
    emoji:"😈", desc:"Fiendish ancestry.",
    bonus:{"str":0,"dex":0,"con":0,"int":1,"wis":0,"cha":2},
    family:"Tiefling", ancestry:"Infernal",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fiendish Resistance","desc":"Resistance to fire damage."},
      {"name":"Thaumaturgy","desc":"Fire Bolt cantrip; at level 3 Hellish Rebuke and level 5 Darkness, each once per long rest. Thaumaturgy also known."},
    ],
  },
  "Abyssal Tiefling": {
    emoji:"😈", desc:"Fiendish ancestry.",
    bonus:{"str":0,"dex":0,"con":0,"int":1,"wis":0,"cha":2},
    family:"Tiefling", ancestry:"Abyssal",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fiendish Resistance","desc":"Resistance to poison damage."},
      {"name":"Abyssal Legacy","desc":"Poison Spray; at level 3 Ray of Sickness and level 5 Hold Person, each once per long rest. Thaumaturgy also known."},
    ],
  },
  "Chthonic Tiefling": {
    emoji:"😈", desc:"Fiendish ancestry.",
    bonus:{"str":0,"dex":0,"con":0,"int":1,"wis":0,"cha":2},
    family:"Tiefling", ancestry:"Chthonic",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fiendish Resistance","desc":"Resistance to necrotic damage."},
      {"name":"Chthonic Legacy","desc":"Chill Touch; at level 3 False Life and level 5 Ray of Enfeeblement, each once per long rest. Thaumaturgy also known."},
    ],
  },
  "Cloud Goliath": {
    emoji:"🗻", desc:"Goliath descended from cloud giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Cloud",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Cloud's Jaunt","desc":"Bonus action teleport up to 30 ft to a visible unoccupied space."},
    ],
  },
  "Fire Goliath": {
    emoji:"🗻", desc:"Goliath descended from fire giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Fire",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Fire's Burn","desc":"On a damaging hit, add 1d10 fire damage."},
    ],
  },
  "Frost Goliath": {
    emoji:"🗻", desc:"Goliath descended from frost giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Frost",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Frost's Chill","desc":"On a damaging hit, add 1d6 cold damage and reduce target speed by 10 ft until start of next turn."},
    ],
  },
  "Hill Goliath": {
    emoji:"🗻", desc:"Goliath descended from hill giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Hill",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Hill's Tumble","desc":"On a damaging hit against a Large or smaller creature, knock it prone."},
    ],
  },
  "Stone Goliath": {
    emoji:"🗻", desc:"Goliath descended from stone giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Stone",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Stone's Endurance","desc":"Reaction when taking damage: reduce it by 1d12 + Constitution modifier."},
    ],
  },
  "Storm Goliath": {
    emoji:"🗻", desc:"Goliath descended from storm giants.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    family:"Goliath", ancestry:"Storm",
    traits: [
      {"name":"Powerful Build","desc":"Advantage on checks to end grappled; count as one size larger for carrying capacity."},
      {"name":"Large Form","desc":"From level 5, bonus action become Large if room permits for 10 minutes; advantage on Strength checks and +10 ft speed, once per long rest."},
      {"name":"Giant Ancestry","desc":"Use the selected giant gift proficiency bonus times per long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
      {"name":"Storm's Thunder","desc":"Reaction when damaged by a creature within 60 ft: deal 1d8 thunder damage to it."},
    ],
  },
  "Air Genasi": {
    emoji:"🌪️", desc:"Elemental ancestry.",
    bonus:{"str":0,"dex":1,"con":2,"int":0,"wis":0,"cha":0},
    family:"Genasi", ancestry:"Air",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Unending Breath","desc":"Hold breath indefinitely while conscious."},
      {"name":"Lightning Resistance","desc":"Resist lightning damage."},
      {"name":"Mingle with the Wind","desc":"Shocking Grasp; Feather Fall at level 3; Levitate at level 5. Leveled spells once per long rest, Int/Wis/Cha."},
    ],
  },
  "Earth Genasi": {
    emoji:"🌪️", desc:"Elemental ancestry.",
    bonus:{"str":1,"dex":0,"con":2,"int":0,"wis":0,"cha":0},
    family:"Genasi", ancestry:"Earth",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Earth Walk","desc":"Ignore difficult terrain when moving on the ground or floor."},
      {"name":"Merge with Stone","desc":"Blade Ward (also bonus action proficiency bonus times per long rest); Pass without Trace at level 5 once per long rest."},
    ],
  },
  "Fire Genasi": {
    emoji:"🌪️", desc:"Elemental ancestry.",
    bonus:{"str":0,"dex":0,"con":2,"int":1,"wis":0,"cha":0},
    family:"Genasi", ancestry:"Fire",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fire Resistance","desc":"Resist fire damage."},
      {"name":"Reach to the Blaze","desc":"Produce Flame; Burning Hands at level 3; Flame Blade at level 5. Leveled spells once per long rest."},
    ],
  },
  "Water Genasi": {
    emoji:"🌪️", desc:"Elemental ancestry.",
    bonus:{"str":0,"dex":0,"con":2,"int":0,"wis":1,"cha":0},
    family:"Genasi", ancestry:"Water",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Amphibious","desc":"Breathe air and water."},
      {"name":"Acid Resistance","desc":"Resist acid damage."},
      {"name":"Call to the Wave","desc":"Swim speed equals walking speed; Acid Splash, Create or Destroy Water at level 3, Water Walk at level 5. Leveled spells once per long rest."},
    ],
  },
  "Black Dragonborn": {
    emoji:"🐉", desc:"Chromatic dragon ancestry; acid affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Chromatic — Black",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing acid damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 30 ft line, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to acid damage."},
      {"name":"Chromatic Warding","desc":"From level 5, action to gain immunity to your ancestral damage for 1 minute, once per long rest."},
    ],
  },
  "Blue Dragonborn": {
    emoji:"🐉", desc:"Chromatic dragon ancestry; lightning affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Chromatic — Blue",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing lightning damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 30 ft line, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to lightning damage."},
      {"name":"Chromatic Warding","desc":"From level 5, action to gain immunity to your ancestral damage for 1 minute, once per long rest."},
    ],
  },
  "Green Dragonborn": {
    emoji:"🐉", desc:"Chromatic dragon ancestry; poison affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Chromatic — Green",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing poison damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 30 ft line, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to poison damage."},
      {"name":"Chromatic Warding","desc":"From level 5, action to gain immunity to your ancestral damage for 1 minute, once per long rest."},
    ],
  },
  "Red Dragonborn": {
    emoji:"🐉", desc:"Chromatic dragon ancestry; fire affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Chromatic — Red",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing fire damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 30 ft line, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to fire damage."},
      {"name":"Chromatic Warding","desc":"From level 5, action to gain immunity to your ancestral damage for 1 minute, once per long rest."},
    ],
  },
  "White Dragonborn": {
    emoji:"🐉", desc:"Chromatic dragon ancestry; cold affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Chromatic — White",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing cold damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 30 ft line, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to cold damage."},
      {"name":"Chromatic Warding","desc":"From level 5, action to gain immunity to your ancestral damage for 1 minute, once per long rest."},
    ],
  },
  "Brass Dragonborn": {
    emoji:"🐉", desc:"Metallic dragon ancestry; fire affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Metallic — Brass",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing fire damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to fire damage."},
      {"name":"Metallic Breath Weapon","desc":"From level 5, once per long rest replace an attack with a 15 ft cone of incapacitating or repelling breath (Con or Str save)."},
    ],
  },
  "Bronze Dragonborn": {
    emoji:"🐉", desc:"Metallic dragon ancestry; lightning affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Metallic — Bronze",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing lightning damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to lightning damage."},
      {"name":"Metallic Breath Weapon","desc":"From level 5, once per long rest replace an attack with a 15 ft cone of incapacitating or repelling breath (Con or Str save)."},
    ],
  },
  "Copper Dragonborn": {
    emoji:"🐉", desc:"Metallic dragon ancestry; acid affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Metallic — Copper",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing acid damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to acid damage."},
      {"name":"Metallic Breath Weapon","desc":"From level 5, once per long rest replace an attack with a 15 ft cone of incapacitating or repelling breath (Con or Str save)."},
    ],
  },
  "Gold Dragonborn": {
    emoji:"🐉", desc:"Metallic dragon ancestry; fire affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Metallic — Gold",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing fire damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to fire damage."},
      {"name":"Metallic Breath Weapon","desc":"From level 5, once per long rest replace an attack with a 15 ft cone of incapacitating or repelling breath (Con or Str save)."},
    ],
  },
  "Silver Dragonborn": {
    emoji:"🐉", desc:"Metallic dragon ancestry; cold affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Metallic — Silver",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing cold damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to cold damage."},
      {"name":"Metallic Breath Weapon","desc":"From level 5, once per long rest replace an attack with a 15 ft cone of incapacitating or repelling breath (Con or Str save)."},
    ],
  },
  "Amethyst Dragonborn": {
    emoji:"🐉", desc:"Gem dragon ancestry; force affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Gem — Amethyst",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing force damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to force damage."},
      {"name":"Psionic Mind","desc":"Telepathically speak to a creature within 30 ft."},
      {"name":"Gem Flight","desc":"From level 5, bonus action gain spectral wings and flying speed equal to walking speed for 1 minute, once per long rest."},
    ],
  },
  "Crystal Dragonborn": {
    emoji:"🐉", desc:"Gem dragon ancestry; radiant affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Gem — Crystal",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing radiant damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to radiant damage."},
      {"name":"Psionic Mind","desc":"Telepathically speak to a creature within 30 ft."},
      {"name":"Gem Flight","desc":"From level 5, bonus action gain spectral wings and flying speed equal to walking speed for 1 minute, once per long rest."},
    ],
  },
  "Emerald Dragonborn": {
    emoji:"🐉", desc:"Gem dragon ancestry; psychic affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Gem — Emerald",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing psychic damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to psychic damage."},
      {"name":"Psionic Mind","desc":"Telepathically speak to a creature within 30 ft."},
      {"name":"Gem Flight","desc":"From level 5, bonus action gain spectral wings and flying speed equal to walking speed for 1 minute, once per long rest."},
    ],
  },
  "Sapphire Dragonborn": {
    emoji:"🐉", desc:"Gem dragon ancestry; thunder affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Gem — Sapphire",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing thunder damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to thunder damage."},
      {"name":"Psionic Mind","desc":"Telepathically speak to a creature within 30 ft."},
      {"name":"Gem Flight","desc":"From level 5, bonus action gain spectral wings and flying speed equal to walking speed for 1 minute, once per long rest."},
    ],
  },
  "Topaz Dragonborn": {
    emoji:"🐉", desc:"Gem dragon ancestry; necrotic affinity.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":0,"cha":1},
    family:"Dragonborn", ancestry:"Gem — Topaz",
    traits: [
      {"name":"Breath Weapon","desc":"Replace one attack with a breath weapon dealing necrotic damage; save DC 8 + Con modifier + proficiency bonus; 1d10 at level 1, +1d10 at levels 5, 11 and 17; proficiency bonus uses per long rest. 15 ft cone, Dexterity save."},
      {"name":"Damage Resistance","desc":"Resistance to necrotic damage."},
      {"name":"Psionic Mind","desc":"Telepathically speak to a creature within 30 ft."},
      {"name":"Gem Flight","desc":"From level 5, bonus action gain spectral wings and flying speed equal to walking speed for 1 minute, once per long rest."},
    ],
  },
  "Orc": {
    emoji:"💪", desc:"Powerful, enduring people.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Adrenaline Rush","desc":"Bonus action Dash and gain temporary HP equal to proficiency bonus; proficiency bonus uses per short or long rest."},
      {"name":"Relentless Endurance","desc":"Once per long rest drop to 1 HP instead of 0 if not killed outright."},
    ],
  },
  "Tabaxi": {
    emoji:"🐈", desc:"Agile feline wanderers.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Feline Agility","desc":"Double movement speed for one turn; recharge by moving 0 ft on a turn."},
      {"name":"Cat's Claws","desc":"Climb speed equals walking speed; claws deal 1d6 + Str slashing."},
      {"name":"Cat's Talent","desc":"Perception and Stealth proficiency."},
    ],
  },
  "Firbolg": {
    emoji:"🌳", desc:"Giant-kin guardians of nature.",
    bonus:{"str":1,"dex":0,"con":0,"int":0,"wis":2,"cha":0},
    traits: [
      {"name":"Firbolg Magic","desc":"Detect Magic and Disguise Self, each once per long rest; Int, Wis or Cha."},
      {"name":"Hidden Step","desc":"Bonus action turn invisible until next turn or until attacking, dealing damage or forcing a save; proficiency bonus uses per long rest."},
      {"name":"Powerful Build","desc":"Count as one size larger for carrying."},
      {"name":"Speech of Beast and Leaf","desc":"Communicate simple ideas to beasts and plants; advantage on Charisma checks to influence them."},
    ],
  },
  "Kenku": {
    emoji:"🐦", desc:"Clever corvid mimics.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Mimicry","desc":"Copy sounds accurately; Insight check against DC 8 + proficiency + Cha detects imitation."},
      {"name":"Expert Duplication","desc":"Advantage on checks to produce exact copies."},
      {"name":"Kenku Recall","desc":"Two skill proficiencies; advantage on a proficient skill check proficiency bonus times per long rest."},
    ],
  },
  "Lizardfolk": {
    emoji:"🦎", desc:"Reptilian survivors.",
    bonus:{"str":0,"dex":0,"con":2,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Bite","desc":"1d6 + Str piercing unarmed strike."},
      {"name":"Hold Breath","desc":"Hold breath for 15 minutes."},
      {"name":"Natural Armor","desc":"Unarmored AC 13 + Dex modifier."},
      {"name":"Hungry Jaws","desc":"Bonus action bite; on hit gain temporary HP equal to proficiency bonus; proficiency bonus uses per long rest."},
      {"name":"Nature's Intuition","desc":"Two proficiencies from Animal Handling, Medicine, Nature, Perception, Stealth or Survival."},
      {"name":"Swimming","desc":"Swim speed equals walking speed."},
    ],
  },
  "Goblin": {
    emoji:"👺", desc:"Small and cunning goblinoids.",
    bonus:{"str":0,"dex":2,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Nimble Escape","desc":"Bonus action Disengage or Hide."},
      {"name":"Fury of the Small","desc":"On damaging a larger creature add proficiency bonus damage; proficiency bonus uses per long rest, once per turn."},
    ],
  },
  "Hobgoblin": {
    emoji:"🛡️", desc:"Martial fey-descended goblinoids.",
    bonus:{"str":0,"dex":0,"con":2,"int":1,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Fey Gift","desc":"Bonus action Help proficiency bonus times per long rest; at level 3 choose hospitality, passage or spite."},
      {"name":"Fortune from the Many","desc":"After a failed attack, save or check add nearby visible allies (max +3); proficiency bonus uses per long rest."},
    ],
  },
  "Bugbear": {
    emoji:"🐻", desc:"Long-limbed ambushers.",
    bonus:{"str":2,"dex":1,"con":0,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Long-Limbed","desc":"Extra 5 ft reach for melee attacks on your turn."},
      {"name":"Surprise Attack","desc":"Extra 2d6 damage when hitting a creature that has not yet taken a turn in combat."},
      {"name":"Sneaky","desc":"Stealth proficiency; squeeze through Small spaces."},
      {"name":"Powerful Build","desc":"Count as one size larger for carrying."},
    ],
  },
  "Kobold": {
    emoji:"🐲", desc:"Small draconic folk.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Draconic Cry","desc":"Bonus action grant allies and yourself advantage on attacks against enemies within 10 ft that hear you, until start of next turn; proficiency bonus uses per long rest."},
      {"name":"Kobold Legacy","desc":"Choose a skill proficiency, advantage against fear, or one sorcerer cantrip."},
    ],
  },
  "Tortle": {
    emoji:"🐢", desc:"Shelled wanderers.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Natural Armor","desc":"Base AC 17, no Dex modifier or worn armor; shield allowed."},
      {"name":"Shell Defense","desc":"Action withdraw: +4 AC and advantage on Str/Con saves, prone, speed 0 and disadvantage on Dex saves; bonus action emerge."},
      {"name":"Claws","desc":"1d6 + Str slashing unarmed strikes."},
      {"name":"Hold Breath","desc":"Hold breath for one hour."},
      {"name":"Nature's Intuition","desc":"One skill from Animal Handling, Medicine, Nature, Perception, Stealth or Survival."},
    ],
  },
  "Changeling": {
    emoji:"🎭", desc:"Shapechanging humanoids.",
    bonus:{"str":0,"dex":1,"con":0,"int":0,"wis":0,"cha":2},
    traits: [
      {"name":"Shapechanger","desc":"Action change appearance and voice; choose Small or Medium; no equipment changes or other stat changes."},
      {"name":"Changeling Instincts","desc":"Two proficiencies from Deception, Insight, Intimidation, Performance or Persuasion."},
    ],
  },
  "Aarakocra": {
    emoji:"🦅", desc:"Avian folk of the skies.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Flight","desc":"Fly speed equals walking speed; no medium or heavy armor."},
      {"name":"Talons","desc":"1d6 + Str slashing unarmed strikes."},
      {"name":"Wind Caller","desc":"At level 3 cast Gust of Wind once per long rest; Int, Wis or Cha."},
    ],
  },
  "Yuan-ti": {
    emoji:"🐍", desc:"Serpent-blooded humanoids.",
    bonus:{"str":0,"dex":0,"con":0,"int":1,"wis":0,"cha":2},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Magic Resistance","desc":"Advantage on saves against spells."},
      {"name":"Poison Resilience","desc":"Resistance to poison damage and advantage against poisoned."},
      {"name":"Serpentine Spellcasting","desc":"Poison Spray; Animal Friendship on snakes at will; Suggestion once per long rest from level 3."},
    ],
  },
  "Fairy": {
    emoji:"🧚", desc:"Tiny-winged fey; Small size.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    traits: [
      {"name":"Fey","desc":"Creature type Fey."},
      {"name":"Flight","desc":"Fly speed equals walking speed, no medium/heavy armor."},
      {"name":"Fairy Magic","desc":"Druidcraft; Faerie Fire at level 3; Enlarge/Reduce at level 5, each leveled spell once per long rest."},
    ],
  },
  "Harengon": {
    emoji:"🐇", desc:"Quick rabbitfolk.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Hare-Trigger","desc":"Add proficiency bonus to initiative."},
      {"name":"Leporine Senses","desc":"Perception proficiency."},
      {"name":"Lucky Footwork","desc":"Reaction after failing Dex save to add 1d4 if not prone or speed 0."},
      {"name":"Rabbit Hop","desc":"Bonus action jump 5 ft times proficiency bonus without opportunity attacks; proficiency bonus uses per long rest."},
    ],
  },
  "Centaur": {
    emoji:"🐎", desc:"Swift equine fey.",
    bonus:{"str":2,"dex":0,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Fey","desc":"Creature type Fey."},
      {"name":"Speed","desc":"40 ft walking speed."},
      {"name":"Charge","desc":"After moving 30 ft straight toward target and hitting with melee weapon, bonus action hoof attack."},
      {"name":"Hooves","desc":"1d6 + Str bludgeoning unarmed strike."},
      {"name":"Equine Build","desc":"Count as one size larger for carrying; climbing costs 4 extra ft per ft."},
      {"name":"Survivor","desc":"One proficiency from Animal Handling, Medicine, Nature or Survival."},
    ],
  },
  "Minotaur": {
    emoji:"🐂", desc:"Powerful horned humanoids.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Horns","desc":"1d6 + Str piercing unarmed strike."},
      {"name":"Goring Rush","desc":"After Dash and moving at least 20 ft, bonus action horn attack."},
      {"name":"Hammering Horns","desc":"After melee attack hit, bonus action push target up to 10 ft on failed Str save."},
      {"name":"Labyrinthine Recall","desc":"Always know north; advantage on Survival to navigate or track."},
    ],
  },
  "Satyr": {
    emoji:"🍇", desc:"Revel-loving fey.",
    bonus:{"str":0,"dex":1,"con":0,"int":0,"wis":0,"cha":2},
    traits: [
      {"name":"Fey","desc":"Creature type Fey."},
      {"name":"Magic Resistance","desc":"Advantage on saves against spells."},
      {"name":"Ram","desc":"1d6 + Str bludgeoning unarmed strike."},
      {"name":"Mirthful Leaps","desc":"Add 1d8 ft to long or high jump."},
      {"name":"Reveler","desc":"Performance, Persuasion and one musical instrument proficiency."},
      {"name":"Speed","desc":"35 ft walking speed."},
    ],
  },
  "Triton": {
    emoji:"🔱", desc:"Aquatic guardians.",
    bonus:{"str":1,"dex":0,"con":1,"int":0,"wis":0,"cha":1},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Amphibious","desc":"Breathe air and water."},
      {"name":"Swimming","desc":"Swim speed equals walking speed."},
      {"name":"Guardian of the Depths","desc":"Cold resistance."},
      {"name":"Control Air and Water","desc":"Fog Cloud; Gust of Wind at level 3; Water Walk at level 5, each once per long rest."},
      {"name":"Emissary of the Sea","desc":"Communicate simple ideas to beasts, elementals and monstrosities with a swim speed."},
    ],
  },
  "Githzerai": {
    emoji:"🌀", desc:"Disciplined psionic ascetics.",
    bonus:{"str":0,"dex":0,"con":0,"int":1,"wis":2,"cha":0},
    traits: [
      {"name":"Mental Discipline","desc":"Advantage on saves against charm or fear."},
      {"name":"Psychic Resilience","desc":"Resistance to psychic damage."},
      {"name":"Githzerai Psionics","desc":"Mage Hand (invisible); Shield at level 3 and Detect Thoughts at level 5, each once per long rest."},
    ],
  },
  "Hexblood": {
    emoji:"🌿", desc:"Hag-touched beings.",
    bonus:{"str":0,"dex":0,"con":0,"int":0,"wis":1,"cha":2},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey","desc":"Creature type Fey."},
      {"name":"Ancestral Legacy","desc":"Retain former race skill proficiencies and climbing/flying/swimming speeds, or choose two skills."},
      {"name":"Eerie Token","desc":"Create a token from hair, nail or tooth; within 10 miles send 25-word message or remotely perceive through token for up to 1 minute; once per long rest."},
      {"name":"Hex Magic","desc":"Disguise Self and Hex, each once per long rest."},
    ],
  },
  "Owlin": {
    emoji:"🦉", desc:"Quiet owlfolk.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"120 ft."},
      {"name":"Flight","desc":"Fly speed equals walking speed; no medium/heavy armor."},
      {"name":"Silent Feathers","desc":"Stealth proficiency."},
    ],
  },
  "Plasmoid": {
    emoji:"🫠", desc:"Amorphous ooze people.",
    bonus:{"str":0,"dex":2,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Ooze","desc":"Creature type Ooze."},
      {"name":"Amorphous","desc":"Without equipment squeeze through 1-inch spaces; advantage to initiate/end grapple."},
      {"name":"Natural Resilience","desc":"Acid and poison resistance; advantage against poisoned."},
      {"name":"Hold Breath","desc":"Hold breath for one hour."},
      {"name":"Shape Self","desc":"Action reshape body; bonus action extend/retract a 10-ft pseudopod for simple manipulation."},
    ],
  },
  "Thri-kreen": {
    emoji:"🦗", desc:"Insectoid travelers.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Monstrosity","desc":"Creature type Monstrosity."},
      {"name":"Chameleon Carapace","desc":"Unarmored AC 13 + Dex; action change color to gain advantage on Stealth in matching surroundings."},
      {"name":"Secondary Arms","desc":"Two smaller arms manipulate objects and wield light weapons."},
      {"name":"Sleepless","desc":"Remain conscious through long rest; no sleep required."},
      {"name":"Telepathy","desc":"Telepathic communication within 120 ft with willing creatures."},
    ],
  },
  "Autognome": {
    emoji:"⚙️", desc:"Mechanical gnomelike constructs.",
    bonus:{"str":0,"dex":0,"con":1,"int":2,"wis":0,"cha":0},
    traits: [
      {"name":"Construct","desc":"Creature type Construct."},
      {"name":"Armored Casing","desc":"Unarmored AC 13 + Dex."},
      {"name":"Built for Success","desc":"Add 1d4 to attack, check or save after roll; proficiency bonus uses per long rest."},
      {"name":"Healing Machine","desc":"Mending permits spending a Hit Die to heal; specified healing spells work despite Construct type."},
      {"name":"Mechanical Nature","desc":"Poison resistance; immunity to disease; advantage against paralysis and poison; no food, drink or breath."},
      {"name":"Sentry's Rest","desc":"Conscious while resting for 6 hours."},
      {"name":"Specialized Design","desc":"Two tool proficiencies."},
    ],
  },
  "Hadozee": {
    emoji:"🐒", desc:"Gliding simian folk.",
    bonus:{"str":0,"dex":2,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Dexterous Feet","desc":"Bonus action manipulate an object, open/close a door/container, or pick up/set down a Tiny object."},
      {"name":"Glide","desc":"Reaction when falling at least 10 ft: move horizontally up to walking speed and take no falling damage."},
      {"name":"Hadozee Resilience","desc":"Reaction reduce damage by 1d6 + proficiency bonus; proficiency bonus uses per long rest."},
      {"name":"Climbing","desc":"Climb speed equals walking speed."},
    ],
  },
  "Giff": {
    emoji:"🦛", desc:"Powerful hippo-like astral travelers.",
    bonus:{"str":2,"dex":0,"con":1,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Astral Spark","desc":"Add force damage equal to proficiency bonus to a weapon hit, proficiency bonus uses per long rest."},
      {"name":"Firearms Mastery","desc":"Firearm proficiency; ignore loading and long-range disadvantage."},
      {"name":"Hippo Build","desc":"Advantage on Str checks and saves; count as one size larger for carrying."},
      {"name":"Swimming","desc":"Swim speed equals walking speed."},
    ],
  },
  "Leonin": {
    emoji:"🦁", desc:"Lionlike warriors.",
    bonus:{"str":1,"dex":0,"con":2,"int":0,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Claws","desc":"1d4 + Str slashing unarmed strike."},
      {"name":"Hunter's Instincts","desc":"One proficiency from Athletics, Intimidation, Perception or Survival."},
      {"name":"Daunting Roar","desc":"Bonus action creatures of choice within 10 ft make Wisdom save or frightened until end of next turn; once per short or long rest."},
      {"name":"Speed","desc":"35 ft walking speed."},
    ],
  },
  "Loxodon": {
    emoji:"🐘", desc:"Elephantine people.",
    bonus:{"str":0,"dex":0,"con":2,"int":0,"wis":1,"cha":0},
    traits: [
      {"name":"Powerful Build","desc":"Count as one size larger for carrying."},
      {"name":"Loxodon Serenity","desc":"Advantage against charm and fear."},
      {"name":"Natural Armor","desc":"Unarmored AC 12 + Con modifier."},
      {"name":"Trunk","desc":"Reach 5 ft; lift, grasp and manipulate, but no weapons, shields or somatic components."},
      {"name":"Keen Smell","desc":"Advantage on Perception, Survival and Investigation checks involving smell."},
    ],
  },
  "Simic Hybrid": {
    emoji:"🧬", desc:"Magically adapted humanoids.",
    bonus:{"str":0,"dex":0,"con":2,"int":1,"wis":0,"cha":0},
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Animal Enhancement","desc":"At level 1 choose Manta Glide, Nimble Climber or Underwater Adaptation; at level 5 choose another or Grappling Appendages, Carapace or Acid Spit."},
    ],
  },
  "Vedalken": {
    emoji:"🔷", desc:"Analytical amphibious people.",
    bonus:{"str":0,"dex":0,"con":0,"int":2,"wis":1,"cha":0},
    traits: [
      {"name":"Vedalken Dispassion","desc":"Advantage on Int, Wis and Cha saves."},
      {"name":"Tireless Precision","desc":"One skill and one tool proficiency; add 1d4 to checks with them."},
      {"name":"Partially Amphibious","desc":"Breathe underwater for up to one hour per long rest."},
    ],
  },
  "Beasthide Shifter": {
    emoji:"🐺", desc:"Bestial humanoid lineage.",
    bonus:{"str":0,"dex":0,"con":2,"int":0,"wis":0,"cha":1},
    family:"Shifter", ancestry:"Beasthide",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Bestial Instincts","desc":"One skill from Acrobatics, Athletics, Intimidation or Survival."},
      {"name":"Shifting","desc":"Bonus action for 1 minute: gain temporary HP equal to twice proficiency bonus and the selected benefit; proficiency bonus uses per long rest."},
      {"name":"Beasthide","desc":"Gain 1d6 additional temporary HP and +1 AC while shifted."},
    ],
  },
  "Longtooth Shifter": {
    emoji:"🐺", desc:"Bestial humanoid lineage.",
    bonus:{"str":2,"dex":1,"con":0,"int":0,"wis":0,"cha":0},
    family:"Shifter", ancestry:"Longtooth",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Bestial Instincts","desc":"One skill from Acrobatics, Athletics, Intimidation or Survival."},
      {"name":"Shifting","desc":"Bonus action for 1 minute: gain temporary HP equal to twice proficiency bonus and the selected benefit; proficiency bonus uses per long rest."},
      {"name":"Longtooth","desc":"When shifting and as a bonus action while shifted, make a fang attack dealing 1d6 + Str piercing."},
    ],
  },
  "Swiftstride Shifter": {
    emoji:"🐺", desc:"Bestial humanoid lineage.",
    bonus:{"str":0,"dex":2,"con":0,"int":0,"wis":0,"cha":1},
    family:"Shifter", ancestry:"Swiftstride",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Bestial Instincts","desc":"One skill from Acrobatics, Athletics, Intimidation or Survival."},
      {"name":"Shifting","desc":"Bonus action for 1 minute: gain temporary HP equal to twice proficiency bonus and the selected benefit; proficiency bonus uses per long rest."},
      {"name":"Swiftstride","desc":"While shifted +10 ft speed; reaction move up to 10 ft without opportunity attacks when a creature ends turn within 5 ft."},
    ],
  },
  "Wildhunt Shifter": {
    emoji:"🐺", desc:"Bestial humanoid lineage.",
    bonus:{"str":0,"dex":1,"con":0,"int":0,"wis":2,"cha":0},
    family:"Shifter", ancestry:"Wildhunt",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Bestial Instincts","desc":"One skill from Acrobatics, Athletics, Intimidation or Survival."},
      {"name":"Shifting","desc":"Bonus action for 1 minute: gain temporary HP equal to twice proficiency bonus and the selected benefit; proficiency bonus uses per long rest."},
      {"name":"Wildhunt","desc":"While shifted advantage on Wis checks; creatures within 30 ft cannot attack with advantage unless you are incapacitated."},
    ],
  },
  "Wood Half-Elf": {
    emoji:"🧬", desc:"Half-elf with specific elven ancestry.",
    bonus:{"str":0,"dex":1,"con":0,"int":0,"wis":1,"cha":2},
    family:"Half-Elf", ancestry:"Wood",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Fleet of Foot","desc":"35 ft speed."},
    ],
  },
  "High Half-Elf": {
    emoji:"🧬", desc:"Half-elf with specific elven ancestry.",
    bonus:{"str":0,"dex":1,"con":0,"int":1,"wis":0,"cha":2},
    family:"Half-Elf", ancestry:"High",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Cantrip","desc":"One wizard cantrip using Intelligence."},
    ],
  },
  "Drow Half-Elf": {
    emoji:"🧬", desc:"Half-elf with specific elven ancestry.",
    bonus:{"str":0,"dex":1,"con":0,"int":0,"wis":1,"cha":2},
    family:"Half-Elf", ancestry:"Drow",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Drow Magic","desc":"Dancing Lights; Faerie Fire at level 3 and Darkness at level 5, each once per long rest using Charisma."},
    ],
  },
  "Sea Half-Elf": {
    emoji:"🧬", desc:"Half-elf with specific elven ancestry.",
    bonus:{"str":0,"dex":1,"con":1,"int":0,"wis":0,"cha":2},
    family:"Half-Elf", ancestry:"Sea",
    traits: [
      {"name":"Darkvision","desc":"See in dim light as bright and darkness as dim within 60 ft."},
      {"name":"Fey Ancestry","desc":"Advantage against charm; magical sleep cannot affect you."},
      {"name":"Swimming","desc":"30 ft swim speed."},
    ],
  },
};

// Permanent racial AC mechanics, separate from temporary transformations.
// A natural armor formula replaces the ordinary base; it is not an additive bonus.
export const RACIAL_MOVEMENT = Object.freeze({
  Dwarf:{walk:25}, 'Gold Dwarf':{walk:25}, 'Shield Dwarf':{walk:25},
  Gnome:{walk:25}, 'Forest Gnome':{walk:25}, 'Rock Gnome':{walk:25},
  Halfling:{walk:25}, 'Lightfoot Halfling':{walk:25}, 'Stout Halfling':{walk:25}, 'Ghostwise Halfling':{walk:25},
  'Wood Elf':{walk:35}, 'Wood Half-Elf':{walk:35}, Goliath:{walk:35},
  'Cloud Goliath':{walk:35}, 'Fire Goliath':{walk:35}, 'Frost Goliath':{walk:35}, 'Hill Goliath':{walk:35}, 'Stone Goliath':{walk:35}, 'Storm Goliath':{walk:35},
  Centaur:{walk:40}, Satyr:{walk:35}, Leonin:{walk:35}, 'Thri-kreen':{walk:30},
  Dhampir:{walk:35,climb:'walk',climbLevel:3}, Tabaxi:{climb:'walk'}, Hadozee:{climb:'walk'},
  'Sea Elf':{swim:'walk'}, 'Water Genasi':{swim:'walk'}, Lizardfolk:{swim:'walk'}, Triton:{swim:'walk'}, Giff:{swim:'walk'}, 'Sea Half-Elf':{swim:30},
  Aarakocra:{fly:'walk',lightOnly:true}, Fairy:{fly:'walk',lightOnly:true}, Owlin:{fly:'walk',lightOnly:true}, Cambion:{fly:30,lightOnly:true},
});
export const RACIAL_AC = Object.freeze({
  Lizardfolk:{base:13,ability:'dex'},
  'Thri-kreen':{base:13,ability:'dex'},
  Autognome:{base:13,ability:'dex'},
  Loxodon:{base:12,ability:'con'},
  Tortle:{base:17,ability:null,noWornArmor:true},
  Warforged:{bonus:1},
});
// The catalogue is authoritative; compatibility views are derived, not maintained separately.
export const RACES = Object.entries(CATALOG).map(([name, {traits, family, ancestry, ...metadata}]) => ({
  ...metadata, name, family:family || name, ancestry:ancestry || null,
}));
export const RACE_TRAITS = Object.fromEntries(Object.entries(CATALOG).map(([name, {traits}]) => [name,{traits}]));
export const RACE_TRAIT_STRINGS = Object.fromEntries(Object.entries(RACE_TRAITS).map(([name,{traits}]) => [name,traits.map(({name,desc,prompt}) => prompt ?? (name + ': ' + desc)).join(' ')]));
const byName = new Map(RACES.map(race => [race.name,race]));

// Preserve legacy/custom race names and their stored bonuses; never reapply stats on load.
export function migrateRace(race) {
  if (!race) return race;
  const current = typeof race === 'string' ? {name:race} : race;
  const known = byName.get(current.name);
  return {...known,...current,family:known?.family || current.family || current.name,ancestry:known ? known.ancestry : (current.ancestry ?? null)};
}
export function raceGroups(selected) {
  const options = [...RACES];
  const original = migrateRace(selected);
  if (original?.name && !byName.has(original.name)) options.push(original);
  const groups = new Map();
  for (const race of options) {
    if (!groups.has(race.family)) groups.set(race.family,[]);
    groups.get(race.family).push(race);
  }
  return [...groups].map(([name,variants]) => ({name,variants})).sort((a,b)=>a.name.localeCompare(b.name));
}
