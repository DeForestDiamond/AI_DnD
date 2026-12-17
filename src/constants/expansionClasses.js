// Original, narrative-first adaptations for the game's compressed ten-level classes.
// Inspired by 5e/third-party class concepts; not reproductions of publisher rules.
// All resource limits are DM-adjudicated, like the game's existing classes.
export const EXPANSION_CLASSES = {
  "Psion": {
    "emoji": "🧠",
    "desc": "Intelligence-driven psionicist who shapes thought, force and space.",
    "stats": {
      "str": 8,
      "dex": 12,
      "con": 13,
      "int": 17,
      "wis": 14,
      "cha": 10
    },
    "hpBase": 6,
    "hpPerLevel": 4,
    "equipment": {
      "mainhand": "Dagger"
    },
    "inventory": [
      "Component Pouch",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Mind Reserve",
        "role": "utility",
        "desc": "Psi points equal to 3 + twice Psion class level; replenish on long rest, recover proficiency bonus once per short rest. Intelligence sets power DC (8 + proficiency + Int). Psionic powers here are not spells.",
        "level": 1
      },
      {
        "name": "Psychic Lance",
        "role": "damage",
        "desc": "Spend 1 psi point as action; target within 60 ft makes Intelligence save or takes 2d6 psychic damage, half on success.",
        "level": 1
      },
      {
        "name": "Kinetic Hand",
        "role": "utility",
        "desc": "Manipulate an unattended object up to 10 lb within 30 ft without spending psi; no attacks.",
        "level": 1
      },
      {
        "name": "Mental Link",
        "role": "utility",
        "desc": "Spend 1 psi point to communicate telepathically with a willing creature within 60 ft for 10 minutes.",
        "level": 2
      },
      {
        "name": "Force Barrier",
        "role": "defense",
        "desc": "Reaction spend 2 psi to reduce damage by 2d8 + Int modifier.",
        "level": 3
      },
      {
        "name": "Mind Thrust",
        "role": "control",
        "desc": "Spend 2 psi to push or pull a Large or smaller creature 15 ft on failed Strength save.",
        "level": 4
      },
      {
        "name": "Psychic Expansion",
        "role": "damage",
        "desc": "Spend 3 psi to affect up to three targets within 60 ft with 4d6 psychic damage, Intelligence save for half.",
        "level": 5
      },
      {
        "name": "Astral Step",
        "role": "utility",
        "desc": "Spend 3 psi to teleport to visible unoccupied space within 60 ft.",
        "level": 6
      },
      {
        "name": "Mental Bastion",
        "role": "defense",
        "desc": "Gain psychic resistance; spend 2 psi as reaction to reroll a failed Int, Wis or Cha save.",
        "level": 7
      },
      {
        "name": "Telekinetic Mastery",
        "role": "control",
        "desc": "Spend 4 psi; concentrate for up to 1 minute to restrain or move a Large or smaller creature on failed Strength saves, repeated each turn.",
        "level": 8
      },
      {
        "name": "Psionic Dominion",
        "role": "control",
        "desc": "Spend 5 psi to incapacitate one creature for up to 1 minute on failed Int save; repeat save at end of turns and when damaged.",
        "level": 9
      },
      {
        "name": "Mind Beyond Matter",
        "role": "utility",
        "desc": "Once per long rest, recover half maximum psi as an action; for the next minute gain flight 40 ft and telepathy 120 ft.",
        "level": 10
      }
    ],
    "subclasses": {
      "Telepath": {
        "emoji": "🧠",
        "desc": "Mental communication and psychic pressure.",
        "features": [
          {
            "name": "Telepath Initiate",
            "level": 3,
            "desc": "Read surface thoughts of a willing creature or one failing an Intelligence save; 1 psi, concentration up to 1 minute."
          },
          {
            "name": "Telepath Adept",
            "level": 6,
            "desc": "Spend 2 psi as reaction to protect an ally within 60 ft from charm or fear with a reroll."
          },
          {
            "name": "Telepath Master",
            "level": 9,
            "desc": "Spend 4 psi to link up to six willing minds for an hour; they may share sensory impressions."
          }
        ]
      },
      "Telekinetic": {
        "emoji": "🌀",
        "desc": "Force, motion and physical manipulation.",
        "features": [
          {
            "name": "Telekinetic Initiate",
            "level": 3,
            "desc": "Kinetic Hand can move up to 50 lb; Mind Thrust moves targets an additional 10 ft."
          },
          {
            "name": "Telekinetic Adept",
            "level": 6,
            "desc": "Spend 2 psi to hold a willing creature aloft for up to 1 minute, concentration."
          },
          {
            "name": "Telekinetic Master",
            "level": 9,
            "desc": "Once per turn add Int modifier force damage to a damaging psionic power."
          }
        ]
      },
      "Metamorph": {
        "emoji": "🧬",
        "desc": "Shape the body through mental focus.",
        "features": [
          {
            "name": "Metamorph Initiate",
            "level": 3,
            "desc": "Spend 1 psi to change appearance for an hour without changing size or abilities."
          },
          {
            "name": "Metamorph Adept",
            "level": 6,
            "desc": "Spend 2 psi to gain climb or swim speed and water breathing for 10 minutes."
          },
          {
            "name": "Metamorph Master",
            "level": 9,
            "desc": "Spend 4 psi to transform for 1 minute, gaining resistance to physical damage and +10 ft speed."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Talent": {
    "emoji": "🔮",
    "desc": "A mental prodigy who draws on escalating strain instead of spell slots.",
    "stats": {
      "str": 8,
      "dex": 12,
      "con": 14,
      "int": 17,
      "wis": 13,
      "cha": 10
    },
    "hpBase": 6,
    "hpPerLevel": 4,
    "equipment": {
      "mainhand": "Quarterstaff"
    },
    "inventory": [
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Mental Strain",
        "role": "utility",
        "desc": "Start with 0 strain; capacity equals Talent level + proficiency bonus. Powers add their stated strain and cannot exceed capacity. Short rest removes proficiency bonus strain; long rest clears all. Intelligence sets power DC. These are not spells.",
        "level": 1
      },
      {
        "name": "Mind Spark",
        "role": "damage",
        "desc": "Action, gain 1 strain: target within 60 ft makes Int save against 2d6 psychic damage, half on success.",
        "level": 1
      },
      {
        "name": "Empathic Sense",
        "role": "utility",
        "desc": "Sense strong emotions of visible creatures within 30 ft; this is not mind reading.",
        "level": 1
      },
      {
        "name": "Psychic Deflection",
        "role": "defense",
        "desc": "Reaction gain 1 strain to add +3 AC against one attack.",
        "level": 2
      },
      {
        "name": "Spatial Slip",
        "role": "utility",
        "desc": "Bonus action gain 2 strain to teleport 30 ft to visible empty space.",
        "level": 3
      },
      {
        "name": "Kinetic Burst",
        "role": "control",
        "desc": "Gain 2 strain; creatures in 15 ft cone make Strength save or take 3d6 force and move 10 ft, half damage on success.",
        "level": 4
      },
      {
        "name": "Sustained Focus",
        "role": "defense",
        "desc": "Once per rest remove 2 strain as a bonus action.",
        "level": 5
      },
      {
        "name": "Cerebral Shield",
        "role": "defense",
        "desc": "Gain psychic resistance; gain 1 strain to give an ally advantage on a mental save as reaction.",
        "level": 6
      },
      {
        "name": "Psionic Overload",
        "role": "damage",
        "desc": "Gain 3 strain to deal 6d6 psychic damage in 20 ft radius within 60 ft, Int save half.",
        "level": 7
      },
      {
        "name": "Thought Projection",
        "role": "utility",
        "desc": "Gain 3 strain to create a remote sensory projection up to 300 ft for 10 minutes, concentration.",
        "level": 8
      },
      {
        "name": "Reality Pressure",
        "role": "control",
        "desc": "Gain 4 strain to restrain a creature on failed Strength save for up to 1 minute; repeated saves end effect.",
        "level": 9
      },
      {
        "name": "Limitless Focus",
        "role": "utility",
        "desc": "Once per long rest clear all strain as an action and gain advantage on mental saves for a minute.",
        "level": 10
      }
    ],
    "subclasses": {
      "Chronokinetic": {
        "emoji": "⏳",
        "desc": "Manipulate moments and timing.",
        "features": [
          {
            "name": "Chronokinetic Initiate",
            "level": 3,
            "desc": "Gain 1 strain as reaction to add or subtract 1d4 from an initiative or attack roll before result."
          },
          {
            "name": "Chronokinetic Adept",
            "level": 6,
            "desc": "Gain 2 strain to halve a creature's movement on failed Wisdom save for a minute, repeated saves."
          },
          {
            "name": "Chronokinetic Master",
            "level": 9,
            "desc": "Once per long rest take an extra action on your turn; it cannot grant another extra action."
          }
        ]
      },
      "Telepathic Savant": {
        "emoji": "🗣️",
        "desc": "Reach across minds.",
        "features": [
          {
            "name": "Telepathic Savant Initiate",
            "level": 3,
            "desc": "Telepathically speak to willing creatures within 60 ft."
          },
          {
            "name": "Telepathic Savant Adept",
            "level": 6,
            "desc": "Gain 2 strain to make a creature frightened on failed Wisdom save for a minute; repeat saves."
          },
          {
            "name": "Telepathic Savant Master",
            "level": 9,
            "desc": "Gain 3 strain to communicate with willing creatures within a mile for ten minutes."
          }
        ]
      },
      "Psychokinetic": {
        "emoji": "🪨",
        "desc": "Shape the battlefield through raw mental force.",
        "features": [
          {
            "name": "Psychokinetic Initiate",
            "level": 3,
            "desc": "Mind Spark may deal force instead of psychic damage."
          },
          {
            "name": "Psychokinetic Adept",
            "level": 6,
            "desc": "Gain 2 strain to raise temporary half cover for an ally within 30 ft for a minute."
          },
          {
            "name": "Psychokinetic Master",
            "level": 9,
            "desc": "Kinetic Burst deals an extra 2d6 force damage."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Apothecary": {
    "emoji": "⚗️",
    "desc": "Occult physician and alchemical spellcaster using remedies, toxins and mutation.",
    "stats": {
      "str": 8,
      "dex": 13,
      "con": 14,
      "int": 17,
      "wis": 12,
      "cha": 10
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Dagger",
      "armor": "Leather Armor"
    },
    "inventory": [
      "Herbalism Kit",
      "Component Pouch",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Reagent Kit",
        "role": "utility",
        "desc": "After a long rest prepare 2 + Int modifier (minimum 1) fantasy reagents; they expire at next long rest. Int-based spells; save DC 8 + proficiency + Int.",
        "level": 1
      },
      {
        "name": "Field Remedy",
        "role": "healing",
        "desc": "Spend a reagent and action to heal touched creature 1d8 + Int HP.",
        "level": 1
      },
      {
        "name": "Alchemical Diagnosis",
        "role": "utility",
        "desc": "Identify supernatural diseases, curses and poisons with appropriate Medicine or Arcana checks.",
        "level": 1
      },
      {
        "name": "Corrosive Flask",
        "role": "damage",
        "desc": "Spend reagent; target within 30 ft makes Dex save against 2d6 acid, half on success.",
        "level": 2
      },
      {
        "name": "Protective Elixir",
        "role": "defense",
        "desc": "Spend reagent to grant resistance to acid or poison for 10 minutes.",
        "level": 3
      },
      {
        "name": "Improved Reagents",
        "role": "utility",
        "desc": "Prepare two additional reagents per long rest; Field Remedy heals an extra 1d8.",
        "level": 4
      },
      {
        "name": "Neutralizing Draught",
        "role": "healing",
        "desc": "Spend reagent to end poisoned condition or suppress a nonmagical disease for one hour.",
        "level": 5
      },
      {
        "name": "Mutagenic Adaptation",
        "role": "utility",
        "desc": "Spend reagent to gain climbing or swimming speed, or darkvision 60 ft, for an hour.",
        "level": 6
      },
      {
        "name": "Potent Concoction",
        "role": "damage",
        "desc": "Corrosive Flask deals 4d6 acid; Field Remedy heals 3d8 + Int.",
        "level": 7
      },
      {
        "name": "Emergency Treatment",
        "role": "healing",
        "desc": "Reaction spend two reagents to restore a nearby ally reduced to 0 HP to 1 HP, once per rest.",
        "level": 8
      },
      {
        "name": "Grand Formula",
        "role": "utility",
        "desc": "Spend two reagents to grant a willing creature two adaptations from your class for an hour.",
        "level": 9
      },
      {
        "name": "Master Apothecary",
        "role": "healing",
        "desc": "Once per long rest recover all spent reagents on a short rest; remedies heal an additional d8.",
        "level": 10
      }
    ],
    "subclasses": {
      "Mutagenist": {
        "emoji": "🧬",
        "desc": "Experiment with unstable biological adaptations.",
        "features": [
          {
            "name": "Mutagenist Initiate",
            "level": 3,
            "desc": "Spend reagent to grow claws (1d6 + Str slashing) or gain +1 AC for 10 minutes."
          },
          {
            "name": "Mutagenist Adept",
            "level": 6,
            "desc": "Choose two adaptations with Mutagenic Adaptation."
          },
          {
            "name": "Mutagenist Master",
            "level": 9,
            "desc": "Once per rest spend two reagents for a minute of physical damage resistance."
          }
        ]
      },
      "Physician": {
        "emoji": "🩹",
        "desc": "Specialize in restorative alchemy.",
        "features": [
          {
            "name": "Physician Initiate",
            "level": 3,
            "desc": "Field Remedy adds proficiency bonus to healing."
          },
          {
            "name": "Physician Adept",
            "level": 6,
            "desc": "Spend reagent to remove one level of exhaustion from a willing creature once per long rest."
          },
          {
            "name": "Physician Master",
            "level": 9,
            "desc": "Emergency Treatment restores 2d8 + Int HP instead of 1."
          }
        ]
      },
      "Plague Alchemist": {
        "emoji": "☣️",
        "desc": "Harness magical decay and corrosive mixtures.",
        "features": [
          {
            "name": "Plague Alchemist Initiate",
            "level": 3,
            "desc": "Corrosive Flask can deal necrotic damage instead."
          },
          {
            "name": "Plague Alchemist Adept",
            "level": 6,
            "desc": "Spend two reagents to create a 10 ft area of magical toxic vapor for a minute, Con save 2d6 poison per turn."
          },
          {
            "name": "Plague Alchemist Master",
            "level": 9,
            "desc": "Once per turn add Int modifier to acid, poison or necrotic spell damage."
          }
        ]
      }
    },
    "cantrips": [
      "Acid Splash",
      "Poison Spray",
      "Spare the Dying",
      "Guidance",
      "Mending",
      "Infestation",
      "Resistance",
      "Thorn Whip",
      "Frostbite",
      "Magic Stone"
    ],
    "spells": {
      "1": [
        "Cure Wounds",
        "Ray of Sickness",
        "Detect Magic",
        "Detect Poison and Disease",
        "Purify Food and Drink",
        "Healing Word",
        "False Life",
        "Identify",
        "Goodberry",
        "Grease",
        "Longstrider",
        "Fog Cloud",
        "Absorb Elements"
      ],
      "2": [
        "Melf's Acid Arrow",
        "Lesser Restoration",
        "Aid",
        "Alter Self",
        "Protection from Poison",
        "Enhance Ability",
        "Gentle Repose",
        "Blindness/Deafness",
        "Ray of Enfeeblement",
        "Web",
        "Enlarge/Reduce"
      ],
      "3": [
        "Vampiric Touch",
        "Stinking Cloud",
        "Revivify",
        "Feign Death",
        "Remove Curse",
        "Protection from Energy",
        "Water Breathing",
        "Dispel Magic",
        "Gaseous Form",
        "Create Food and Water",
        "Erupting Earth"
      ],
      "4": [
        "Blight",
        "Death Ward",
        "Freedom of Movement",
        "Polymorph",
        "Stoneskin",
        "Fabricate",
        "Confusion",
        "Elemental Bane",
        "Giant Insect"
      ],
      "5": [
        "Cloudkill",
        "Greater Restoration",
        "Contagion",
        "Mass Cure Wounds",
        "Reincarnate",
        "Awaken",
        "Antilife Shell",
        "Transmute Rock"
      ],
      "6": [
        "Heal",
        "Harm",
        "Heroes' Feast",
        "Flesh to Stone",
        "Circle of Death"
      ],
      "7": [
        "Regenerate",
        "Resurrection",
        "Reverse Gravity",
        "Fire Storm"
      ],
      "8": [
        "Abi-Dalzim's Horrid Wilting",
        "Clone",
        "Animal Shapes",
        "Antimagic Field",
        "Feeblemind"
      ],
      "9": [
        "True Resurrection",
        "Mass Heal",
        "Shapechange",
        "Foresight"
      ]
    }
  },
  "Witch": {
    "emoji": "🕯️",
    "desc": "Occult spellcaster wielding hexes, familiars and ritual magic.",
    "stats": {
      "str": 8,
      "dex": 13,
      "con": 12,
      "int": 12,
      "wis": 14,
      "cha": 17
    },
    "hpBase": 6,
    "hpPerLevel": 4,
    "equipment": {
      "mainhand": "Dagger"
    },
    "inventory": [
      "Arcane Focus",
      "Component Pouch",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Witchcraft",
        "role": "utility",
        "desc": "Charisma-based spellcasting. Hex charges equal to proficiency bonus + Witch level; regain on long rest.",
        "level": 1
      },
      {
        "name": "Witch Familiar",
        "role": "utility",
        "desc": "Summon a Tiny familiar spirit using a 10-minute ritual, one active at a time; it scouts and delivers touch spells but cannot attack.",
        "level": 1
      },
      {
        "name": "Evil Eye",
        "role": "control",
        "desc": "Spend one hex charge; creature within 60 ft makes Wisdom save or subtracts d4 from next attack or save before your next turn.",
        "level": 1
      },
      {
        "name": "Warding Charm",
        "role": "defense",
        "desc": "Spend charge as reaction to grant an ally within 30 ft +2 AC against one attack.",
        "level": 2
      },
      {
        "name": "Coven Ritual",
        "role": "utility",
        "desc": "With willing helpers, gain advantage on a check to perform a witch ritual; no extra spells granted.",
        "level": 3
      },
      {
        "name": "Deep Hex",
        "role": "control",
        "desc": "Spend two charges to curse a creature on failed Wisdom save, imposing disadvantage on one kind of ability check for 10 minutes, concentration.",
        "level": 4
      },
      {
        "name": "Familiar's Gift",
        "role": "utility",
        "desc": "See and hear through familiar within 1 mile for up to 10 minutes.",
        "level": 5
      },
      {
        "name": "Hexed Protection",
        "role": "defense",
        "desc": "Once per rest, gain advantage on save against a magical curse or charm.",
        "level": 6
      },
      {
        "name": "Shared Malediction",
        "role": "control",
        "desc": "Spend three charges to apply Evil Eye to up to three creatures at once.",
        "level": 7
      },
      {
        "name": "Coven Ward",
        "role": "defense",
        "desc": "Spend three charges to grant up to three allies +2 on saves against charm and fear for 10 minutes.",
        "level": 8
      },
      {
        "name": "Grand Curse",
        "role": "control",
        "desc": "Spend four charges; creature failing Wisdom save suffers disadvantage on attacks for up to one minute, concentration, repeated saves.",
        "level": 9
      },
      {
        "name": "Archwitch",
        "role": "utility",
        "desc": "Once per long rest recover half expended hex charges; familiar can deliver your touch hexes.",
        "level": 10
      }
    ],
    "subclasses": {
      "Coven of the Green": {
        "emoji": "🌿",
        "desc": "Nature, healing and wild spirits.",
        "features": [
          {
            "name": "Coven of the Green Initiate",
            "level": 3,
            "desc": "Spend charge to heal a touched creature 1d8 + Cha."
          },
          {
            "name": "Coven of the Green Adept",
            "level": 6,
            "desc": "Spend two charges to restrain creature in magical vines on failed Strength save for a minute, repeated saves."
          },
          {
            "name": "Coven of the Green Master",
            "level": 9,
            "desc": "Once per long rest restore 4d8 HP to up to three allies within 30 ft."
          }
        ]
      },
      "Coven of Shadows": {
        "emoji": "🌑",
        "desc": "Illusions and darkness.",
        "features": [
          {
            "name": "Coven of Shadows Initiate",
            "level": 3,
            "desc": "Gain proficiency in Stealth; spend charge to extinguish nonmagical lights within 20 ft."
          },
          {
            "name": "Coven of Shadows Adept",
            "level": 6,
            "desc": "Spend two charges to become invisible until end of next turn or attack."
          },
          {
            "name": "Coven of Shadows Master",
            "level": 9,
            "desc": "Spend three charges to teleport between dim spaces within 90 ft."
          }
        ]
      },
      "Coven of Fate": {
        "emoji": "🧵",
        "desc": "Read and twist omens.",
        "features": [
          {
            "name": "Coven of Fate Initiate",
            "level": 3,
            "desc": "After long rest roll one d20; once before next rest substitute it for a roll you see before result."
          },
          {
            "name": "Coven of Fate Adept",
            "level": 6,
            "desc": "Spend two charges to reroll an ally's failed save as reaction."
          },
          {
            "name": "Coven of Fate Master",
            "level": 9,
            "desc": "Roll two omen dice instead of one each long rest."
          }
        ]
      }
    },
    "cantrips": [
      "Chill Touch",
      "Minor Illusion",
      "Prestidigitation",
      "Mage Hand",
      "Guidance",
      "Druidcraft",
      "Friends",
      "Mind Sliver",
      "Poison Spray",
      "Toll the Dead",
      "Thaumaturgy",
      "Message",
      "Frostbite",
      "Create Bonfire",
      "Vicious Mockery"
    ],
    "spells": {
      "1": [
        "Hex",
        "Charm Person",
        "Find Familiar",
        "Sleep",
        "Bane",
        "Cure Wounds",
        "Detect Magic",
        "Disguise Self",
        "Dissonant Whispers",
        "Faerie Fire",
        "False Life",
        "Illusory Script",
        "Protection from Evil and Good",
        "Speak with Animals",
        "Tasha's Hideous Laughter",
        "Unseen Servant",
        "Cause Fear"
      ],
      "2": [
        "Invisibility",
        "Suggestion",
        "Hold Person",
        "Augury",
        "Blindness/Deafness",
        "Crown of Madness",
        "Darkness",
        "Detect Thoughts",
        "Enhance Ability",
        "Gentle Repose",
        "Locate Object",
        "Mirror Image",
        "Phantasmal Force",
        "Ray of Enfeeblement",
        "Silence",
        "Spider Climb",
        "Web"
      ],
      "3": [
        "Bestow Curse",
        "Fear",
        "Dispel Magic",
        "Animate Dead",
        "Clairvoyance",
        "Feign Death",
        "Gaseous Form",
        "Hypnotic Pattern",
        "Magic Circle",
        "Major Image",
        "Remove Curse",
        "Sending",
        "Speak with Dead",
        "Speak with Plants",
        "Vampiric Touch"
      ],
      "4": [
        "Polymorph",
        "Greater Invisibility",
        "Banishment",
        "Blight",
        "Charm Monster",
        "Confusion",
        "Death Ward",
        "Divination",
        "Hallucinatory Terrain",
        "Locate Creature",
        "Phantasmal Killer"
      ],
      "5": [
        "Dream",
        "Geas",
        "Scrying",
        "Antilife Shell",
        "Awaken",
        "Contact Other Plane",
        "Contagion",
        "Dominate Person",
        "Greater Restoration",
        "Hold Monster",
        "Insect Plague",
        "Legend Lore",
        "Reincarnate"
      ],
      "6": [
        "Mass Suggestion",
        "True Seeing",
        "Circle of Death",
        "Flesh to Stone",
        "Forbiddance",
        "Globe of Invulnerability",
        "Harm",
        "Heal"
      ],
      "7": [
        "Etherealness",
        "Plane Shift",
        "Finger of Death",
        "Mirage Arcane",
        "Resurrection",
        "Simulacrum"
      ],
      "8": [
        "Dominate Monster",
        "Antimagic Field",
        "Demiplane",
        "Feeblemind",
        "Power Word Stun",
        "Mind Blank"
      ],
      "9": [
        "Foresight",
        "Astral Projection",
        "Gate",
        "Imprisonment",
        "True Polymorph",
        "Weird"
      ]
    }
  },
  "Necromancer": {
    "emoji": "💀",
    "desc": "Dedicated death mage who commands and sustains undead servants.",
    "stats": {
      "str": 8,
      "dex": 12,
      "con": 14,
      "int": 17,
      "wis": 12,
      "cha": 10
    },
    "hpBase": 6,
    "hpPerLevel": 4,
    "equipment": {
      "mainhand": "Quarterstaff"
    },
    "inventory": [
      "Spellbook",
      "Arcane Focus",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Death Magic",
        "role": "utility",
        "desc": "Intelligence-based spellcasting. Learn necromancy and command one lesser undead servant (CR 1/4 or lower) after a 10-minute ritual on suitable remains. No creation without remains.",
        "level": 1
      },
      {
        "name": "Thrall Command",
        "role": "control",
        "desc": "Bonus action command your thralls within 60 ft; otherwise they defend themselves. Capacity equals 1 + floor(Necromancer level / 2) thralls, each CR limited by features.",
        "level": 1
      },
      {
        "name": "Grave Touch",
        "role": "damage",
        "desc": "Once per turn on necromancy spell hit, add proficiency bonus necrotic damage.",
        "level": 1
      },
      {
        "name": "Corpse Craft",
        "role": "utility",
        "desc": "Thralls gain temporary HP equal to Necromancer level when animated.",
        "level": 2
      },
      {
        "name": "Death's Shelter",
        "role": "defense",
        "desc": "Reaction when a thrall within 30 ft is hit, reduce damage by 1d8 + Int, proficiency bonus uses per rest.",
        "level": 3
      },
      {
        "name": "Greater Thralls",
        "role": "control",
        "desc": "Maximum individual thrall CR becomes 1; use available corpses and ritual, not instant free summons.",
        "level": 4
      },
      {
        "name": "Soul Harvest",
        "role": "healing",
        "desc": "Once per turn when your leveled spell reduces hostile creature to 0 HP, regain HP equal to spell tier.",
        "level": 5
      },
      {
        "name": "Undead Resilience",
        "role": "defense",
        "desc": "Gain necrotic resistance.",
        "level": 6
      },
      {
        "name": "Master Thralls",
        "role": "control",
        "desc": "Maximum individual thrall CR becomes 2; a thrall exceeding CR 1 occupies two capacity slots.",
        "level": 7
      },
      {
        "name": "Necrotic Aura",
        "role": "damage",
        "desc": "Once per rest create 10 ft aura for one minute; hostile creatures beginning turn in aura make Con save against 3d6 necrotic, half on success.",
        "level": 8
      },
      {
        "name": "Undying Command",
        "role": "control",
        "desc": "Thralls within 60 ft have advantage on saves against turning.",
        "level": 9
      },
      {
        "name": "Lord of the Dead",
        "role": "control",
        "desc": "Capacity increases by two; individual CR cap 4, CR 3–4 servants occupy three slots. No automatic control of existing intelligent undead.",
        "level": 10
      }
    ],
    "subclasses": {
      "Grave Legion": {
        "emoji": "🦴",
        "desc": "Command a disciplined undead host.",
        "features": [
          {
            "name": "Grave Legion Initiate",
            "level": 3,
            "desc": "Increase thrall capacity by one."
          },
          {
            "name": "Grave Legion Adept",
            "level": 6,
            "desc": "Thralls gain +2 damage on first hit per turn."
          },
          {
            "name": "Grave Legion Master",
            "level": 9,
            "desc": "Increase thrall capacity by two more."
          }
        ]
      },
      "Flesh Sculptor": {
        "emoji": "🧟",
        "desc": "Rebuild servants with unnatural adaptations.",
        "features": [
          {
            "name": "Flesh Sculptor Initiate",
            "level": 3,
            "desc": "One thrall gains climb or swim speed or +1 AC until next rest."
          },
          {
            "name": "Flesh Sculptor Adept",
            "level": 6,
            "desc": "Spend action to repair a thrall for 2d8 + Int HP, proficiency bonus uses per rest."
          },
          {
            "name": "Flesh Sculptor Master",
            "level": 9,
            "desc": "One thrall can gain two adaptations and resistance to necrotic damage."
          }
        ]
      },
      "Soul Weaver": {
        "emoji": "👻",
        "desc": "Manipulate restless spirits and life force.",
        "features": [
          {
            "name": "Soul Weaver Initiate",
            "level": 3,
            "desc": "Sense nearby undead within 30 ft through nonmagical cover as action, proficiency bonus uses per rest."
          },
          {
            "name": "Soul Weaver Adept",
            "level": 6,
            "desc": "Soul Harvest restores twice normal HP."
          },
          {
            "name": "Soul Weaver Master",
            "level": 9,
            "desc": "Once per rest project spirit for 10 minutes, flight 30 ft and movement through objects; body remains vulnerable."
          }
        ]
      }
    },
    "cantrips": [
      "Chill Touch",
      "Toll the Dead",
      "Spare the Dying",
      "Mage Hand",
      "Poison Spray",
      "Mind Sliver",
      "Minor Illusion",
      "Prestidigitation",
      "Message",
      "Frostbite"
    ],
    "spells": {
      "1": [
        "False Life",
        "Inflict Wounds",
        "Ray of Sickness",
        "Bane",
        "Detect Magic",
        "Detect Evil and Good",
        "Find Familiar",
        "Mage Armor",
        "Protection from Evil and Good",
        "Unseen Servant",
        "Hex",
        "Cause Fear"
      ],
      "2": [
        "Blindness/Deafness",
        "Ray of Enfeeblement",
        "Darkness",
        "Gentle Repose",
        "Hold Person",
        "Invisibility",
        "Melf's Acid Arrow",
        "Mirror Image",
        "Nystul's Magic Aura",
        "See Invisibility",
        "Wither and Bloom"
      ],
      "3": [
        "Animate Dead",
        "Speak with Dead",
        "Vampiric Touch",
        "Bestow Curse",
        "Counterspell",
        "Dispel Magic",
        "Fear",
        "Feign Death",
        "Gaseous Form",
        "Magic Circle",
        "Remove Curse",
        "Summon Undead"
      ],
      "4": [
        "Blight",
        "Death Ward",
        "Banishment",
        "Confusion",
        "Dimension Door",
        "Greater Invisibility",
        "Phantasmal Killer",
        "Shadow of Moil"
      ],
      "5": [
        "Danse Macabre",
        "Cloudkill",
        "Antilife Shell",
        "Contact Other Plane",
        "Contagion",
        "Enervation",
        "Hold Monster",
        "Negative Energy Flood",
        "Raise Dead",
        "Scrying"
      ],
      "6": [
        "Create Undead",
        "Circle of Death",
        "Harm",
        "Disintegrate",
        "Flesh to Stone",
        "Magic Jar",
        "Soul Cage",
        "True Seeing"
      ],
      "7": [
        "Finger of Death",
        "Etherealness",
        "Plane Shift",
        "Resurrection",
        "Simulacrum"
      ],
      "8": [
        "Abi-Dalzim's Horrid Wilting",
        "Clone",
        "Demiplane",
        "Dominate Monster",
        "Feeblemind",
        "Power Word Stun"
      ],
      "9": [
        "Power Word Kill",
        "Astral Projection",
        "Gate",
        "Imprisonment",
        "True Resurrection",
        "True Polymorph"
      ]
    }
  },
  "Pugilist": {
    "emoji": "👊",
    "desc": "Unarmed brawler with grit and punishing endurance.",
    "stats": {
      "str": 16,
      "dex": 12,
      "con": 16,
      "int": 8,
      "wis": 10,
      "cha": 12
    },
    "hpBase": 10,
    "hpPerLevel": 6,
    "equipment": {},
    "inventory": [
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Street Fighting",
        "role": "damage",
        "desc": "Unarmed strikes deal 1d6 + Strength; use Strength for grappling. Grit equals proficiency bonus + Pugilist level, restored on short or long rest.",
        "level": 1
      },
      {
        "name": "Iron Chin",
        "role": "defense",
        "desc": "While unarmored, AC is 10 + Dex + Con modifiers; no shield.",
        "level": 1
      },
      {
        "name": "Dig Deep",
        "role": "defense",
        "desc": "Bonus action spend 1 grit for 1d8 + Con temporary HP.",
        "level": 1
      },
      {
        "name": "Haymaker",
        "role": "damage",
        "desc": "Spend 1 grit after unarmed hit for extra 1d8 damage.",
        "level": 2
      },
      {
        "name": "Bob and Weave",
        "role": "defense",
        "desc": "Spend 1 grit as bonus action to Disengage or Dodge.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action; unarmed damage becomes 1d8.",
        "level": 4
      },
      {
        "name": "Shake It Off",
        "role": "healing",
        "desc": "Bonus action spend two grit to end frightened or charmed condition on self.",
        "level": 5
      },
      {
        "name": "Counterpunch",
        "role": "damage",
        "desc": "Reaction spend 1 grit to make unarmed strike after adjacent attacker misses.",
        "level": 6
      },
      {
        "name": "Heavy Hands",
        "role": "damage",
        "desc": "Unarmed damage becomes 1d10; attacks count as magical for overcoming resistance.",
        "level": 7
      },
      {
        "name": "Indomitable Brawler",
        "role": "defense",
        "desc": "Once per long rest, drop to 1 HP instead of 0 when not killed outright.",
        "level": 8
      },
      {
        "name": "Knockout Blow",
        "role": "control",
        "desc": "Spend 3 grit after unarmed hit; failed Con save stuns target until end of next turn.",
        "level": 9
      },
      {
        "name": "Ring Legend",
        "role": "damage",
        "desc": "Unarmed damage becomes 1d12; regain 2 grit when initiative begins with no grit.",
        "level": 10
      }
    ],
    "subclasses": {
      "Bruiser": {
        "emoji": "🥊",
        "desc": "Knock opponents around with heavy blows.",
        "features": [
          {
            "name": "Bruiser Initiate",
            "level": 3,
            "desc": "Haymaker can push target 5 ft on failed Strength save."
          },
          {
            "name": "Bruiser Adept",
            "level": 6,
            "desc": "Haymaker extra damage becomes 2d8."
          },
          {
            "name": "Bruiser Master",
            "level": 9,
            "desc": "Once per turn push or knock prone a creature hit by your unarmed strike on failed Strength save."
          }
        ]
      },
      "Grappler": {
        "emoji": "🤼",
        "desc": "Control enemies through wrestling.",
        "features": [
          {
            "name": "Grappler Initiate",
            "level": 3,
            "desc": "Gain Athletics proficiency; advantage on grapple checks against equal-size targets."
          },
          {
            "name": "Grappler Adept",
            "level": 6,
            "desc": "While grappling a creature, bonus action spend grit to restrain it until next turn on failed Strength save."
          },
          {
            "name": "Grappler Master",
            "level": 9,
            "desc": "Move at normal speed while grappling one creature of your size or smaller."
          }
        ]
      },
      "Street Survivor": {
        "emoji": "🛡️",
        "desc": "Endure punishment and exploit openings.",
        "features": [
          {
            "name": "Street Survivor Initiate",
            "level": 3,
            "desc": "Dig Deep grants extra temporary HP equal to proficiency bonus."
          },
          {
            "name": "Street Survivor Adept",
            "level": 6,
            "desc": "Reaction spend 2 grit to halve damage from one attack."
          },
          {
            "name": "Street Survivor Master",
            "level": 9,
            "desc": "Once per rest regain half maximum HP when below one-quarter HP."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Magus": {
    "emoji": "⚔️",
    "desc": "Arcane swordfighter who channels spells through weapon strikes.",
    "stats": {
      "str": 14,
      "dex": 13,
      "con": 14,
      "int": 16,
      "wis": 10,
      "cha": 8
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Longsword",
      "armor": "Studded Leather"
    },
    "inventory": [
      "Arcane Focus",
      "Component Pouch",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Arcane Blade",
        "role": "utility",
        "desc": "Intelligence-based spellcasting; weapon may serve as focus. Gain proficiency with martial weapons and medium armor.",
        "level": 1
      },
      {
        "name": "Spellstrike",
        "role": "damage",
        "desc": "Once per turn when casting a single-target damaging spell with attack roll, make one weapon attack instead of spell attack; on hit apply weapon and spell damage, expend normal spell cost.",
        "level": 1
      },
      {
        "name": "Arcane Guard",
        "role": "defense",
        "desc": "Reaction proficiency bonus times per long rest add Int modifier (minimum 1) to AC against one attack.",
        "level": 1
      },
      {
        "name": "Blade Recall",
        "role": "utility",
        "desc": "Bond one weapon during rest; bonus action summon it from within 60 ft if unheld.",
        "level": 2
      },
      {
        "name": "Arcane Momentum",
        "role": "damage",
        "desc": "After casting a leveled spell, next weapon hit before end of next turn adds d6 force.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action; does not grant additional Spellstrike.",
        "level": 4
      },
      {
        "name": "Spellshield",
        "role": "defense",
        "desc": "Once per rest gain advantage on a save against magic.",
        "level": 5
      },
      {
        "name": "Arcane Step",
        "role": "utility",
        "desc": "Bonus action teleport 30 ft proficiency bonus times per long rest.",
        "level": 6
      },
      {
        "name": "Greater Spellstrike",
        "role": "damage",
        "desc": "Once per rest add 2d8 force to successful Spellstrike.",
        "level": 7
      },
      {
        "name": "Runic Defense",
        "role": "defense",
        "desc": "While holding bonded weapon gain +1 AC.",
        "level": 8
      },
      {
        "name": "Spellblade Mastery",
        "role": "damage",
        "desc": "Arcane Momentum deals 2d6 force.",
        "level": 9
      },
      {
        "name": "Perfect Synthesis",
        "role": "utility",
        "desc": "Once per long rest recover one expended spell slot of tier 3 or lower, and use Arcane Guard without consuming a use for one minute.",
        "level": 10
      }
    ],
    "subclasses": {
      "Runeblade": {
        "emoji": "🔱",
        "desc": "Bind runes and elemental energy to weapon.",
        "features": [
          {
            "name": "Runeblade Initiate",
            "level": 3,
            "desc": "Choose acid, cold, fire or lightning; once per turn add d4 chosen damage to weapon hit."
          },
          {
            "name": "Runeblade Adept",
            "level": 6,
            "desc": "Chosen damage resistance while holding bonded weapon."
          },
          {
            "name": "Runeblade Master",
            "level": 9,
            "desc": "Bonus damage becomes d8."
          }
        ]
      },
      "Spellguard": {
        "emoji": "🛡️",
        "desc": "Defend against hostile spellcasters.",
        "features": [
          {
            "name": "Spellguard Initiate",
            "level": 3,
            "desc": "Arcane Guard can protect an adjacent ally instead."
          },
          {
            "name": "Spellguard Adept",
            "level": 6,
            "desc": "Once per rest cast Counterspell without slot, using normal check."
          },
          {
            "name": "Spellguard Master",
            "level": 9,
            "desc": "Reaction once per rest grant resistance to all damage from one spell."
          }
        ]
      },
      "Duelist": {
        "emoji": "🗡️",
        "desc": "Mobile one-on-one spell combat.",
        "features": [
          {
            "name": "Duelist Initiate",
            "level": 3,
            "desc": "Gain +10 ft movement while wielding one one-handed weapon and no shield."
          },
          {
            "name": "Duelist Adept",
            "level": 6,
            "desc": "After successful Spellstrike move 10 ft without opportunity attacks."
          },
          {
            "name": "Duelist Master",
            "level": 9,
            "desc": "Once per rest make an additional weapon attack after successful Spellstrike."
          }
        ]
      }
    },
    "cantrips": [
      "Fire Bolt",
      "Mage Hand",
      "Shocking Grasp",
      "Booming Blade",
      "Green-Flame Blade",
      "Blade Ward",
      "Ray of Frost",
      "True Strike",
      "Sword Burst",
      "Acid Splash",
      "Lightning Lure",
      "Mending",
      "Message"
    ],
    "spells": {
      "1": [
        "Shield",
        "Magic Missile",
        "Burning Hands",
        "Absorb Elements",
        "Chromatic Orb",
        "Expeditious Retreat",
        "False Life",
        "Ice Knife",
        "Jump",
        "Longstrider",
        "Mage Armor",
        "Thunderwave",
        "Witch Bolt"
      ],
      "2": [
        "Mirror Image",
        "Misty Step",
        "Magic Weapon",
        "Blur",
        "Darkvision",
        "Enlarge/Reduce",
        "Scorching Ray",
        "Shadow Blade",
        "Web",
        "See Invisibility",
        "Shatter",
        "Spider Climb",
        "Melf's Acid Arrow"
      ],
      "3": [
        "Counterspell",
        "Haste",
        "Lightning Bolt",
        "Blink",
        "Dispel Magic",
        "Elemental Weapon",
        "Fireball",
        "Fly",
        "Protection from Energy",
        "Slow",
        "Vampiric Touch"
      ],
      "4": [
        "Dimension Door",
        "Fire Shield",
        "Banishment",
        "Elemental Bane",
        "Freedom of Movement",
        "Greater Invisibility",
        "Ice Storm",
        "Stoneskin",
        "Wall of Fire"
      ],
      "5": [
        "Steel Wind Strike",
        "Hold Monster",
        "Bigby's Hand",
        "Cone of Cold",
        "Holy Weapon",
        "Telekinesis",
        "Wall of Force",
        "Banishing Smite"
      ]
    }
  },
  "Warmage": {
    "emoji": "🔥",
    "desc": "Cantrip specialist who shapes battle magic without relying on spell slots.",
    "stats": {
      "str": 8,
      "dex": 14,
      "con": 14,
      "int": 17,
      "wis": 10,
      "cha": 10
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Dagger",
      "armor": "Leather Armor"
    },
    "inventory": [
      "Arcane Focus",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Cantrip Edge",
        "role": "damage",
        "desc": "Intelligence-based cantrips; once per turn add Int modifier to one damage roll from a Warmage cantrip.",
        "level": 1
      },
      {
        "name": "Battle Focus",
        "role": "utility",
        "desc": "Use arcane focus; choose one damage cantrip and one utility cantrip at creation from available choices.",
        "level": 1
      },
      {
        "name": "Focused Bolt",
        "role": "damage",
        "desc": "Once per rest reroll one missed cantrip attack.",
        "level": 1
      },
      {
        "name": "Cantrip Shaping",
        "role": "control",
        "desc": "Once per turn when damaging with a cantrip, reduce one target's speed by 5 ft until your next turn.",
        "level": 2
      },
      {
        "name": "Protective Weave",
        "role": "defense",
        "desc": "Reaction proficiency bonus times per long rest grant self +2 AC against one attack.",
        "level": 3
      },
      {
        "name": "Quick Cantrip",
        "role": "damage",
        "desc": "Once per rest cast one action cantrip as bonus action; follow normal bonus-action spell restrictions.",
        "level": 4
      },
      {
        "name": "Long Shot",
        "role": "utility",
        "desc": "Double range of cantrips with attack rolls.",
        "level": 5
      },
      {
        "name": "Flexible Elements",
        "role": "damage",
        "desc": "When casting damaging cantrip, change damage to acid, cold, fire, lightning or thunder proficiency bonus times per long rest.",
        "level": 6
      },
      {
        "name": "Greater Cantrip Edge",
        "role": "damage",
        "desc": "Add another proficiency bonus damage to one cantrip damage roll per turn.",
        "level": 7
      },
      {
        "name": "Cantrip Ward",
        "role": "defense",
        "desc": "Once per rest gain resistance to damage from one hostile cantrip or spell.",
        "level": 8
      },
      {
        "name": "Twin Focus",
        "role": "damage",
        "desc": "Once per rest cast a single-target damaging cantrip at two distinct targets with separate rolls.",
        "level": 9
      },
      {
        "name": "Master of Cantrips",
        "role": "utility",
        "desc": "When initiative begins without uses of Focused Bolt or Quick Cantrip, regain one of each.",
        "level": 10
      }
    ],
    "subclasses": {
      "Battle Mage": {
        "emoji": "⚔️",
        "desc": "Direct destructive cantrips.",
        "features": [
          {
            "name": "Battle Mage Initiate",
            "level": 3,
            "desc": "Ignore half cover with damaging cantrip attacks."
          },
          {
            "name": "Battle Mage Adept",
            "level": 6,
            "desc": "Once per turn add d6 force to cantrip damage against one target."
          },
          {
            "name": "Battle Mage Master",
            "level": 9,
            "desc": "Once per rest maximize one cantrip's damage dice."
          }
        ]
      },
      "Ward Weaver": {
        "emoji": "🛡️",
        "desc": "Shape protective cantrip magic.",
        "features": [
          {
            "name": "Ward Weaver Initiate",
            "level": 3,
            "desc": "Protective Weave may protect ally within 30 ft."
          },
          {
            "name": "Ward Weaver Adept",
            "level": 6,
            "desc": "Gain +1 AC while holding arcane focus."
          },
          {
            "name": "Ward Weaver Master",
            "level": 9,
            "desc": "Once per rest grant three allies +2 AC until your next turn."
          }
        ]
      },
      "Trickshot": {
        "emoji": "🎯",
        "desc": "Redirect cantrip attacks and movement.",
        "features": [
          {
            "name": "Trickshot Initiate",
            "level": 3,
            "desc": "After hit with ranged cantrip move 5 ft without opportunity attacks."
          },
          {
            "name": "Trickshot Adept",
            "level": 6,
            "desc": "Once per rest reroll missed cantrip against another target within 30 ft."
          },
          {
            "name": "Trickshot Master",
            "level": 9,
            "desc": "Once per turn push a target 10 ft on failed Strength save after cantrip hit."
          }
        ]
      }
    },
    "cantrips": [
      "Fire Bolt",
      "Ray of Frost",
      "Shocking Grasp",
      "Acid Splash",
      "Poison Spray",
      "Chill Touch",
      "Toll the Dead",
      "Mage Hand",
      "Minor Illusion",
      "Prestidigitation",
      "Light",
      "Mending",
      "Message",
      "Thunderclap",
      "Blade Ward",
      "Booming Blade",
      "Control Flames",
      "Create Bonfire",
      "Dancing Lights",
      "Frostbite",
      "Green-Flame Blade",
      "Gust",
      "Infestation",
      "Lightning Lure",
      "Magic Stone",
      "Mind Sliver",
      "Mold Earth",
      "Produce Flame",
      "Shape Water",
      "Sword Burst",
      "True Strike",
      "Word of Radiance",
      "Vicious Mockery"
    ],
    "spells": {}
  },
  "Warden": {
    "emoji": "🌲",
    "desc": "Durable protector who marks foes and interrupts attacks.",
    "stats": {
      "str": 16,
      "dex": 10,
      "con": 16,
      "int": 8,
      "wis": 13,
      "cha": 10
    },
    "hpBase": 12,
    "hpPerLevel": 7,
    "equipment": {
      "mainhand": "Longsword",
      "armor": "Chain Shirt",
      "offhand": "Shield"
    },
    "inventory": [
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Guardian's Mark",
        "role": "control",
        "desc": "Bonus action mark a visible creature within 30 ft until end of next turn. It has disadvantage attacking allies other than you while within your reach.",
        "level": 1
      },
      {
        "name": "Defender's Guard",
        "role": "defense",
        "desc": "Reaction reduce damage to adjacent ally by d8 + Con, proficiency bonus uses per rest.",
        "level": 1
      },
      {
        "name": "Stand Fast",
        "role": "defense",
        "desc": "Advantage on saves against being moved or knocked prone.",
        "level": 1
      },
      {
        "name": "Interpose",
        "role": "defense",
        "desc": "Reaction move up to half speed toward an ally being attacked; if adjacent at end, use Defender's Guard.",
        "level": 2
      },
      {
        "name": "Guardian's Reach",
        "role": "control",
        "desc": "Opportunity attack hit reduces target speed to 0 until end of its turn.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action.",
        "level": 4
      },
      {
        "name": "Stalwart Body",
        "role": "defense",
        "desc": "Gain temporary HP equal to level when initiative begins.",
        "level": 5
      },
      {
        "name": "Greater Guard",
        "role": "defense",
        "desc": "Defender's Guard reduces damage by 2d8 + Con.",
        "level": 6
      },
      {
        "name": "Unyielding Mark",
        "role": "control",
        "desc": "Maintain up to two marks on separate creatures.",
        "level": 7
      },
      {
        "name": "Hold the Gate",
        "role": "control",
        "desc": "Once per rest, for a minute your opportunity attack reach increases by 5 ft.",
        "level": 8
      },
      {
        "name": "Unbreakable",
        "role": "defense",
        "desc": "Once per long rest stay at 1 HP instead of 0 unless killed outright.",
        "level": 9
      },
      {
        "name": "Living Fortress",
        "role": "defense",
        "desc": "For one minute once per long rest, resistance to physical damage and Defender's Guard may protect allies within 15 ft.",
        "level": 10
      }
    ],
    "subclasses": {
      "Stonewarden": {
        "emoji": "🪨",
        "desc": "Immovable armored defender.",
        "features": [
          {
            "name": "Stonewarden Initiate",
            "level": 3,
            "desc": "Gain +1 AC in armor."
          },
          {
            "name": "Stonewarden Adept",
            "level": 6,
            "desc": "Advantage on Con saves while not incapacitated."
          },
          {
            "name": "Stonewarden Master",
            "level": 9,
            "desc": "Once per rest gain resistance to bludgeoning, piercing and slashing for one minute."
          }
        ]
      },
      "Wildwarden": {
        "emoji": "🌿",
        "desc": "Defend through primal terrain control.",
        "features": [
          {
            "name": "Wildwarden Initiate",
            "level": 3,
            "desc": "Move through nonmagical plant difficult terrain normally."
          },
          {
            "name": "Wildwarden Adept",
            "level": 6,
            "desc": "Once per rest create 15 ft radius difficult terrain for enemies for one minute."
          },
          {
            "name": "Wildwarden Master",
            "level": 9,
            "desc": "Marked enemies have speed reduced by 10 ft while within your reach."
          }
        ]
      },
      "Sentinel": {
        "emoji": "⚔️",
        "desc": "Guard companions through aggressive retaliation.",
        "features": [
          {
            "name": "Sentinel Initiate",
            "level": 3,
            "desc": "When marked foe hits ally, reaction make melee attack if in reach."
          },
          {
            "name": "Sentinel Adept",
            "level": 6,
            "desc": "Retaliatory hit adds d8 damage."
          },
          {
            "name": "Sentinel Master",
            "level": 9,
            "desc": "Once per rest use two reactions in a round, only one per trigger."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Captain": {
    "emoji": "🏴",
    "desc": "Tactical commander who coordinates allies and battlefield maneuvers.",
    "stats": {
      "str": 14,
      "dex": 12,
      "con": 14,
      "int": 10,
      "wis": 10,
      "cha": 16
    },
    "hpBase": 10,
    "hpPerLevel": 6,
    "equipment": {
      "mainhand": "Longsword",
      "armor": "Chain Shirt",
      "offhand": "Shield"
    },
    "inventory": [
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Command Dice",
        "role": "utility",
        "desc": "Pool of d6s equal to proficiency bonus + Cha modifier (minimum 2), regain on short or long rest; Charisma sets maneuver DC.",
        "level": 1
      },
      {
        "name": "Rallying Order",
        "role": "healing",
        "desc": "Bonus action expend command die; ally within 60 ft gains its roll + Cha temporary HP.",
        "level": 1
      },
      {
        "name": "Tactical Order",
        "role": "damage",
        "desc": "Expend command die as bonus action; ally can use reaction to make a weapon attack adding die to damage.",
        "level": 1
      },
      {
        "name": "Reposition",
        "role": "utility",
        "desc": "Expend die; ally within 60 ft may move up to half speed using reaction without opportunity attacks.",
        "level": 2
      },
      {
        "name": "Defensive Order",
        "role": "defense",
        "desc": "Reaction spend die to reduce damage to ally within 60 ft by its roll + Cha.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action; command dice become d8.",
        "level": 4
      },
      {
        "name": "Commanding Presence",
        "role": "utility",
        "desc": "Gain expertise in either Persuasion or Intimidation, chosen when unlocked.",
        "level": 5
      },
      {
        "name": "Coordinated Assault",
        "role": "damage",
        "desc": "Once per rest expend two dice to issue Tactical Order to two distinct allies.",
        "level": 6
      },
      {
        "name": "Steady the Line",
        "role": "defense",
        "desc": "Expend command die; ally adds roll to a failed save against fear or charm.",
        "level": 7
      },
      {
        "name": "Veteran Commander",
        "role": "utility",
        "desc": "Command dice become d10.",
        "level": 8
      },
      {
        "name": "Decisive Order",
        "role": "control",
        "desc": "Spend two dice to grant one ally an immediate Dash, Disengage or one attack as reaction; add both dice to attack damage.",
        "level": 9
      },
      {
        "name": "Supreme Tactician",
        "role": "utility",
        "desc": "Command dice become d12; regain one die on initiative when empty.",
        "level": 10
      }
    ],
    "subclasses": {
      "Vanguard": {
        "emoji": "⚔️",
        "desc": "Lead from the front.",
        "features": [
          {
            "name": "Vanguard Initiate",
            "level": 3,
            "desc": "When you issue Rallying Order gain half the temporary HP yourself."
          },
          {
            "name": "Vanguard Adept",
            "level": 6,
            "desc": "Once per turn weapon hit against target adjacent to ally adds d6."
          },
          {
            "name": "Vanguard Master",
            "level": 9,
            "desc": "Once per rest use Tactical Order without spending die."
          }
        ]
      },
      "Strategist": {
        "emoji": "♟️",
        "desc": "Read enemy formations and reposition allies.",
        "features": [
          {
            "name": "Strategist Initiate",
            "level": 3,
            "desc": "Add Cha modifier to initiative."
          },
          {
            "name": "Strategist Adept",
            "level": 6,
            "desc": "Reposition grants full speed instead of half."
          },
          {
            "name": "Strategist Master",
            "level": 9,
            "desc": "Once per rest issue Reposition to up to three allies with one die."
          }
        ]
      },
      "Standard Bearer": {
        "emoji": "🚩",
        "desc": "Inspire morale and defend the company.",
        "features": [
          {
            "name": "Standard Bearer Initiate",
            "level": 3,
            "desc": "Allies within 10 ft gain +1 on saves against fear."
          },
          {
            "name": "Standard Bearer Adept",
            "level": 6,
            "desc": "Rallying Order can target two allies using the same die."
          },
          {
            "name": "Standard Bearer Master",
            "level": 9,
            "desc": "Once per rest grant allies within 30 ft advantage on fear and charm saves for a minute."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Investigator": {
    "emoji": "🔍",
    "desc": "Occult detective who exposes hidden threats and turns clues into leverage.",
    "stats": {
      "str": 8,
      "dex": 15,
      "con": 12,
      "int": 16,
      "wis": 14,
      "cha": 10
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Shortsword",
      "armor": "Leather Armor"
    },
    "inventory": [
      "Thieves' Tools",
      "Torch",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Casework",
        "role": "utility",
        "desc": "Choose a creature, location or mystery as active case; gain proficiency in Investigation and one of Insight, Arcana, Religion or Perception.",
        "level": 1
      },
      {
        "name": "Deductive Edge",
        "role": "utility",
        "desc": "Insight dice equal proficiency bonus + Int modifier (minimum 2), d6s regained on long rest. Spend one after a relevant Investigation, Insight or Perception roll to add result.",
        "level": 1
      },
      {
        "name": "Exploit Evidence",
        "role": "damage",
        "desc": "Once per turn after observing a foe for a round, spend insight die on a weapon hit for extra damage.",
        "level": 1
      },
      {
        "name": "Ritual Inquiry",
        "role": "utility",
        "desc": "Cast Detect Magic or Identify as a ritual without slots; Int-based. Required materials still apply.",
        "level": 2
      },
      {
        "name": "Prepared Escape",
        "role": "defense",
        "desc": "Reaction spend insight die to add result to Dex save or AC against trap or attack.",
        "level": 3
      },
      {
        "name": "Deep Research",
        "role": "utility",
        "desc": "Double proficiency on Investigation; insight dice become d8.",
        "level": 4
      },
      {
        "name": "Occult Countermeasure",
        "role": "defense",
        "desc": "Spend die as reaction to add result to a save against magic or supernatural ability.",
        "level": 5
      },
      {
        "name": "Unmask",
        "role": "utility",
        "desc": "Spend two dice to scrutinize a creature or object; gain advantage on checks to detect illusion, disguise or possession.",
        "level": 6
      },
      {
        "name": "Expose Weakness",
        "role": "control",
        "desc": "After observing foe, spend two dice; next ally hit before end of next turn adds both dice as damage.",
        "level": 7
      },
      {
        "name": "Masterful Deduction",
        "role": "utility",
        "desc": "Insight dice become d10; recover one die on short rest.",
        "level": 8
      },
      {
        "name": "Perfect Counter",
        "role": "defense",
        "desc": "Once per rest turn a failed Investigation or Insight check into success if the information can actually be discovered.",
        "level": 9
      },
      {
        "name": "Master Investigator",
        "role": "utility",
        "desc": "Once per long rest recover all insight dice; active case can include up to three related targets.",
        "level": 10
      }
    ],
    "subclasses": {
      "Occult Detective": {
        "emoji": "🕯️",
        "desc": "Uncover curses and supernatural activity.",
        "features": [
          {
            "name": "Occult Detective Initiate",
            "level": 3,
            "desc": "Gain proficiency in Arcana or Religion; cast Detect Evil and Good as ritual once per rest."
          },
          {
            "name": "Occult Detective Adept",
            "level": 6,
            "desc": "Spend die to improve save against curse or possession."
          },
          {
            "name": "Occult Detective Master",
            "level": 9,
            "desc": "Once per rest cast Dispel Magic using Int, no slot."
          }
        ]
      },
      "Inquisitor": {
        "emoji": "⚖️",
        "desc": "Interrogate lies and expose conspiracies.",
        "features": [
          {
            "name": "Inquisitor Initiate",
            "level": 3,
            "desc": "Gain expertise in Insight."
          },
          {
            "name": "Inquisitor Adept",
            "level": 6,
            "desc": "Spend die to add result to Persuasion or Intimidation involving known evidence."
          },
          {
            "name": "Inquisitor Master",
            "level": 9,
            "desc": "Once per rest gain advantage on all social checks involving active case for ten minutes."
          }
        ]
      },
      "Tracker": {
        "emoji": "🐾",
        "desc": "Follow quarry and crime scenes.",
        "features": [
          {
            "name": "Tracker Initiate",
            "level": 3,
            "desc": "Gain proficiency and expertise in Survival."
          },
          {
            "name": "Tracker Adept",
            "level": 6,
            "desc": "Spend die to add to initiative against tracked quarry."
          },
          {
            "name": "Tracker Master",
            "level": 9,
            "desc": "Once per rest learn direction of known quarry within a mile if it left discoverable traces."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Binder": {
    "emoji": "⛓️",
    "desc": "Form pacts with vestiges or imprison entities to draw on their powers.",
    "stats": {
      "str": 8,
      "dex": 12,
      "con": 14,
      "int": 14,
      "wis": 10,
      "cha": 16
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Dagger",
      "armor": "Leather Armor"
    },
    "inventory": [
      "Component Pouch",
      "Arcane Focus",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Binding Circle",
        "role": "utility",
        "desc": "Perform 10-minute ritual to form a voluntary pact with a known vestige or attempt binding an eligible entity through your subclass. Charisma DC 8 + proficiency + Cha. Binding requires established access, terms or containment; never grants automatic capture.",
        "level": 1
      },
      {
        "name": "Binding Capacity",
        "role": "control",
        "desc": "Base capacity 1 pact slot; increase to 2 at class level 4, 3 at 7, and 4 at 10. Lesser vestiges use one slot; greater entities may require multiple slots. DM adjudicates entity abilities and binding difficulty.",
        "level": 1
      },
      {
        "name": "Borrowed Gift",
        "role": "utility",
        "desc": "Each active pact grants one agreed, bounded ability tied to entity nature; define effect, cost, recharge and constraints when pact is sealed. No arbitrary access to all monster abilities.",
        "level": 1
      },
      {
        "name": "Pact Ward",
        "role": "defense",
        "desc": "Reaction proficiency bonus times per long rest add Cha modifier (minimum 1) to save against magic or possession.",
        "level": 2
      },
      {
        "name": "Seal Reinforcement",
        "role": "defense",
        "desc": "During 10-minute ritual reinforce a pact or containment seal; advantage on next binding maintenance check before next rest.",
        "level": 3
      },
      {
        "name": "Dual Binding",
        "role": "utility",
        "desc": "Maintain two pact slots simultaneously at this level (capacity increases are governed by Binding Capacity).",
        "level": 4
      },
      {
        "name": "Manifested Gift",
        "role": "damage",
        "desc": "Once per turn add d6 force or agreed entity-associated damage to a successful attack while channeling a bound gift.",
        "level": 5
      },
      {
        "name": "Bargain Mastery",
        "role": "utility",
        "desc": "Advantage on Charisma checks to negotiate new pact terms, not automatic obedience.",
        "level": 6
      },
      {
        "name": "Deep Seal",
        "role": "defense",
        "desc": "Once per rest reroll failed check to maintain a binding; a failed binding can still break.",
        "level": 7
      },
      {
        "name": "Greater Manifestation",
        "role": "utility",
        "desc": "When negotiating a pact, a qualifying greater entity can grant a second bounded gift at increased slot cost.",
        "level": 8
      },
      {
        "name": "Extended Covenant",
        "role": "utility",
        "desc": "Extend duration of an established temporary pact through a ritual and agreed payment; unwilling entities still require valid containment.",
        "level": 9
      },
      {
        "name": "Master Binder",
        "role": "control",
        "desc": "Four base pact slots; additional capacity may be earned through researched rituals, artifacts or explicitly negotiated bargains. Legendary or divine bindings require appropriate containment and are never automatic.",
        "level": 10
      }
    ],
    "subclasses": {
      "Vestige Binder": {
        "emoji": "👁️",
        "desc": "Negotiate with forgotten spirits and powers beyond conventional reality.",
        "features": [
          {
            "name": "Vestige Binder Initiate",
            "level": 3,
            "desc": "At a rest contact a known vestige and negotiate one temporary gift occupying one slot; terms and costs must be honored."
          },
          {
            "name": "Vestige Binder Adept",
            "level": 6,
            "desc": "Once per rest exchange one consensual vestige pact through ritual with access to another vestige."
          },
          {
            "name": "Vestige Binder Master",
            "level": 9,
            "desc": "A willing greater vestige may grant two gifts for two slots; no unrestricted divine power."
          }
        ]
      },
      "Monster Binder": {
        "emoji": "🔮",
        "desc": "Contain creatures and channel fragments of their supernatural nature.",
        "features": [
          {
            "name": "Monster Binder Initiate",
            "level": 3,
            "desc": "An incapacitated, consenting or otherwise genuinely contained creature can be subjected to a binding ritual. Unwilling creature makes Charisma save; its existing defenses, size, CR and escape abilities matter. A successful seal requires enough capacity and a valid vessel."
          },
          {
            "name": "Monster Binder Adept",
            "level": 6,
            "desc": "Research improved vessels and binding rites to increase effective capacity beyond the base progression; greater targets require proportionate preparation and resources. Choose a limited gift, not full control of every trait."
          },
          {
            "name": "Monster Binder Master",
            "level": 9,
            "desc": "Legendary creatures, including a tarrasque, may become possible targets if you actually establish containment and sufficient capacity. Legendary resistance, magical immunity, escape and planar restrictions remain relevant; capture is not guaranteed."
          }
        ]
      },
      "Soul Binder": {
        "emoji": "👻",
        "desc": "Forge covenants with departed souls and spectral entities.",
        "features": [
          {
            "name": "Soul Binder Initiate",
            "level": 3,
            "desc": "Contact an accessible spirit through ritual; consent or a valid containment effect is required. Agree one gift."
          },
          {
            "name": "Soul Binder Adept",
            "level": 6,
            "desc": "Spend one use of Pact Ward to resist a spirit's attempt at possession or breaking its seal."
          },
          {
            "name": "Soul Binder Master",
            "level": 9,
            "desc": "With sufficient slots and a genuine pact, briefly manifest a spirit ally; negotiate limits and cost in advance."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  },
  "Martyr": {
    "emoji": "🩸",
    "desc": "Divine champion who sacrifices vitality to shield and heal others.",
    "stats": {
      "str": 14,
      "dex": 10,
      "con": 16,
      "int": 8,
      "wis": 12,
      "cha": 15
    },
    "hpBase": 10,
    "hpPerLevel": 6,
    "equipment": {
      "mainhand": "Mace",
      "armor": "Chain Shirt",
      "offhand": "Shield"
    },
    "inventory": [
      "Holy Symbol",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Sacrificial Miracle",
        "role": "healing",
        "desc": "Charisma-based divine magic through conviction or calling, deity optional. Spend own HP (not temporary HP) equal to 1d6 + Martyr level as action to heal another creature within 30 ft for twice HP spent; cannot reduce self below 1 HP.",
        "level": 1
      },
      {
        "name": "Intercession",
        "role": "defense",
        "desc": "Reaction take up to half damage from ally within 30 ft instead; redirected damage cannot be reduced again.",
        "level": 1
      },
      {
        "name": "Radiant Vow",
        "role": "damage",
        "desc": "Once per turn voluntarily spend 2 HP (not below 1) on weapon hit for d6 radiant damage.",
        "level": 1
      },
      {
        "name": "Steadfast Conviction",
        "role": "defense",
        "desc": "Advantage on saves against fear.",
        "level": 2
      },
      {
        "name": "Shared Burden",
        "role": "healing",
        "desc": "Spend 5 HP to end poisoned or frightened condition on touched ally, once per rest.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action.",
        "level": 4
      },
      {
        "name": "Greater Sacrifice",
        "role": "healing",
        "desc": "Sacrificial Miracle may target two allies, divide healing between them.",
        "level": 5
      },
      {
        "name": "Resilient Spirit",
        "role": "defense",
        "desc": "Gain radiant resistance.",
        "level": 6
      },
      {
        "name": "Last Gift",
        "role": "healing",
        "desc": "Once per long rest when reduced to 0 HP, nearby chosen ally heals 3d8 + Cha.",
        "level": 7
      },
      {
        "name": "Sanctuary of Pain",
        "role": "defense",
        "desc": "Once per rest create 15 ft aura for one minute, allies gain +2 on saves against fear and charm.",
        "level": 8
      },
      {
        "name": "Selfless Miracle",
        "role": "healing",
        "desc": "Once per rest spend up to 20 HP (never below 1) to heal two allies for equal HP each.",
        "level": 9
      },
      {
        "name": "Living Sacrifice",
        "role": "defense",
        "desc": "Once per long rest drop to 1 HP instead of 0 and grant allies within 30 ft temporary HP equal to Martyr level.",
        "level": 10
      }
    ],
    "subclasses": {
      "Redeemer": {
        "emoji": "🕊️",
        "desc": "Restore life at personal cost.",
        "features": [
          {
            "name": "Redeemer Initiate",
            "level": 3,
            "desc": "Sacrificial Miracle adds Cha to total healing."
          },
          {
            "name": "Redeemer Adept",
            "level": 6,
            "desc": "Spend 8 HP to remove one ally condition: blinded, deafened or paralyzed, once per rest."
          },
          {
            "name": "Redeemer Master",
            "level": 9,
            "desc": "Once per long rest revive a creature dead less than a minute with 1 HP at cost of half your maximum HP, never below 1; normal resurrection restrictions apply."
          }
        ]
      },
      "Shield of the Faithful": {
        "emoji": "🛡️",
        "desc": "Endure wounds meant for companions.",
        "features": [
          {
            "name": "Shield of the Faithful Initiate",
            "level": 3,
            "desc": "Intercession range increases to 60 ft."
          },
          {
            "name": "Shield of the Faithful Adept",
            "level": 6,
            "desc": "Once per rest redirect all damage from one hit instead of half."
          },
          {
            "name": "Shield of the Faithful Master",
            "level": 9,
            "desc": "When using Intercession, gain temporary HP equal to proficiency bonus afterwards."
          }
        ]
      },
      "Avenger": {
        "emoji": "⚡",
        "desc": "Turn suffering into divine retaliation.",
        "features": [
          {
            "name": "Avenger Initiate",
            "level": 3,
            "desc": "Radiant Vow adds 2d6 rather than d6 damage."
          },
          {
            "name": "Avenger Adept",
            "level": 6,
            "desc": "After taking redirected damage, next hit before end of next turn adds d8 radiant."
          },
          {
            "name": "Avenger Master",
            "level": 9,
            "desc": "Once per rest expend 10 HP to unleash 5d6 radiant in a 15 ft cone, Dex save half."
          }
        ]
      }
    },
    "cantrips": [
      "Sacred Flame",
      "Guidance",
      "Spare the Dying",
      "Light",
      "Resistance",
      "Thaumaturgy",
      "Toll the Dead",
      "Word of Radiance"
    ],
    "spells": {
      "1": [
        "Cure Wounds",
        "Bless",
        "Shield of Faith",
        "Bane",
        "Command",
        "Compelled Duel",
        "Detect Evil and Good",
        "Guiding Bolt",
        "Healing Word",
        "Heroism",
        "Inflict Wounds",
        "Protection from Evil and Good",
        "Sanctuary",
        "Searing Smite",
        "Wrathful Smite",
        "Divine Favor"
      ],
      "2": [
        "Lesser Restoration",
        "Aid",
        "Calm Emotions",
        "Enhance Ability",
        "Hold Person",
        "Prayer of Healing",
        "Protection from Poison",
        "Spiritual Weapon",
        "Warding Bond",
        "Zone of Truth"
      ],
      "3": [
        "Revivify",
        "Beacon of Hope",
        "Aura of Vitality",
        "Blinding Smite",
        "Crusader's Mantle",
        "Dispel Magic",
        "Mass Healing Word",
        "Remove Curse",
        "Spirit Guardians"
      ],
      "4": [
        "Death Ward",
        "Guardian of Faith",
        "Aura of Life",
        "Aura of Purity",
        "Banishment",
        "Freedom of Movement",
        "Staggering Smite"
      ],
      "5": [
        "Greater Restoration",
        "Mass Cure Wounds",
        "Circle of Power",
        "Destructive Wave",
        "Dispel Evil and Good",
        "Flame Strike",
        "Holy Weapon",
        "Raise Dead"
      ]
    }
  },
  "Craftsman": {
    "emoji": "⚒️",
    "desc": "Master artisan who fabricates, improves and repairs specialized equipment.",
    "stats": {
      "str": 14,
      "dex": 12,
      "con": 14,
      "int": 16,
      "wis": 10,
      "cha": 8
    },
    "hpBase": 8,
    "hpPerLevel": 5,
    "equipment": {
      "mainhand": "Warhammer",
      "armor": "Chain Shirt"
    },
    "inventory": [
      "Tinker's Tools",
      "Torch",
      "Rations",
      "Rations",
      "Rations"
    ],
    "core": [
      {
        "name": "Master Artisan",
        "role": "utility",
        "desc": "Proficiency with smith's tools and two other artisan tool sets; expertise in one. Use Intelligence for design and crafting checks.",
        "level": 1
      },
      {
        "name": "Workshop Plan",
        "role": "utility",
        "desc": "During rest prepare one blueprint for a nonmagical item you understand; crafting requires actual materials, time and tools. No free creation.",
        "level": 1
      },
      {
        "name": "Field Repair",
        "role": "utility",
        "desc": "Repair damaged mundane gear during short rest with appropriate materials; magical repair requires applicable magic.",
        "level": 1
      },
      {
        "name": "Craftsman's Upgrade",
        "role": "utility",
        "desc": "Spend materials and downtime to add one minor nonstacking improvement to mundane gear, e.g. balanced grip or reinforced plating; agree explicit stats with DM.",
        "level": 2
      },
      {
        "name": "Adaptive Tools",
        "role": "utility",
        "desc": "During rest assemble a temporary tool from available materials; gain advantage on one suitable check.",
        "level": 3
      },
      {
        "name": "Extra Attack",
        "role": "damage",
        "desc": "Attack twice with Attack action.",
        "level": 4
      },
      {
        "name": "Efficient Fabrication",
        "role": "utility",
        "desc": "Reduce normal crafting time for familiar mundane designs by 25%, no reduction to required material quantities.",
        "level": 5
      },
      {
        "name": "Advanced Upgrade",
        "role": "utility",
        "desc": "With rare appropriate materials and a valid schematic, add a second distinct compatible upgrade to an item; no stacking identical bonuses.",
        "level": 6
      },
      {
        "name": "Rapid Repair",
        "role": "utility",
        "desc": "Action repair simple broken mechanism if accessible; once per rest.",
        "level": 7
      },
      {
        "name": "Master Blueprint",
        "role": "utility",
        "desc": "Design advanced constructs or devices through research; require appropriate resources, magic, time and checks.",
        "level": 8
      },
      {
        "name": "Peerless Workmanship",
        "role": "utility",
        "desc": "Advantage on checks to craft known designs; failed checks can still consume resources as appropriate.",
        "level": 9
      },
      {
        "name": "Legendary Artisan",
        "role": "utility",
        "desc": "May research legendary items or constructs with suitable rare ingredients and established enchantment methods; no automatic legendary item creation.",
        "level": 10
      }
    ],
    "subclasses": {
      "Armorsmith": {
        "emoji": "🛡️",
        "desc": "Design protective equipment.",
        "features": [
          {
            "name": "Armorsmith Initiate",
            "level": 3,
            "desc": "During rest fit an existing armor to wearer, granting advantage on first relevant armor maintenance check."
          },
          {
            "name": "Armorsmith Adept",
            "level": 6,
            "desc": "With materials craft a reinforced shield or armor with +1 AC if DM approves; does not stack with same enhancement."
          },
          {
            "name": "Armorsmith Master",
            "level": 9,
            "desc": "Once per rest repair a damaged armor feature in combat as action using prepared materials."
          }
        ]
      },
      "Weaponsmith": {
        "emoji": "⚔️",
        "desc": "Design and improve weapons.",
        "features": [
          {
            "name": "Weaponsmith Initiate",
            "level": 3,
            "desc": "Craft a balanced nonmagical weapon using materials, granting advantage on first attack after fitting once per rest."
          },
          {
            "name": "Weaponsmith Adept",
            "level": 6,
            "desc": "With suitable materials add a +1 nonstacking attack or damage enhancement if approved."
          },
          {
            "name": "Weaponsmith Master",
            "level": 9,
            "desc": "Research specialized weapons with explicit damage type and limits, not arbitrary effects."
          }
        ]
      },
      "Mechanist": {
        "emoji": "⚙️",
        "desc": "Build ingenious mechanisms and constructs.",
        "features": [
          {
            "name": "Mechanist Initiate",
            "level": 3,
            "desc": "Craft simple mechanical devices from actual parts."
          },
          {
            "name": "Mechanist Adept",
            "level": 6,
            "desc": "Build a small noncombat mechanical helper with downtime and materials; cannot make free attacks."
          },
          {
            "name": "Mechanist Master",
            "level": 9,
            "desc": "Research larger constructs, define power source, capabilities, maintenance and construction costs."
          }
        ]
      }
    },
    "cantrips": [],
    "spells": {}
  }
};

export const EXPANSION_CLASS_OPTIONS = Object.entries(EXPANSION_CLASSES).map(([name,{emoji,desc,stats}])=>({name,emoji,desc,stats}));
export const EXPANSION_HP_BASE = Object.fromEntries(Object.entries(EXPANSION_CLASSES).map(([name,d])=>[name,d.hpBase]));
export const EXPANSION_HP_PER_LEVEL = Object.fromEntries(Object.entries(EXPANSION_CLASSES).map(([name,d])=>[name,d.hpPerLevel]));
export const EXPANSION_SUBCLASSES = Object.fromEntries(Object.entries(EXPANSION_CLASSES).map(([name,d])=>[name,d.subclasses]));
export const EXPANSION_PICK_LEVELS = Object.fromEntries(Object.keys(EXPANSION_CLASSES).map(name=>[name,3]));
export const EXPANSION_MULTICLASS = Object.fromEntries(Object.entries(EXPANSION_CLASSES).map(([name,d])=>[name,{
  emoji:d.emoji,desc:d.desc,hpPerLevel:d.hpPerLevel,
  features:Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,d.core.filter(f=>f.level===i+1).map(f=>f.name+' — '+f.desc)]))
}]));
export const EXPANSION_ABILITIES = Object.fromEntries(Object.entries(EXPANSION_CLASSES).map(([name,d])=>{
  const martial=Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,d.core.filter(f=>f.level===i+1).map(f=>f.name)]));
  const caster=Object.keys(d.spells).length>0;
  return [name,{cantrips:d.cantrips,spells:d.spells,martial,
    martialKnown:Object.fromEntries(Object.entries(martial).map(([level,names])=>[level,names.length])),
    cantripsKnown:Object.fromEntries([1,3,5,7,9].map((level,i)=>[level,Math.max(0,Math.min(i===0?2:1,d.cantrips.length-(i===0?0:i+1)))])),
    spellsKnown:caster?Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,i===0?(Object.keys(d.spells).length>5?4:3):Object.keys(d.spells).length>5?2:(i%2===0?2:1)])):{}
  }];
}));
export const EXPANSION_ABILITY_INFO = Object.fromEntries(Object.values(EXPANSION_CLASSES).flatMap(d=>d.core.map(f=>[f.name,{role:f.role,desc:f.desc}])));
export const EXPANSION_SPELLCASTERS=Object.keys(EXPANSION_CLASSES).filter(name=>Object.keys(EXPANSION_CLASSES[name].spells).length);
export const expansionClassContext = char => Object.entries(char?.classLevels || (char?.cls?.name?{[char.cls.name]:char.level}:{})).filter(([name])=>EXPANSION_CLASSES[name]).map(([name,level])=>{
  const d=EXPANSION_CLASSES[name];
  return name+' '+level+': '+d.core.filter(f=>f.level<=level).map(f=>f.name+': '+f.desc).join('; ');
}).join('\n');

// Expansion class core features are automatic class-level entitlements, not
// competing choices. A player may still select optional legacy techniques.
export const expansionCoreTechniques = char => [...new Set(Object.entries(char?.classLevels || (char?.cls?.name?{[char.cls.name]:char.level}:{})).flatMap(([cls,level])=>(EXPANSION_CLASSES[cls]?.core||[]).filter(f=>f.level<=level).map(f=>f.name)))];
