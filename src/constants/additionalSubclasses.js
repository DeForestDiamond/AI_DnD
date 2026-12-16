// Additional published 2014-era subclass options. Original app-authored summaries.
// Feature gates use max(subclass pick level, ceil(tabletop level / 2)),
// matching the ten-level progression used for the newer Paladin and Bard paths.
export const ADDITIONAL_SUBCLASSES = {
  "Barbarian": {
    "Path of the Battlerager": {
      "emoji": "🪓",
      "desc": "Dwarven tradition of armored grapplers.",
      "features": [
        {
          "name": "Battlerager Armor",
          "level": 3,
          "desc": "While raging in spiked armor, use a bonus action for a 1d4 + Strength piercing strike; a successful grapple deals 3 piercing damage."
        },
        {
          "name": "Reckless Abandon",
          "level": 3,
          "desc": "Using Reckless Attack while raging grants temporary HP equal to Constitution modifier (minimum 1)."
        },
        {
          "name": "Battlerager Charge",
          "level": 5,
          "desc": "Dash as a bonus action while raging."
        },
        {
          "name": "Spiked Retribution",
          "level": 7,
          "desc": "While raging in spiked armor and not incapacitated, adjacent attackers that hit you in melee take 3 piercing damage."
        }
      ]
    },
    "Path of the Ancestral Guardian": {
      "emoji": "👻",
      "desc": "Call ancestral spirits to defend allies.",
      "features": [
        {
          "name": "Ancestral Protectors",
          "level": 3,
          "desc": "First creature you hit each raging turn has disadvantage attacking others; others resist its attack damage until your next turn."
        },
        {
          "name": "Spirit Shield",
          "level": 3,
          "desc": "Reaction while raging reduces damage to another creature within 30 ft by 2d6, increasing to 3d6 at tabletop 10 and 4d6 at tabletop 14."
        },
        {
          "name": "Consult the Spirits",
          "level": 5,
          "desc": "Cast Augury or Clairvoyance without spell slots once per short or long rest, Wisdom-based."
        },
        {
          "name": "Vengeful Ancestors",
          "level": 7,
          "desc": "When Spirit Shield prevents damage, attacker takes force damage equal to damage prevented."
        }
      ]
    },
    "Path of the Beast": {
      "emoji": "🐺",
      "desc": "Manifest a predatory body during Rage.",
      "features": [
        {
          "name": "Form of the Beast",
          "level": 3,
          "desc": "Choose a bite that can heal when below half HP once per turn, claws allowing one extra claw attack with the Attack action, or a tail with reach and a defensive reaction adding 1d8 AC."
        },
        {
          "name": "Bestial Soul",
          "level": 3,
          "desc": "Beast weapons count as magical; choose climbing, swimming and underwater breathing, or enhanced jumping after a rest."
        },
        {
          "name": "Infectious Fury",
          "level": 5,
          "desc": "When a beast weapon hits, target makes Wisdom save or either attacks a creature you choose with its reaction or takes 2d12 psychic damage; proficiency bonus uses per long rest."
        },
        {
          "name": "Call the Hunt",
          "level": 7,
          "desc": "On entering Rage, choose willing allies; gain 5 temporary HP per ally and they add 1d6 damage to one hit per turn, limited uses."
        }
      ]
    },
    "Path of Wild Magic": {
      "emoji": "✨",
      "desc": "Rage unleashes unpredictable primal sorcery.",
      "features": [
        {
          "name": "Magic Awareness",
          "level": 3,
          "desc": "Sense nearby spells and magic items, proficiency bonus times per long rest."
        },
        {
          "name": "Wild Surge",
          "level": 3,
          "desc": "Roll on the wild magic barbarian surge table each time you rage; effects range from teleportation and armor to explosive spirits and damage."
        },
        {
          "name": "Bolstering Magic",
          "level": 3,
          "desc": "Grant an ally 1d3 to attack rolls and checks for 10 minutes or recover a spell slot up to 1d3, limited by proficiency bonus."
        },
        {
          "name": "Unstable Backlash",
          "level": 5,
          "desc": "While raging, reaction after damage or failed save to reroll and replace surge."
        },
        {
          "name": "Controlled Surge",
          "level": 7,
          "desc": "Roll twice on surge table and choose; matching rolls allow any effect."
        }
      ]
    }
  },
  "Bard": {
    "College of Glamour": {
      "emoji": "🌹",
      "desc": "Fey beauty and commanding performance.",
      "features": [
        {
          "name": "Mantle of Inspiration",
          "level": 3,
          "desc": "Spend Bardic Inspiration to grant allies temporary HP and immediate reaction movement without opportunity attacks."
        },
        {
          "name": "Enthralling Performance",
          "level": 3,
          "desc": "After at least one minute of performance, charm a limited audience that fails Wisdom saves; once per rest."
        },
        {
          "name": "Mantle of Majesty",
          "level": 3,
          "desc": "Once per long rest, assume majestic presence for one minute with concentration, casting Command as a bonus action without slots; charmed targets automatically fail."
        },
        {
          "name": "Unbreakable Majesty",
          "level": 7,
          "desc": "Bonus action for one minute; attackers must pass Charisma saves to target you, with further effects on success. Once per rest."
        }
      ]
    },
    "College of Swords": {
      "emoji": "⚔️",
      "desc": "Acrobatic martial performers.",
      "features": [
        {
          "name": "Blade Flourish",
          "level": 3,
          "desc": "Attack action grants +10 ft speed; spend inspiration on a hit for extra damage and defensive AC, slashing adjacent foe, or mobile push and movement."
        },
        {
          "name": "Fighting Style",
          "level": 3,
          "desc": "Choose Dueling or Two-Weapon Fighting; gain medium armor and scimitar proficiency."
        },
        {
          "name": "Extra Attack",
          "level": 3,
          "desc": "Attack twice with Attack action."
        },
        {
          "name": "Master's Flourish",
          "level": 7,
          "desc": "Use a d6 instead of spending inspiration for Blade Flourish."
        }
      ]
    },
    "College of Whispers": {
      "emoji": "🎭",
      "desc": "Manipulate fear and steal identities.",
      "features": [
        {
          "name": "Psychic Blades",
          "level": 3,
          "desc": "Spend inspiration on weapon hit for psychic damage, once per turn, scaling with bard progression."
        },
        {
          "name": "Words of Terror",
          "level": 3,
          "desc": "After speaking privately for one minute, target makes Wisdom save or fears a chosen creature for up to an hour, once per rest."
        },
        {
          "name": "Mantle of Whispers",
          "level": 3,
          "desc": "Reaction capture shadow of nearby dying humanoid; adopt its appearance and surface memories for an hour once per rest."
        },
        {
          "name": "Shadow Lore",
          "level": 7,
          "desc": "Whisper a secret to a creature; failed Wisdom save charms it for up to eight hours under fear of exposure, once per long rest."
        }
      ]
    },
    "College of Eloquence": {
      "emoji": "🗣️",
      "desc": "Persuasion and precision with words.",
      "features": [
        {
          "name": "Silver Tongue",
          "level": 3,
          "desc": "Treat natural rolls of 9 or lower as 10 for Persuasion and Deception."
        },
        {
          "name": "Unsettling Words",
          "level": 3,
          "desc": "Bonus action spend inspiration; subtract its roll from target's next saving throw before your next turn."
        },
        {
          "name": "Unfailing Inspiration",
          "level": 3,
          "desc": "An ally who fails after using inspiration keeps the die."
        },
        {
          "name": "Universal Speech",
          "level": 3,
          "desc": "Make selected creatures understand you for an hour, once per long rest or by spending a spell slot."
        },
        {
          "name": "Infectious Inspiration",
          "level": 7,
          "desc": "Reaction when an ally succeeds using inspiration to inspire another without spending a die, Charisma modifier uses per long rest."
        }
      ]
    },
    "College of Spirits": {
      "emoji": "🔮",
      "desc": "Channel tales from beyond the veil.",
      "features": [
        {
          "name": "Guiding Whispers",
          "level": 3,
          "desc": "Guidance cantrip with 60 ft range."
        },
        {
          "name": "Spiritual Focus",
          "level": 3,
          "desc": "Use occult objects as spellcasting focus; later add d6 to damage or healing of a spell cast through it."
        },
        {
          "name": "Tales from Beyond",
          "level": 3,
          "desc": "Spend inspiration to roll a spirit tale and deliver its effect to a target; tale lasts until used or a rest."
        },
        {
          "name": "Spirit Session",
          "level": 3,
          "desc": "Ritual with willing participants temporarily grants a divination or necromancy spell of suitable level."
        },
        {
          "name": "Mystical Connection",
          "level": 7,
          "desc": "Roll twice when determining a tale, choose one; matching results allow any tale."
        }
      ]
    }
  },
  "Cleric": {
    "Knowledge Domain": {
      "emoji": "📖",
      "desc": "Divine learning and insight.",
      "features": [
        {
          "name": "Blessings of Knowledge",
          "level": 1,
          "desc": "Two languages and expertise in two of Arcana, History, Nature, Religion."
        },
        {
          "name": "Knowledge of the Ages",
          "level": 1,
          "desc": "Channel Divinity grants proficiency in one skill or tool for 10 minutes."
        },
        {
          "name": "Read Thoughts",
          "level": 3,
          "desc": "Channel Divinity reads surface thoughts after a failed Wisdom save; may follow with Suggestion."
        },
        {
          "name": "Potent Spellcasting",
          "level": 4,
          "desc": "Add Wisdom modifier to cleric cantrip damage."
        },
        {
          "name": "Visions of the Past",
          "level": 9,
          "desc": "Meditate to learn recent history of an object or area once per rest."
        }
      ]
    },
    "Nature Domain": {
      "emoji": "🌳",
      "desc": "Divine stewardship of the wild.",
      "features": [
        {
          "name": "Acolyte of Nature",
          "level": 1,
          "desc": "One druid cantrip, one nature skill, and heavy armor proficiency."
        },
        {
          "name": "Charm Animals and Plants",
          "level": 1,
          "desc": "Channel Divinity charms beasts and plants within 30 ft that fail Wisdom saves."
        },
        {
          "name": "Dampen Elements",
          "level": 3,
          "desc": "Reaction grants nearby creature resistance to an instance of acid, cold, fire, lightning or thunder damage."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Once per turn add 1d8 cold, fire or lightning to a weapon hit, increasing later."
        },
        {
          "name": "Master of Nature",
          "level": 9,
          "desc": "Bonus action command creatures charmed by your Channel Divinity."
        }
      ]
    },
    "Tempest Domain": {
      "emoji": "⛈️",
      "desc": "Command thunder, storms and lightning.",
      "features": [
        {
          "name": "Wrath of the Storm",
          "level": 1,
          "desc": "Reaction when a nearby attacker hits: Dexterity save against 2d8 lightning or thunder, half on success; Wisdom modifier uses per long rest."
        },
        {
          "name": "Bonus Proficiencies",
          "level": 1,
          "desc": "Martial weapons and heavy armor."
        },
        {
          "name": "Destructive Wrath",
          "level": 1,
          "desc": "Channel Divinity to maximize lightning or thunder damage rather than rolling."
        },
        {
          "name": "Thunderbolt Strike",
          "level": 3,
          "desc": "Lightning damage pushes Large or smaller targets up to 10 ft away."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Once per turn add thunder damage to a weapon hit, scaling later."
        },
        {
          "name": "Stormborn",
          "level": 9,
          "desc": "Gain flight equal to walking speed while outdoors."
        }
      ]
    },
    "Trickery Domain": {
      "emoji": "🎭",
      "desc": "Illusion, misdirection and divine trickery.",
      "features": [
        {
          "name": "Blessing of the Trickster",
          "level": 1,
          "desc": "Touch another creature to give advantage on Stealth checks for an hour."
        },
        {
          "name": "Invoke Duplicity",
          "level": 1,
          "desc": "Channel Divinity creates illusory duplicate for one minute with concentration; cast spells through its position and gain situational advantage."
        },
        {
          "name": "Cloak of Shadows",
          "level": 3,
          "desc": "Channel Divinity turns you invisible until end of next turn or until attacking or casting."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Add poison damage to one weapon hit per turn, scaling later."
        },
        {
          "name": "Improved Duplicity",
          "level": 9,
          "desc": "Create up to four duplicates."
        }
      ]
    },
    "Arcana Domain": {
      "emoji": "🔮",
      "desc": "Divine understanding of magic.",
      "features": [
        {
          "name": "Arcane Initiate",
          "level": 1,
          "desc": "Arcana proficiency and two wizard cantrips that count as cleric cantrips."
        },
        {
          "name": "Arcane Abjuration",
          "level": 1,
          "desc": "Channel Divinity turns one celestial, elemental, fey or fiend on failed Wisdom save; higher progression banishes weaker extraplanar targets."
        },
        {
          "name": "Spell Breaker",
          "level": 3,
          "desc": "When healing an ally with a leveled spell, end one spell on it of equal or lower level."
        },
        {
          "name": "Potent Spellcasting",
          "level": 4,
          "desc": "Add Wisdom modifier to cleric cantrip damage."
        },
        {
          "name": "Arcane Mastery",
          "level": 9,
          "desc": "Choose wizard spells of levels 6, 7, 8 and 9 as domain spells."
        }
      ]
    },
    "Forge Domain": {
      "emoji": "⚒️",
      "desc": "Sacred craft, metal and fire.",
      "features": [
        {
          "name": "Blessing of the Forge",
          "level": 1,
          "desc": "After long rest make one nonmagical armor or weapon magical with +1 AC or attack and damage until next rest; heavy armor and smith's tools proficiency."
        },
        {
          "name": "Artisan's Blessing",
          "level": 1,
          "desc": "Hour-long Channel Divinity ritual converts equal-value metal into a nonmagical metal object worth up to 100 gp."
        },
        {
          "name": "Soul of the Forge",
          "level": 3,
          "desc": "Fire resistance and +1 AC in heavy armor."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Add fire damage to one weapon hit per turn, scaling later."
        },
        {
          "name": "Saint of Forge and Fire",
          "level": 9,
          "desc": "Fire immunity and resistance to nonmagical weapon damage while wearing heavy armor."
        }
      ]
    },
    "Grave Domain": {
      "emoji": "🪦",
      "desc": "Protect the boundary between life and death.",
      "features": [
        {
          "name": "Circle of Mortality",
          "level": 1,
          "desc": "Healing dice are maximized on targets at 0 HP; learn Spare the Dying, usable as bonus action at 30 ft."
        },
        {
          "name": "Eyes of the Grave",
          "level": 1,
          "desc": "Sense nearby undead not behind total cover, Wisdom modifier uses per long rest."
        },
        {
          "name": "Path to the Grave",
          "level": 1,
          "desc": "Channel Divinity makes target vulnerable to all damage from next attack that hits before end of your next turn."
        },
        {
          "name": "Sentinel at Death's Door",
          "level": 3,
          "desc": "Reaction cancel a nearby critical hit, Wisdom modifier uses per long rest."
        },
        {
          "name": "Potent Spellcasting",
          "level": 4,
          "desc": "Add Wisdom modifier to cleric cantrip damage."
        },
        {
          "name": "Keeper of Souls",
          "level": 9,
          "desc": "When enemy dies within 60 ft, heal a nearby creature by enemy's Hit Dice, once per round."
        }
      ]
    },
    "Order Domain": {
      "emoji": "⚖️",
      "desc": "Command, law and coordinated battle.",
      "features": [
        {
          "name": "Voice of Authority",
          "level": 1,
          "desc": "When a leveled spell targets an ally, it can use reaction to make one weapon attack; gain heavy armor and social skill proficiency."
        },
        {
          "name": "Order's Demand",
          "level": 1,
          "desc": "Channel Divinity charms nearby creatures on Wisdom saves and may make them drop held objects."
        },
        {
          "name": "Embodiment of the Law",
          "level": 3,
          "desc": "Cast an enchantment spell with action casting time as bonus action, Wisdom modifier uses per long rest."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Add psychic damage to one weapon hit per turn, scaling later."
        },
        {
          "name": "Order's Wrath",
          "level": 9,
          "desc": "Divine Strike curses target; next ally hit adds 2d8 psychic damage."
        }
      ]
    },
    "Peace Domain": {
      "emoji": "🕊️",
      "desc": "Strength through magical bonds.",
      "features": [
        {
          "name": "Emboldening Bond",
          "level": 1,
          "desc": "Action bond proficiency bonus willing creatures for 10 minutes; near a bonded ally, add d4 once per turn to an attack, check or save; proficiency bonus uses per long rest."
        },
        {
          "name": "Balm of Peace",
          "level": 1,
          "desc": "Channel Divinity move up to speed without opportunity attacks, healing each ally passed once for 2d6 + Wisdom."
        },
        {
          "name": "Protective Bond",
          "level": 3,
          "desc": "Bonded ally may react to teleport to another bonded creature within 30 ft and take its damage instead."
        },
        {
          "name": "Potent Spellcasting",
          "level": 4,
          "desc": "Add Wisdom modifier to cleric cantrip damage."
        },
        {
          "name": "Expansive Bond",
          "level": 9,
          "desc": "Bond range increases to 60 ft and protective damage recipient has resistance."
        }
      ]
    },
    "Twilight Domain": {
      "emoji": "🌙",
      "desc": "Shelter companions in protective dusk.",
      "features": [
        {
          "name": "Eyes of Night",
          "level": 1,
          "desc": "300 ft darkvision; share with willing creatures for an hour, limited uses."
        },
        {
          "name": "Vigilant Blessing",
          "level": 1,
          "desc": "Give a creature advantage on its next initiative roll; heavy armor and martial weapons proficiency."
        },
        {
          "name": "Twilight Sanctuary",
          "level": 1,
          "desc": "Channel Divinity creates 30 ft dim-light aura for one minute; at end of ally turns grant 1d6 + cleric level temporary HP or end charm/fear."
        },
        {
          "name": "Steps of Night",
          "level": 3,
          "desc": "Bonus action gain flight for one minute in dim light or darkness, proficiency bonus uses per long rest."
        },
        {
          "name": "Divine Strike",
          "level": 4,
          "desc": "Add radiant damage to one weapon hit per turn, scaling later."
        },
        {
          "name": "Twilight Shroud",
          "level": 9,
          "desc": "Allies in sanctuary have half cover."
        }
      ]
    }
  },
  "Druid": {
    "Circle of Dreams": {
      "emoji": "🌈",
      "desc": "Feywild restoration and sanctuary.",
      "features": [
        {
          "name": "Balm of the Summer Court",
          "level": 2,
          "desc": "Pool of d6s equal to druid level; bonus action heal a creature within 120 ft and grant 1 temporary HP per die, spend at most half level at once."
        },
        {
          "name": "Hearth of Moonlight and Shadow",
          "level": 3,
          "desc": "During rest create concealed 30 ft refuge; allies gain +5 to Stealth and Perception; interior light is hidden."
        },
        {
          "name": "Hidden Paths",
          "level": 5,
          "desc": "Bonus action teleport self up to 60 ft or action teleport a willing touched creature up to 30 ft, Wisdom modifier uses per long rest."
        },
        {
          "name": "Walker in Dreams",
          "level": 7,
          "desc": "After short rest cast Dream, Scrying or special Teleportation Circle without slot once per long rest."
        }
      ]
    },
    "Circle of the Shepherd": {
      "emoji": "🐑",
      "desc": "Summon and protect beasts and spirits.",
      "features": [
        {
          "name": "Speech of the Woods",
          "level": 2,
          "desc": "Speak Sylvan and communicate with beasts."
        },
        {
          "name": "Spirit Totem",
          "level": 2,
          "desc": "Bonus action create bear, hawk or unicorn spirit aura for one minute: temporary HP and strength aid, reaction attack advantage, or healing support; once per rest."
        },
        {
          "name": "Mighty Summoner",
          "level": 3,
          "desc": "Summoned beasts and fey gain 2 HP per Hit Die and magical natural weapon damage."
        },
        {
          "name": "Guardian Spirit",
          "level": 5,
          "desc": "Summoned beast or fey ending turn in totem aura heals half druid level."
        },
        {
          "name": "Faithful Summons",
          "level": 7,
          "desc": "When incapacitated against your will or reduced to 0 HP, summon four CR 2 or lower beasts for one hour without concentration once per long rest."
        }
      ]
    },
    "Circle of Wildfire": {
      "emoji": "🔥",
      "desc": "Destruction and renewal through fire.",
      "features": [
        {
          "name": "Summon Wildfire Spirit",
          "level": 2,
          "desc": "Spend Wild Shape to summon fire spirit for an hour; commands include flame seed and fiery teleport of willing nearby creatures."
        },
        {
          "name": "Enhanced Bond",
          "level": 3,
          "desc": "While spirit summoned, add d8 to one fire damage or healing roll of a spell; non-self spells can originate from spirit."
        },
        {
          "name": "Cauterizing Flames",
          "level": 5,
          "desc": "Death near you or spirit leaves spectral flame that can heal or harm on reaction, proficiency bonus uses per long rest."
        },
        {
          "name": "Blazing Revival",
          "level": 7,
          "desc": "When reduced to 0 HP while spirit is nearby, sacrifice it to regain half max HP, once per long rest."
        }
      ]
    }
  },
  "Fighter": {
    "Purple Dragon Knight": {
      "emoji": "🐉",
      "desc": "Banneret inspiring companions.",
      "features": [
        {
          "name": "Rallying Cry",
          "level": 3,
          "desc": "Second Wind also heals up to three nearby allies for fighter level each."
        },
        {
          "name": "Royal Envoy",
          "level": 4,
          "desc": "Persuasion proficiency and double proficiency on Persuasion checks."
        },
        {
          "name": "Inspiring Surge",
          "level": 5,
          "desc": "Action Surge lets one ally make weapon attack using reaction; two allies at tabletop 18."
        },
        {
          "name": "Bulwark",
          "level": 8,
          "desc": "When using Indomitable on Int, Wis or Cha save, nearby ally who failed same effect may reroll."
        }
      ]
    },
    "Arcane Archer": {
      "emoji": "🏹",
      "desc": "Infuse arrows with magical effects.",
      "features": [
        {
          "name": "Arcane Archer Lore",
          "level": 3,
          "desc": "Arcana or Nature proficiency; learn Prestidigitation or Druidcraft."
        },
        {
          "name": "Arcane Shot",
          "level": 3,
          "desc": "Choose two arcane shot options; apply one on qualifying bow attack once per turn, two uses per short or long rest; effects include banishment, grasping, piercing, seeking and others."
        },
        {
          "name": "Magic Arrow",
          "level": 4,
          "desc": "Nonmagical arrows become magical for overcoming resistance."
        },
        {
          "name": "Curving Shot",
          "level": 4,
          "desc": "When magical arrow misses, bonus action reroll against a different target within 60 ft of original target."
        },
        {
          "name": "Ever-Ready Shot",
          "level": 8,
          "desc": "Regain one Arcane Shot on initiative if none remain."
        },
        {
          "name": "Arcane Shot Improvement",
          "level": 9,
          "desc": "Arcane shot damage increases."
        }
      ]
    },
    "Cavalier": {
      "emoji": "🐎",
      "desc": "Protective mounted or unmounted defender.",
      "features": [
        {
          "name": "Born to the Saddle",
          "level": 3,
          "desc": "Advantage against falling from mount; mount/dismount costs 5 ft."
        },
        {
          "name": "Unwavering Mark",
          "level": 3,
          "desc": "Mark creature hit in melee; it has disadvantage attacking others while within 5 ft, and damaging others can enable retaliatory bonus attack, limited uses."
        },
        {
          "name": "Warding Maneuver",
          "level": 4,
          "desc": "Reaction add d8 AC to you, mount or adjacent creature hit; if still hit, grant resistance; Constitution modifier uses per long rest."
        },
        {
          "name": "Hold the Line",
          "level": 5,
          "desc": "Opportunity attacks when foes move within reach; hit reduces speed to 0."
        },
        {
          "name": "Ferocious Charger",
          "level": 8,
          "desc": "Once per turn after moving 10 ft straight toward target and hitting, it makes Strength save or falls prone."
        },
        {
          "name": "Vigilant Defender",
          "level": 9,
          "desc": "Special reaction on each other creature's turn for opportunity attacks only."
        }
      ]
    },
    "Echo Knight": {
      "emoji": "🪞",
      "desc": "Fight through unreal alternate selves.",
      "features": [
        {
          "name": "Manifest Echo",
          "level": 3,
          "desc": "Bonus action create echo within 15 ft; attack from its position, swap places for movement and make opportunity attacks through it."
        },
        {
          "name": "Unleash Incarnation",
          "level": 3,
          "desc": "Additional melee attack from echo on Attack action, Constitution modifier uses per long rest."
        },
        {
          "name": "Echo Avatar",
          "level": 4,
          "desc": "Project senses through echo up to 1000 ft away for up to ten minutes."
        },
        {
          "name": "Shadow Martyr",
          "level": 5,
          "desc": "Reaction move echo to intercept attack on another creature, once per rest."
        },
        {
          "name": "Reclaim Potential",
          "level": 8,
          "desc": "When echo destroyed by damage and no temporary HP, gain 2d6 + Constitution temporary HP, limited uses."
        },
        {
          "name": "Legion of One",
          "level": 9,
          "desc": "Manifest two echoes; regain one Unleash Incarnation on initiative if empty."
        }
      ]
    },
    "Psi Warrior": {
      "emoji": "🧠",
      "desc": "Use psionic force in battle.",
      "features": [
        {
          "name": "Psionic Power",
          "level": 3,
          "desc": "Pool of psionic dice equal to twice proficiency bonus; spend for Protective Field damage reduction, Psionic Strike extra force damage or Telekinetic Movement."
        },
        {
          "name": "Telekinetic Adept",
          "level": 4,
          "desc": "Gain brief flying movement and knock or push targets with Psionic Strike."
        },
        {
          "name": "Guarded Mind",
          "level": 5,
          "desc": "Psychic resistance; spend die to end charm or fear."
        },
        {
          "name": "Bulwark of Force",
          "level": 8,
          "desc": "Bonus action give selected creatures half cover for one minute, once per long rest or spend die."
        },
        {
          "name": "Telekinetic Master",
          "level": 9,
          "desc": "Cast Telekinesis without slot; bonus action weapon attack while concentrating, once per long rest or spend die."
        }
      ]
    },
    "Rune Knight": {
      "emoji": "🗿",
      "desc": "Inscribe giant runes and grow in size.",
      "features": [
        {
          "name": "Rune Carver",
          "level": 3,
          "desc": "Learn two giant runes with passive and invoked effects; recharge invocations on short or long rest."
        },
        {
          "name": "Giant's Might",
          "level": 3,
          "desc": "Bonus action grow Large if space allows, advantage on Strength checks/saves and once-per-turn extra d6 damage for one minute, proficiency bonus uses per long rest."
        },
        {
          "name": "Runic Shield",
          "level": 4,
          "desc": "Reaction force an attacker to reroll hit against another creature within 60 ft, proficiency bonus uses per long rest."
        },
        {
          "name": "Great Stature",
          "level": 5,
          "desc": "Grow in height; Giant's Might extra damage becomes d8."
        },
        {
          "name": "Master of Runes",
          "level": 8,
          "desc": "Each rune can be invoked twice per rest."
        },
        {
          "name": "Runic Juggernaut",
          "level": 9,
          "desc": "Giant's Might d10, can become Huge with +5 ft reach."
        }
      ]
    }
  },
  "Monk": {
    "Way of the Long Death": {
      "emoji": "💀",
      "desc": "Master the boundary of mortality.",
      "features": [
        {
          "name": "Touch of Death",
          "level": 3,
          "desc": "When reducing creature within 5 ft to 0 HP, gain temporary HP equal to Wisdom modifier + monk level."
        },
        {
          "name": "Hour of Reaping",
          "level": 3,
          "desc": "Action frighten creatures within 30 ft who can see you and fail Wisdom save until end of next turn."
        },
        {
          "name": "Mastery of Death",
          "level": 6,
          "desc": "Spend 1 ki when reduced to 0 HP to remain at 1 HP."
        },
        {
          "name": "Touch of the Long Death",
          "level": 9,
          "desc": "Action touch creature and spend 1–10 ki; Constitution save for half of 2d10 necrotic per ki."
        }
      ]
    },
    "Way of the Sun Soul": {
      "emoji": "☀️",
      "desc": "Project radiant martial energy.",
      "features": [
        {
          "name": "Radiant Sun Bolt",
          "level": 3,
          "desc": "Ranged spell attack using Dexterity, 30 ft range, martial arts die radiant damage; spend ki for two bonus bolts."
        },
        {
          "name": "Searing Arc Strike",
          "level": 3,
          "desc": "After Attack action, spend ki to cast Burning Hands as bonus action."
        },
        {
          "name": "Searing Sunburst",
          "level": 6,
          "desc": "Create radiant burst at range, 2d6 radiant on failed Con save, increase by spending ki."
        },
        {
          "name": "Sun Shield",
          "level": 9,
          "desc": "Emit light; reaction deal 5 + Wisdom radiant to adjacent attacker that hits."
        }
      ]
    },
    "Way of the Drunken Master": {
      "emoji": "🍺",
      "desc": "Unpredictable movement and evasive combat.",
      "features": [
        {
          "name": "Bonus Proficiencies",
          "level": 3,
          "desc": "Performance and brewer's supplies."
        },
        {
          "name": "Drunken Technique",
          "level": 3,
          "desc": "Flurry of Blows also grants Disengage and +10 ft movement."
        },
        {
          "name": "Tipsy Sway",
          "level": 3,
          "desc": "Stand from prone for 5 ft; spend 1 ki to redirect a missed melee attack to another adjacent creature."
        },
        {
          "name": "Drunkard's Luck",
          "level": 6,
          "desc": "Spend 2 ki to cancel disadvantage on an attack, check or save."
        },
        {
          "name": "Intoxicated Frenzy",
          "level": 9,
          "desc": "Flurry can make up to three extra attacks if all target distinct creatures."
        }
      ]
    },
    "Way of the Kensei": {
      "emoji": "⚔️",
      "desc": "Discipline through mastery of weapons.",
      "features": [
        {
          "name": "Path of the Kensei",
          "level": 3,
          "desc": "Choose melee and ranged kensei weapons; gain Agile Parry (+2 AC when striking unarmed while holding melee kensei weapon), ranged d4 bonus and calligraphy or painting proficiency."
        },
        {
          "name": "One with the Blade",
          "level": 3,
          "desc": "Kensei weapons magical; spend 1 ki once per turn for extra martial arts die damage."
        },
        {
          "name": "Sharpen the Blade",
          "level": 6,
          "desc": "Spend up to 3 ki to grant a suitable kensei weapon equal bonus to attack and damage for one minute."
        },
        {
          "name": "Unerring Accuracy",
          "level": 9,
          "desc": "Reroll one missed monk weapon attack per turn."
        }
      ]
    },
    "Way of the Astral Self": {
      "emoji": "🌌",
      "desc": "Manifest the spirit as limbs and visage.",
      "features": [
        {
          "name": "Arms of the Astral Self",
          "level": 3,
          "desc": "Spend 1 ki to manifest spectral arms for ten minutes; nearby enemies save against force damage, arms use Wisdom for strikes and Strength checks/saves, +5 ft reach."
        },
        {
          "name": "Visage of the Astral Self",
          "level": 3,
          "desc": "Spend 1 ki for astral face with magical-darkness vision, advantage Insight/Intimidation, and voice projection."
        },
        {
          "name": "Body of the Astral Self",
          "level": 6,
          "desc": "While arms and visage active, reaction reduce elemental damage; one extra martial arts die damage per turn with arms."
        },
        {
          "name": "Awakened Astral Self",
          "level": 9,
          "desc": "Spend 5 ki for full form, +2 AC and three attacks with Attack action when using astral arms."
        }
      ]
    },
    "Way of the Ascendant Dragon": {
      "emoji": "🐲",
      "desc": "Imitate dragons through elemental ki.",
      "features": [
        {
          "name": "Draconic Disciple",
          "level": 3,
          "desc": "Change unarmed strike damage to acid, cold, fire, lightning or poison; learn Draconic and gain limited social reroll."
        },
        {
          "name": "Breath of the Dragon",
          "level": 3,
          "desc": "Replace an attack with cone or line of elemental damage, Dexterity save, proficiency bonus uses per long rest then ki."
        },
        {
          "name": "Wings Unfurled",
          "level": 3,
          "desc": "When using Step of the Wind, gain flying speed until end of turn, proficiency bonus uses per long rest."
        },
        {
          "name": "Aspect of the Wyrm",
          "level": 6,
          "desc": "Bonus action aura for one minute grants chosen elemental resistance to allies or frightens foes, limited uses."
        },
        {
          "name": "Ascendant Aspect",
          "level": 9,
          "desc": "Enhanced breath, 10 ft blindsight and damaging burst when activating aura."
        }
      ]
    }
  },
  "Ranger": {
    "Horizon Walker": {
      "emoji": "🌌",
      "desc": "Guard planar boundaries.",
      "features": [
        {
          "name": "Detect Portal",
          "level": 3,
          "desc": "Sense distance and direction to nearest planar portal within a mile once per rest."
        },
        {
          "name": "Planar Warrior",
          "level": 3,
          "desc": "Bonus action choose target within 30 ft; next weapon hit this turn converts damage to force and adds d8, increasing later."
        },
        {
          "name": "Ethereal Step",
          "level": 4,
          "desc": "Bonus action briefly enter Ethereal Plane until end of turn once per rest."
        },
        {
          "name": "Distant Strike",
          "level": 6,
          "desc": "Teleport 10 ft before each attack; if attacking two different creatures, make extra attack against third."
        },
        {
          "name": "Spectral Defense",
          "level": 8,
          "desc": "Reaction when hit by attack to gain resistance to that attack's damage."
        }
      ]
    },
    "Monster Slayer": {
      "emoji": "🗡️",
      "desc": "Study and counter supernatural prey.",
      "features": [
        {
          "name": "Hunter's Sense",
          "level": 3,
          "desc": "Action learn creature damage immunities, resistances and vulnerabilities; Wisdom modifier uses per long rest."
        },
        {
          "name": "Slayer's Prey",
          "level": 3,
          "desc": "Bonus action designate target; first weapon hit each turn adds d6."
        },
        {
          "name": "Supernatural Defense",
          "level": 4,
          "desc": "Add d6 to saves forced by prey and checks to escape its grapple."
        },
        {
          "name": "Magic-User's Nemesis",
          "level": 6,
          "desc": "Reaction attempt to stop visible creature casting or teleporting on failed Wisdom save, once per rest."
        },
        {
          "name": "Slayer's Counter",
          "level": 8,
          "desc": "Reaction weapon attack against prey forcing save; if hit, automatically succeed on save."
        }
      ]
    },
    "Fey Wanderer": {
      "emoji": "🦋",
      "desc": "Otherworldly charm and psychic strikes.",
      "features": [
        {
          "name": "Dreadful Strikes",
          "level": 3,
          "desc": "Once per turn per target add d4 psychic damage to weapon hit, later d6."
        },
        {
          "name": "Otherworldly Glamour",
          "level": 3,
          "desc": "Add Wisdom modifier to Charisma checks and gain one social skill."
        },
        {
          "name": "Beguiling Twist",
          "level": 4,
          "desc": "Advantage against charm/fear; reaction when creature succeeds against charm/fear to try charming or frightening another."
        },
        {
          "name": "Fey Reinforcements",
          "level": 6,
          "desc": "Cast Summon Fey without material components once per long rest; may forgo concentration for one-minute duration."
        },
        {
          "name": "Misty Wanderer",
          "level": 8,
          "desc": "Cast Misty Step without slot Wisdom modifier times per long rest; bring willing adjacent creature."
        }
      ]
    },
    "Swarmkeeper": {
      "emoji": "🐝",
      "desc": "Direct a supernatural swarm.",
      "features": [
        {
          "name": "Gathered Swarm",
          "level": 3,
          "desc": "After a hit once per turn, add d6 piercing, move target 15 ft on failed Strength save, or move yourself 5 ft."
        },
        {
          "name": "Swarmkeeper Magic",
          "level": 3,
          "desc": "Learn Mage Hand flavored as swarm and additional spells."
        },
        {
          "name": "Writhing Tide",
          "level": 4,
          "desc": "Bonus action fly 10 ft with hover for one minute, proficiency bonus uses per long rest."
        },
        {
          "name": "Mighty Swarm",
          "level": 6,
          "desc": "Increase damage to d8; moved targets may fall prone; personal movement grants half cover."
        },
        {
          "name": "Swarming Dispersal",
          "level": 8,
          "desc": "Reaction resist damage and teleport 30 ft, proficiency bonus uses per long rest."
        }
      ]
    },
    "Drakewarden": {
      "emoji": "🐉",
      "desc": "Bond with a growing draconic companion.",
      "features": [
        {
          "name": "Draconic Gift",
          "level": 3,
          "desc": "Thaumaturgy and Draconic language."
        },
        {
          "name": "Drake Companion",
          "level": 3,
          "desc": "Summon drake as action, command using bonus action; choose elemental essence, once per long rest or spend spell slot."
        },
        {
          "name": "Bond of Fang and Scale",
          "level": 4,
          "desc": "Drake grows Medium, gains flight and stronger bite; you resist its element and may ride it subject to flight restrictions."
        },
        {
          "name": "Drake's Breath",
          "level": 6,
          "desc": "You or drake exhale 30 ft cone dealing 8d6 elemental damage, Dexterity save, once per long rest or spend third-tier slot; scales later."
        },
        {
          "name": "Perfected Bond",
          "level": 8,
          "desc": "Drake grows Large, can carry you while flying, gains stronger bite; reaction grant resistance to damage to self or drake, proficiency bonus uses."
        }
      ]
    }
  },
  "Rogue": {
    "Mastermind": {
      "emoji": "♟️",
      "desc": "Manipulate information and coordinate others.",
      "features": [
        {
          "name": "Master of Intrigue",
          "level": 3,
          "desc": "Disguise and forgery kits, gaming set, two languages and mimic accents."
        },
        {
          "name": "Master of Tactics",
          "level": 3,
          "desc": "Help as bonus action; aid ally's attack against target within 30 ft if target can see or hear you."
        },
        {
          "name": "Insightful Manipulator",
          "level": 5,
          "desc": "After observing or interacting for one minute, compare selected mental abilities or class levels."
        },
        {
          "name": "Misdirection",
          "level": 7,
          "desc": "Reaction redirect attack targeting you to creature providing cover against it."
        },
        {
          "name": "Soul of Deceit",
          "level": 9,
          "desc": "Thought-reading cannot penetrate unless allowed; lie-detection magic cannot expose you."
        }
      ]
    },
    "Inquisitive": {
      "emoji": "🔍",
      "desc": "Observe, investigate and expose weakness.",
      "features": [
        {
          "name": "Ear for Deceit",
          "level": 3,
          "desc": "Treat Insight die rolls below 8 as 8 to detect lies."
        },
        {
          "name": "Eye for Detail",
          "level": 3,
          "desc": "Bonus action Perception to spot hidden creature/object or Investigation to uncover clues."
        },
        {
          "name": "Insightful Fighting",
          "level": 3,
          "desc": "Bonus action contested Insight vs Deception; success permits Sneak Attack against target without advantage for one minute, unless disadvantage."
        },
        {
          "name": "Steady Eye",
          "level": 5,
          "desc": "Advantage Perception and Investigation when moving no more than half speed."
        },
        {
          "name": "Unerring Eye",
          "level": 7,
          "desc": "Action sense illusions, shapeshifters and deceptive magic within 30 ft, Wisdom modifier uses per long rest."
        },
        {
          "name": "Eye for Weakness",
          "level": 9,
          "desc": "Sneak Attack deals extra 3d6 to Insightful Fighting target."
        }
      ]
    },
    "Scout": {
      "emoji": "🏕️",
      "desc": "Mobile wilderness skirmisher.",
      "features": [
        {
          "name": "Skirmisher",
          "level": 3,
          "desc": "Reaction move up to half speed without opportunity attacks when enemy ends turn within 5 ft."
        },
        {
          "name": "Survivalist",
          "level": 3,
          "desc": "Nature and Survival proficiency and expertise."
        },
        {
          "name": "Superior Mobility",
          "level": 5,
          "desc": "Increase walking and existing climbing/swimming speeds by 10 ft."
        },
        {
          "name": "Ambush Master",
          "level": 7,
          "desc": "Advantage on initiative; first target hit in first round grants advantage on attacks until next turn."
        },
        {
          "name": "Sudden Strike",
          "level": 9,
          "desc": "Bonus action extra attack after Attack action; may Sneak Attack a different target even if used this turn."
        }
      ]
    },
    "Phantom": {
      "emoji": "👻",
      "desc": "Borrow knowledge and power from the dead.",
      "features": [
        {
          "name": "Whispers of the Dead",
          "level": 3,
          "desc": "After rest gain one skill or tool proficiency from a spirit."
        },
        {
          "name": "Wails from the Grave",
          "level": 3,
          "desc": "After Sneak Attack, deal necrotic damage equal to half Sneak Attack dice (round up) to second creature within 30 ft; proficiency bonus uses per long rest."
        },
        {
          "name": "Tokens of the Departed",
          "level": 5,
          "desc": "Reaction create soul trinket from nearby dying creature; while held advantage on death and Con saves, consume for Wails or ask departed spirit a question."
        },
        {
          "name": "Ghost Walk",
          "level": 7,
          "desc": "Bonus action spectral form, flight and movement through creatures/objects; attackers have disadvantage, duration ten minutes; recharge or consume trinket."
        },
        {
          "name": "Death's Friend",
          "level": 9,
          "desc": "Wails damages initial target as well; gain a soul trinket on long rest if none."
        }
      ]
    },
    "Soulknife": {
      "emoji": "🧠",
      "desc": "Manifest psychic blades and mental links.",
      "features": [
        {
          "name": "Psionic Power",
          "level": 3,
          "desc": "Pool of psionic dice for Psi-Bolstered Knack on failed proficient checks and Psychic Whispers telepathy."
        },
        {
          "name": "Psychic Blades",
          "level": 3,
          "desc": "Manifest finesse thrown blade dealing 1d6 + ability modifier psychic; bonus attack with d4 blade after first; no physical trace."
        },
        {
          "name": "Soul Blades",
          "level": 5,
          "desc": "Spend psionic dice to add to missed psychic blade attacks or teleport to thrown blade."
        },
        {
          "name": "Psychic Veil",
          "level": 7,
          "desc": "Action invisibility up to an hour or until damage or forcing save, recharge or spend die."
        },
        {
          "name": "Rend Mind",
          "level": 9,
          "desc": "On psychic blade Sneak Attack force Wisdom save or stun for up to minute, repeating save; recharge or spend three dice."
        }
      ]
    }
  },
  "Sorcerer": {
    "Storm Sorcery": {
      "emoji": "⛈️",
      "desc": "Innate command of wind and lightning.",
      "features": [
        {
          "name": "Wind Speaker",
          "level": 1,
          "desc": "Speak Primordial and its dialects."
        },
        {
          "name": "Tempestuous Magic",
          "level": 1,
          "desc": "Bonus action before or after leveled spell fly 10 ft without opportunity attacks."
        },
        {
          "name": "Heart of the Storm",
          "level": 3,
          "desc": "Lightning/thunder resistance; casting qualifying spell damages chosen nearby creatures for half sorcerer level."
        },
        {
          "name": "Storm Guide",
          "level": 3,
          "desc": "Manipulate local rain and wind direction."
        },
        {
          "name": "Storm's Fury",
          "level": 7,
          "desc": "Reaction when hit in melee deal lightning equal to sorcerer level and push attacker on failed Strength save."
        },
        {
          "name": "Wind Soul",
          "level": 9,
          "desc": "Lightning/thunder immunity and 60 ft flight; sacrifice some personal flight to share flight with allies."
        }
      ]
    },
    "Aberrant Mind": {
      "emoji": "🌀",
      "desc": "Psionic and alien magic.",
      "features": [
        {
          "name": "Psionic Spells",
          "level": 1,
          "desc": "Additional psionic spells; after level gain may exchange eligible spells for divination or enchantment from sorcerer, warlock or wizard lists."
        },
        {
          "name": "Telepathic Speech",
          "level": 1,
          "desc": "Bonus action establish telepathy with one creature within 30 ft for sorcerer level minutes at Charisma modifier miles."
        },
        {
          "name": "Psionic Sorcery",
          "level": 3,
          "desc": "Cast Psionic Spells with sorcery points equal to spell level instead of slots, omitting most components."
        },
        {
          "name": "Psychic Defenses",
          "level": 3,
          "desc": "Psychic resistance and advantage against charm/fear."
        },
        {
          "name": "Revelation in Flesh",
          "level": 7,
          "desc": "Spend sorcery points to gain chosen adaptations for ten minutes, including see invisibility, flight, swimming or squeezing."
        },
        {
          "name": "Warping Implosion",
          "level": 9,
          "desc": "Action teleport up to 120 ft; creatures near departure save against force damage and pull; once per long rest or five sorcery points."
        }
      ]
    },
    "Clockwork Soul": {
      "emoji": "⚙️",
      "desc": "Restore cosmic order.",
      "features": [
        {
          "name": "Clockwork Magic",
          "level": 1,
          "desc": "Additional spells; after level gain may replace with abjuration or transmutation from sorcerer, warlock or wizard lists."
        },
        {
          "name": "Restore Balance",
          "level": 1,
          "desc": "Reaction cancel advantage or disadvantage on visible creature's roll within 60 ft, proficiency bonus uses per long rest."
        },
        {
          "name": "Bastion of Law",
          "level": 3,
          "desc": "Spend 1–5 sorcery points to grant ward with that many d8s, spend dice to reduce damage."
        },
        {
          "name": "Trance of Order",
          "level": 7,
          "desc": "Bonus action for minute, attacks against you cannot benefit from advantage; treat your attack/check/save d20 below 10 as 10; recharge or spend five points."
        },
        {
          "name": "Clockwork Cavalcade",
          "level": 9,
          "desc": "Action summon spirits to distribute 100 HP healing, repair objects and end spells up to 6th level in area; recharge or spend seven points."
        }
      ]
    }
  },
  "Warlock": {
    "The Undying": {
      "emoji": "💀",
      "desc": "A patron who refuses death.",
      "features": [
        {
          "name": "Among the Dead",
          "level": 1,
          "desc": "Spare the Dying cantrip, advantage against disease; undead may need Wisdom save to attack you directly unless provoked."
        },
        {
          "name": "Defy Death",
          "level": 3,
          "desc": "Regain d8 + Con HP when succeeding on death save or stabilizing creature with Spare the Dying, once per long rest."
        },
        {
          "name": "Undying Nature",
          "level": 5,
          "desc": "No need for food, drink, breath or sleep; age slowly and cannot be magically aged."
        },
        {
          "name": "Indestructible Life",
          "level": 7,
          "desc": "Bonus action regain d8 + warlock level HP and reattach severed limb, once per rest."
        }
      ]
    },
    "The Celestial": {
      "emoji": "🌟",
      "desc": "Pact with radiant celestial powers.",
      "features": [
        {
          "name": "Bonus Cantrips",
          "level": 1,
          "desc": "Light and Sacred Flame."
        },
        {
          "name": "Healing Light",
          "level": 1,
          "desc": "Pool of d6s equal to warlock level +1; bonus action heal within 60 ft, up to Charisma modifier dice per use."
        },
        {
          "name": "Radiant Soul",
          "level": 3,
          "desc": "Radiant resistance; add Charisma to one radiant or fire damage roll of spell against one target."
        },
        {
          "name": "Celestial Resistance",
          "level": 5,
          "desc": "After rest gain temporary HP and grant allies lesser temporary HP."
        },
        {
          "name": "Searing Vengeance",
          "level": 7,
          "desc": "Instead of death save, regain half max HP, stand and deal radiant damage/blind chosen nearby foes, once per long rest."
        }
      ]
    },
    "The Fathomless": {
      "emoji": "🐙",
      "desc": "Pact with a power of the deep.",
      "features": [
        {
          "name": "Tentacle of the Deeps",
          "level": 1,
          "desc": "Bonus action summon tentacle for minute; melee spell attack cold damage and slow, command as bonus action; proficiency bonus uses per long rest."
        },
        {
          "name": "Gift of the Sea",
          "level": 1,
          "desc": "40 ft swim speed and breathe underwater."
        },
        {
          "name": "Oceanic Soul",
          "level": 3,
          "desc": "Cold resistance and mutual speech underwater."
        },
        {
          "name": "Guardian Coil",
          "level": 3,
          "desc": "Reaction reduce damage to creature near tentacle by d8, later 2d8."
        },
        {
          "name": "Grasping Tentacles",
          "level": 5,
          "desc": "Learn Evard's Black Tentacles, free cast per long rest and temporary HP; damage cannot break concentration on it."
        },
        {
          "name": "Fathomless Plunge",
          "level": 7,
          "desc": "Teleport yourself and willing nearby creatures to body of water within mile, once per rest."
        }
      ]
    },
    "The Genie": {
      "emoji": "🧞",
      "desc": "Pact with a dao, djinni, efreeti or marid.",
      "features": [
        {
          "name": "Genie's Vessel",
          "level": 1,
          "desc": "Choose genie kind and tiny vessel; enter extradimensional refuge once per long rest for limited duration."
        },
        {
          "name": "Genie's Wrath",
          "level": 1,
          "desc": "Once per turn on attack hit add proficiency bonus damage of chosen type: dao bludgeoning, djinni thunder, efreeti fire or marid cold."
        },
        {
          "name": "Elemental Gift",
          "level": 3,
          "desc": "Resistance matching genie type; bonus action flight with hover for ten minutes, proficiency bonus uses per long rest."
        },
        {
          "name": "Sanctuary Vessel",
          "level": 5,
          "desc": "Bring willing allies into vessel; ten-minute short rest and additional healing from Hit Dice."
        },
        {
          "name": "Limited Wish",
          "level": 7,
          "desc": "Ask patron to duplicate action-casting spell of 6th level or lower without requirements; recharge after 1d4 long rests."
        }
      ]
    },
    "The Undead": {
      "emoji": "🦴",
      "desc": "Pact with an undead power.",
      "features": [
        {
          "name": "Form of Dread",
          "level": 1,
          "desc": "Bonus action transform for minute, gain d10 + warlock level temporary HP, immunity to fear, and once per turn force Wisdom save on hit or frighten; proficiency bonus uses per long rest."
        },
        {
          "name": "Grave Touched",
          "level": 3,
          "desc": "No need for food, drink or breath; change attack damage to necrotic once per turn, extra damage die during Form of Dread."
        },
        {
          "name": "Necrotic Husk",
          "level": 5,
          "desc": "Necrotic resistance or immunity while transformed; reaction on 0 HP to stay at 1 and erupt in necrotic damage, exhaustion and recharge."
        },
        {
          "name": "Spirit Projection",
          "level": 7,
          "desc": "Project spirit for up to hour with concentration, flight and movement through objects; necrotic healing and resistances, once per long rest."
        }
      ]
    }
  },
  "Wizard": {
    "School of Conjuration": {
      "emoji": "🌀",
      "desc": "Summon matter and creatures.",
      "features": [
        {
          "name": "Conjuration Savant",
          "level": 2,
          "desc": "Half time and gold to copy conjuration spells."
        },
        {
          "name": "Minor Conjuration",
          "level": 2,
          "desc": "Action create visible nonmagical object of limited size/weight for up to hour; disappears if damaged or used to damage."
        },
        {
          "name": "Benign Transposition",
          "level": 3,
          "desc": "Action teleport up to 30 ft or swap with willing creature; recharge on long rest or leveled conjuration spell."
        },
        {
          "name": "Focused Conjuration",
          "level": 5,
          "desc": "Damage cannot break concentration on conjuration spells."
        },
        {
          "name": "Durable Summons",
          "level": 7,
          "desc": "Summoned creatures created by conjuration spells gain 30 temporary HP."
        }
      ]
    },
    "School of Enchantment": {
      "emoji": "🌀",
      "desc": "Bend attention and minds.",
      "features": [
        {
          "name": "Enchantment Savant",
          "level": 2,
          "desc": "Half time and gold to copy enchantment spells."
        },
        {
          "name": "Hypnotic Gaze",
          "level": 2,
          "desc": "Action charm and incapacitate adjacent creature on failed Wisdom save; maintain with actions, ends on damage or distance, once per target per long rest."
        },
        {
          "name": "Instinctive Charm",
          "level": 3,
          "desc": "Reaction redirect attack to another nearby target on failed Wisdom save, once per attacker per rest."
        },
        {
          "name": "Split Enchantment",
          "level": 5,
          "desc": "Single-target enchantment spells of level 1 or higher can target a second creature."
        },
        {
          "name": "Alter Memories",
          "level": 7,
          "desc": "Modify awareness of being charmed and erase limited memories on failed saves."
        }
      ]
    },
    "School of Illusion": {
      "emoji": "🎭",
      "desc": "Shape convincing sensory falsehoods.",
      "features": [
        {
          "name": "Illusion Savant",
          "level": 2,
          "desc": "Half time and gold to copy illusion spells."
        },
        {
          "name": "Improved Minor Illusion",
          "level": 2,
          "desc": "Learn Minor Illusion and combine sound and image in one casting."
        },
        {
          "name": "Malleable Illusions",
          "level": 3,
          "desc": "Action alter an ongoing illusion with duration at least minute within spell parameters."
        },
        {
          "name": "Illusory Self",
          "level": 5,
          "desc": "Reaction create illusory duplicate to cause attack to miss once per rest."
        },
        {
          "name": "Illusory Reality",
          "level": 7,
          "desc": "Bonus action make one nonmagical inanimate illusion object real for one minute; cannot directly harm."
        }
      ]
    },
    "School of Transmutation": {
      "emoji": "⚗️",
      "desc": "Transform matter and bodies.",
      "features": [
        {
          "name": "Transmutation Savant",
          "level": 2,
          "desc": "Half time and gold to copy transmutation spells."
        },
        {
          "name": "Minor Alchemy",
          "level": 2,
          "desc": "Temporarily transform limited wood, stone, iron, copper or silver into another listed material with ritual work."
        },
        {
          "name": "Transmuter's Stone",
          "level": 3,
          "desc": "Create stone after eight hours; choose darkvision, speed, Constitution save proficiency or elemental resistance; change benefit with leveled transmutation spells."
        },
        {
          "name": "Shapechanger",
          "level": 5,
          "desc": "Learn Polymorph and cast on self into beast CR 1 or lower once per rest without slot."
        },
        {
          "name": "Master Transmuter",
          "level": 7,
          "desc": "Consume stone for major transformation, full restoration, Raise Dead or cosmetic age reversal."
        }
      ]
    },
    "Bladesinging": {
      "emoji": "🗡️",
      "desc": "Combine swordplay and arcane defense.",
      "features": [
        {
          "name": "Training in War and Song",
          "level": 2,
          "desc": "Light armor, one one-handed melee weapon and Performance proficiency."
        },
        {
          "name": "Bladesong",
          "level": 2,
          "desc": "Bonus action for minute grants Intelligence to AC and concentration saves, +10 ft speed and Acrobatics advantage; proficiency bonus uses per long rest, ends with medium/heavy armor or shield."
        },
        {
          "name": "Extra Attack",
          "level": 3,
          "desc": "Attack twice, may replace one attack with cantrip."
        },
        {
          "name": "Song of Defense",
          "level": 5,
          "desc": "Reaction spend spell slot to reduce damage by five times slot level during Bladesong."
        },
        {
          "name": "Song of Victory",
          "level": 7,
          "desc": "Add Intelligence modifier to melee weapon damage while Bladesong active."
        }
      ]
    },
    "War Magic": {
      "emoji": "🛡️",
      "desc": "Defensive magic and battlefield readiness.",
      "features": [
        {
          "name": "Arcane Deflection",
          "level": 2,
          "desc": "Reaction +2 AC against attack or +4 on failed save; only cantrips until end of next turn."
        },
        {
          "name": "Tactical Wit",
          "level": 2,
          "desc": "Add Intelligence modifier to initiative."
        },
        {
          "name": "Power Surge",
          "level": 3,
          "desc": "Gain force-damage surges by countering/dispelling spells, add half wizard level force once per turn when wizard spell damages target."
        },
        {
          "name": "Durable Magic",
          "level": 5,
          "desc": "While concentrating, +2 AC and all saves."
        },
        {
          "name": "Deflecting Shroud",
          "level": 7,
          "desc": "Using Arcane Deflection deals force damage to up to three nearby creatures equal to half wizard level."
        }
      ]
    },
    "Chronurgy Magic": {
      "emoji": "⏳",
      "desc": "Manipulate the passage of time.",
      "features": [
        {
          "name": "Chronal Shift",
          "level": 2,
          "desc": "Reaction force visible creature within 30 ft to reroll attack/check/save after outcome, twice per long rest."
        },
        {
          "name": "Temporal Awareness",
          "level": 2,
          "desc": "Add Intelligence modifier to initiative."
        },
        {
          "name": "Momentary Stasis",
          "level": 3,
          "desc": "Action force Large or smaller creature to make Con save or become incapacitated with speed 0 until end next turn or damage; Intelligence modifier uses per long rest."
        },
        {
          "name": "Arcane Abeyance",
          "level": 5,
          "desc": "Store qualifying spell of 4th level or lower in mote for an hour; another creature can release it, once per rest."
        },
        {
          "name": "Convergent Future",
          "level": 7,
          "desc": "Reaction decide minimum successful roll or one less for visible attack/check/save, take exhaustion removable only by long rest."
        }
      ]
    },
    "Graviturgy Magic": {
      "emoji": "🌌",
      "desc": "Manipulate gravity and mass.",
      "features": [
        {
          "name": "Adjust Density",
          "level": 2,
          "desc": "Action alter density of Large or smaller target for up to minute with concentration: lighter improves movement and jump but disadvantages Str; heavier reverses effects."
        },
        {
          "name": "Gravity Well",
          "level": 3,
          "desc": "When spell affects target, move it 5 ft if willing, hit or failed save."
        },
        {
          "name": "Violent Attraction",
          "level": 5,
          "desc": "Reaction add d10 to weapon hit or 2d10 to fall damage, Intelligence modifier uses per long rest."
        },
        {
          "name": "Event Horizon",
          "level": 7,
          "desc": "Action create intense gravity for minute with concentration; nearby enemies save against force damage and movement restrictions, once per long rest or spend qualifying slot."
        }
      ]
    },
    "Order of Scribes": {
      "emoji": "📚",
      "desc": "Awaken a sentient spellbook.",
      "features": [
        {
          "name": "Wizardly Quill",
          "level": 2,
          "desc": "Conjure magical quill; copy spells in two minutes per spell level."
        },
        {
          "name": "Awakened Spellbook",
          "level": 2,
          "desc": "Use book as focus; change spell damage to type from another spell of same slot level in book; cast one ritual at normal casting time per long rest."
        },
        {
          "name": "Manifest Mind",
          "level": 3,
          "desc": "Bonus action manifest spellbook's mind with senses; cast through it limited times, move it with bonus action."
        },
        {
          "name": "Master Scrivener",
          "level": 5,
          "desc": "After long rest create one enhanced scroll of first- or second-level spell, usable by you; halve time and gold for crafting spell scrolls."
        },
        {
          "name": "One with the Word",
          "level": 7,
          "desc": "While mind manifested, advantage Arcana; reaction avoid damage by temporarily sacrificing spells from book totaling 3d6 levels, once per long rest."
        }
      ]
    }
  }
};
export const ADDITIONAL_BONUS_SPELLS = {
  "Cleric": {
    "Knowledge Domain": {
      "1": [
        "Command",
        "Identify"
      ],
      "2": [
        "Augury",
        "Suggestion"
      ],
      "3": [
        "Nondetection",
        "Speak with Dead"
      ],
      "4": [
        "Arcane Eye",
        "Confusion"
      ],
      "5": [
        "Legend Lore",
        "Scrying"
      ]
    },
    "Nature Domain": {
      "1": [
        "Animal Friendship",
        "Speak with Animals"
      ],
      "2": [
        "Barkskin",
        "Spike Growth"
      ],
      "3": [
        "Plant Growth",
        "Wind Wall"
      ],
      "4": [
        "Dominate Beast",
        "Grasping Vine"
      ],
      "5": [
        "Insect Plague",
        "Tree Stride"
      ]
    },
    "Tempest Domain": {
      "1": [
        "Fog Cloud",
        "Thunderwave"
      ],
      "2": [
        "Gust of Wind",
        "Shatter"
      ],
      "3": [
        "Call Lightning",
        "Sleet Storm"
      ],
      "4": [
        "Control Water",
        "Ice Storm"
      ],
      "5": [
        "Destructive Wave",
        "Insect Plague"
      ]
    },
    "Trickery Domain": {
      "1": [
        "Charm Person",
        "Disguise Self"
      ],
      "2": [
        "Mirror Image",
        "Pass Without Trace"
      ],
      "3": [
        "Blink",
        "Dispel Magic"
      ],
      "4": [
        "Dimension Door",
        "Polymorph"
      ],
      "5": [
        "Dominate Person",
        "Modify Memory"
      ]
    },
    "Arcana Domain": {
      "1": [
        "Detect Magic",
        "Magic Missile"
      ],
      "2": [
        "Magic Weapon",
        "Nystul's Magic Aura"
      ],
      "3": [
        "Dispel Magic",
        "Magic Circle"
      ],
      "4": [
        "Arcane Eye",
        "Leomund's Secret Chest"
      ],
      "5": [
        "Planar Binding",
        "Teleportation Circle"
      ]
    },
    "Forge Domain": {
      "1": [
        "Identify",
        "Searing Smite"
      ],
      "2": [
        "Heat Metal",
        "Magic Weapon"
      ],
      "3": [
        "Elemental Weapon",
        "Protection from Energy"
      ],
      "4": [
        "Fabricate",
        "Wall of Fire"
      ],
      "5": [
        "Animate Objects",
        "Creation"
      ]
    },
    "Grave Domain": {
      "1": [
        "Bane",
        "False Life"
      ],
      "2": [
        "Gentle Repose",
        "Ray of Enfeeblement"
      ],
      "3": [
        "Revivify",
        "Vampiric Touch"
      ],
      "4": [
        "Blight",
        "Death Ward"
      ],
      "5": [
        "Antilife Shell",
        "Raise Dead"
      ]
    },
    "Order Domain": {
      "1": [
        "Command",
        "Heroism"
      ],
      "2": [
        "Hold Person",
        "Zone of Truth"
      ],
      "3": [
        "Mass Healing Word",
        "Slow"
      ],
      "4": [
        "Compulsion",
        "Locate Creature"
      ],
      "5": [
        "Commune",
        "Dominate Person"
      ]
    },
    "Peace Domain": {
      "1": [
        "Heroism",
        "Sanctuary"
      ],
      "2": [
        "Aid",
        "Warding Bond"
      ],
      "3": [
        "Beacon of Hope",
        "Sending"
      ],
      "4": [
        "Aura of Purity",
        "Otiluke's Resilient Sphere"
      ],
      "5": [
        "Greater Restoration",
        "Rary's Telepathic Bond"
      ]
    },
    "Twilight Domain": {
      "1": [
        "Faerie Fire",
        "Sleep"
      ],
      "2": [
        "Moonbeam",
        "See Invisibility"
      ],
      "3": [
        "Aura of Vitality",
        "Leomund's Tiny Hut"
      ],
      "4": [
        "Aura of Life",
        "Greater Invisibility"
      ],
      "5": [
        "Circle of Power",
        "Mislead"
      ]
    },
    "Death Domain": {
      "1": [
        "False Life",
        "Ray of Sickness"
      ],
      "2": [
        "Blindness/Deafness",
        "Ray of Enfeeblement"
      ],
      "3": [
        "Animate Dead",
        "Vampiric Touch"
      ],
      "4": [
        "Blight",
        "Death Ward"
      ],
      "5": [
        "Antilife Shell",
        "Cloudkill"
      ]
    }
  },
  "Ranger": {
    "Horizon Walker": {
      "3": [
        "Protection from Evil and Good"
      ],
      "4": [
        "Misty Step"
      ],
      "5": [
        "Haste"
      ],
      "7": [
        "Banishment"
      ],
      "9": [
        "Teleportation Circle"
      ]
    },
    "Monster Slayer": {
      "3": [
        "Protection from Evil and Good"
      ],
      "4": [
        "Zone of Truth"
      ],
      "5": [
        "Magic Circle"
      ],
      "7": [
        "Banishment"
      ],
      "9": [
        "Hold Monster"
      ]
    },
    "Fey Wanderer": {
      "3": [
        "Charm Person"
      ],
      "4": [
        "Misty Step"
      ],
      "5": [
        "Dispel Magic"
      ],
      "7": [
        "Dimension Door"
      ],
      "9": [
        "Mislead"
      ]
    },
    "Swarmkeeper": {
      "3": [
        "Faerie Fire",
        "Mage Hand"
      ],
      "4": [
        "Web"
      ],
      "5": [
        "Gaseous Form"
      ],
      "7": [
        "Arcane Eye"
      ],
      "9": [
        "Insect Plague"
      ]
    }
  },
  "Sorcerer": {
    "Aberrant Mind": {
      "1": [
        "Arms of Hadar",
        "Dissonant Whispers",
        "Mind Sliver"
      ],
      "2": [
        "Calm Emotions",
        "Detect Thoughts"
      ],
      "3": [
        "Hunger of Hadar",
        "Sending"
      ],
      "4": [
        "Evard's Black Tentacles",
        "Summon Aberration"
      ],
      "5": [
        "Rary's Telepathic Bond",
        "Telekinesis"
      ]
    },
    "Clockwork Soul": {
      "1": [
        "Alarm",
        "Protection from Evil and Good"
      ],
      "2": [
        "Aid",
        "Lesser Restoration"
      ],
      "3": [
        "Dispel Magic",
        "Protection from Energy"
      ],
      "4": [
        "Freedom of Movement",
        "Summon Construct"
      ],
      "5": [
        "Greater Restoration",
        "Wall of Force"
      ]
    }
  },
  "Druid": {
    "Circle of Wildfire": {
      "2": [
        "Burning Hands",
        "Cure Wounds",
        "Flaming Sphere",
        "Scorching Ray"
      ],
      "3": [
        "Plant Growth",
        "Revivify"
      ],
      "4": [
        "Aura of Life",
        "Fire Shield"
      ],
      "5": [
        "Flame Strike",
        "Mass Cure Wounds"
      ]
    }
  },
  "Warlock": {
    "The Celestial": {
      "1": [
        "Light",
        "Sacred Flame"
      ]
    },
    "The Fathomless": {
      "5": [
        "Evard's Black Tentacles"
      ]
    },
    "The Undying": {
      "1": [
        "Spare the Dying"
      ]
    }
  },
  "Monk": {
    "Way of the Sun Soul": {
      "3": [
        "Burning Hands"
      ]
    }
  },
  "Barbarian": {
    "Path of the Ancestral Guardian": {
      "5": [
        "Augury",
        "Clairvoyance"
      ]
    }
  },
  "Bard": {
    "College of Spirits": {
      "3": [
        "Guidance"
      ]
    }
  }
};
export const ADDITIONAL_EXPANDED_SPELLS = {
  "Warlock": {
    "The Undying": {
      "1": [
        "False Life",
        "Ray of Sickness"
      ],
      "2": [
        "Blindness/Deafness",
        "Silence"
      ],
      "3": [
        "Feign Death",
        "Speak with Dead"
      ],
      "4": [
        "Aura of Life",
        "Death Ward"
      ],
      "5": [
        "Contagion",
        "Legend Lore"
      ]
    },
    "The Celestial": {
      "1": [
        "Cure Wounds",
        "Guiding Bolt"
      ],
      "2": [
        "Flaming Sphere",
        "Lesser Restoration"
      ],
      "3": [
        "Daylight",
        "Revivify"
      ],
      "4": [
        "Guardian of Faith",
        "Wall of Fire"
      ],
      "5": [
        "Flame Strike",
        "Greater Restoration"
      ]
    },
    "The Fathomless": {
      "1": [
        "Create or Destroy Water",
        "Thunderwave"
      ],
      "2": [
        "Gust of Wind",
        "Silence"
      ],
      "3": [
        "Lightning Bolt",
        "Sleet Storm"
      ],
      "4": [
        "Control Water",
        "Summon Elemental"
      ],
      "5": [
        "Bigby's Hand",
        "Cone of Cold"
      ]
    },
    "The Undead": {
      "1": [
        "Bane",
        "False Life"
      ],
      "2": [
        "Blindness/Deafness",
        "Phantasmal Force"
      ],
      "3": [
        "Phantom Steed",
        "Speak with Dead"
      ],
      "4": [
        "Death Ward",
        "Greater Invisibility"
      ],
      "5": [
        "Antilife Shell",
        "Cloudkill"
      ]
    },
    "The Genie": {
      "1": [
        "Detect Evil and Good"
      ],
      "2": [
        "Phantasmal Force"
      ],
      "3": [
        "Create Food and Water"
      ],
      "4": [
        "Phantasmal Killer"
      ],
      "5": [
        "Creation"
      ]
    }
  }
};
