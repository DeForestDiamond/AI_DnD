// Narrative adaptation of MCDM's 5e Beastheart for the app's ten class levels.
export const BEASTHEART_FEATURES = {
  1: ['Monstrous Companion — fight beside one bonded creature', 'Natural Language — understand one another through sounds and gestures'],
  2: ['Primal Exploits — spend companion Ferocity on learned techniques'],
  3: ['Companion Bond — choose how you and your companion fight together', 'Master Caregiver — expertise in handling your companion'],
  4: ['Faithful Companion — direct your companion without a bonus action and guide its rampage'],
  5: ['Mystic Connection — draw on a sense or talent native to your companion'],
  6: ['Improved Signature Attack — your companion’s natural strike gains power and counts as magical'],
  7: ['Greater Exploits — learn more powerful coordinated techniques'],
  8: ['Beyond Instinct — your companion gains an additional point of Ferocity each combat turn'],
  9: ['Greater Signature Attack — your companion’s signature strike gains another damage die'],
  10: ['Perfected Bond — once per long rest, your companion can stay at 1 HP when it would fall to 0'],
};

// Costs and effects are tuned for narrated play and shared by the picker and DM.
export const PRIMAL_EXPLOITS = {
  'Harrowing Rush': {level:2, cost:3, effect:'Your companion charges and can knock its target prone.'},
  'Guard My Flank': {level:2, cost:2, effect:'As a reaction, intercept a blow aimed at your companion and reduce its damage.'},
  'Drive Them Back': {level:2, cost:3, effect:'Your combined assault forces a target away from a nearby ally.'},
  'Opening Strike': {level:2, cost:3, effect:'A feint by one partner gives the other advantage on its next attack against that foe.'},
  'Break Their Grip': {level:4, cost:4, effect:'Together, free an adjacent ally from a grapple or restraint you can physically break.'},
  'Primal Rebound': {level:5, cost:4, effect:'As a bonus action, give your companion temporary hit points equal to your Beastheart level plus Wisdom modifier.'},
  'Pack Pursuit': {level:7, cost:5, effect:'Both partners can move as a reaction to pursue a retreating foe.'},
  'Overwhelming Assault': {level:9, cost:7, effect:'Strike one foe in tandem; if both partners hit, the target is briefly staggered.'},
};

export const BEASTHEART_ABILITIES = {
  cantrips: [],
  martial: Object.fromEntries([2, 4, 5, 7, 9].map(level =>
    [level, Object.keys(PRIMAL_EXPLOITS).filter(name => PRIMAL_EXPLOITS[name].level === level)])),
  martialKnown: {2:3, 4:1, 5:1, 7:1, 9:1},
};
