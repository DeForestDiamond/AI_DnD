import { BEASTHEART_FEATURES, PRIMAL_EXPLOITS } from '../constants/beastheart.js';

export const beastheartLevel = char => char.classLevels?.Beastheart ??
  (char.cls?.name === 'Beastheart' ? char.level || 1 : 0);

export const bondedCompanion = char => Object.entries(char.companions || {}).find(([, c]) => c?.beastheartBond);

export function setBeastheartBond(char, choice) {
  const name = choice?.name?.trim();
  if (!beastheartLevel(char) || !name) return char;
  const companions = { ...char.companions };
  const existing = Object.keys(companions).find(key => key.toLowerCase() === name.toLowerCase());
  const key = existing || name;
  const old = bondedCompanion(char);
  if (old?.[0] === key) return char;
  if (old) {
    const { beastheartBond, ferocity, ...profile } = old[1];
    companions[old[0]] = profile;
  }
  const profile = existing ? companions[existing] : {
    type:'wolf', race:choice.species?.trim() || 'Owlbear', role:'Monstrous companion', slots:{ neck:null, armor:null },
  };
  return { ...char, companions:{ ...companions, [key]:{ ...profile, beastheartBond:true, ferocity:0 } } };
}

export function beastheartContext(char) {
  const level = beastheartLevel(char);
  if (!level) return '';
  const bond = bondedCompanion(char);
  if (!bond || char.contextExclusions?.companions?.[bond[0]]) return '';
  const [name, companion] = bond;
  const features = Object.entries(BEASTHEART_FEATURES).filter(([n]) => Number(n) <= level).flatMap(([, list]) => list);
  const exploits = (char.abilities?.martial || []).filter(n => PRIMAL_EXPLOITS[n]?.level <= level)
    .map(n => n + ' (' + PRIMAL_EXPLOITS[n].cost + ' Ferocity): ' + PRIMAL_EXPLOITS[n].effect);
  return '\nBEASTHEART: ' + name + ' is the bonded companion. Current Ferocity: ' + (companion.ferocity || 0) +
    '. Resolve its species-specific senses, movement and signature attack. In combat it shares the player’s turn. Direct it with a bonus action until Faithful Companion. At the start of each actual companion combat turn add 1d4 + adjacent enemies (and any Beyond Instinct bonus). At 10+ check Wisdom (Animal Handling) against DC 5 + current Ferocity to avert a rampage; on failure it strikes a random nearby creature and resets to 0. A signature attack costs nothing; a stronger species-specific maneuver costs 4 Ferocity. Spend only available Ferocity. Reset to 0 when combat ends. After a change emit [FEROCITY: N] with the final total.\nClass features: ' +
    features.join('; ') + (exploits.length ? '\nKnown primal exploits: ' + exploits.join('; ') : '');
}

export function applyFerocity(text, char) {
  if (!beastheartLevel(char)) return char;
  const bond = bondedCompanion(char);
  if (!bond || char.contextExclusions?.companions?.[bond[0]]) return char;
  const matches = [...text.matchAll(/\[FEROCITY:\s*(\d+)\s*\]/gi)];
  if (!matches.length) return char;
  const ferocity = Number(matches[matches.length - 1][1]);
  if (!Number.isSafeInteger(ferocity) || bond[1].ferocity === ferocity) return char;
  return restoreFerocity(char, {name:bond[0], ferocity});
}

export function restoreFerocity(char, snapshot) {
  const companion = snapshot && char.companions?.[snapshot.name];
  if (!companion?.beastheartBond || !Number.isSafeInteger(snapshot.ferocity) || snapshot.ferocity < 0) return char;
  return { ...char, companions:{ ...char.companions, [snapshot.name]:{ ...companion, ferocity:snapshot.ferocity } } };
}
