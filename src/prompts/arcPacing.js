import { connectedArcContext } from './connectedArc.js';
import { hasAntagonistArc, isConnectedArc } from '../helpers/storyOptions.js';

export const ARC_PACING_BLOCK = `── ARC DEVELOPMENT AND AFTERMATH ──
After [ARC COMPLETE], allow rewards, loot, prisoners, promises, repairs, funerals, conversations and downtime as long as the player wants. Never skip ahead or auto-travel. Established dangers continue causally.

While RESERVED, keep the next foe offstage: no attacks, scouts, victims, ominous signs, deadlines or pressure records. Payment, settling old business, passing a board, hypothetical plans and explicit requests for side work alone stay in aftermath.

As soon as the player seeks or pursues the next job or adventure, emit [ARC START] in that response and give one concrete lead tied to the reserved antagonist through their chosen approach. Checking a job board for work, asking a guild for leads, telling companions “Let's find our next job”, or investigating or exploring for a new adventure is enough, even with loose ends. Never substitute an unrelated errand or wait for acceptance. Reveal only what the source could know. The player can decline or negotiate freely.

Never emit [ARC START] in the same response as [ARC COMPLETE], or repeat completion for the previous resolved arc. Fresh campaign openings already have an active arc and need no activation ritual.`;

// Shared by every model and the compact OpenAI/xAI transport.
export const arcContext = (char) => {
  const arc = char?.arc;
  if (!hasAntagonistArc(char)) return '';
  const location = arc.arcLocation || arc.localArea || char.currentLocation || 'the opening area';
  if (isConnectedArc(arc)) return connectedArcContext(arc, location);
  if (arc.status === 'reserved') return `\nACTIVE ARC ANTAGONIST (HIDDEN): NONE — AFTERMATH / BETWEEN ARCS.
Previous resolved antagonist: ${arc.previousAntagonist || 'the previous conflict'}.
NEXT ARC ANTAGONIST (HIDDEN, RESERVED — not active): ${arc.antagonist}.
NEXT ARC LOCATION (HIDDEN): ${location} (${arc.arcLocation ? 'required or player-selected destination' : 'local arc; no separate travel destination'}).
Phase: AFTERMATH. Seeking or pursuing the next job or adventure triggers [ARC START] now. Give a lead tied to this foe without assuming acceptance.`;
  return `\nACTIVE ARC ANTAGONIST (HIDDEN — never reveal them directly until the story does): ${arc.antagonist}.
ARC LOCATION (HIDDEN CAMPAIGN STATE): ${location} (${arc.arcLocation ? 'required or player-selected destination' : 'local arc; no separate travel destination'}).
Phase: ACTIVE. Follow ACTIVE ARC rules for the assigned antagonist and geographic anchor above.`;
};

