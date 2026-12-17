import { declaredNaturalAttack, resolveAttackProfile, parseFormAttack, needsFormAdjudication } from '../helpers/naturalAttacks.js';
import { declaredAttackHands } from '../helpers/attackHands.js';
import { arcContext } from '../prompts/arcPacing.js';
import { DM_CAPTURE_KEY } from '../helpers/debug/dmRequestCapture.js';
import { normalizeWeaponDamage } from '../utils/weaponDamage.js';
import { rollDie, rollDice, getWeaponInSlot, effectiveStats, calcAC, modStr, profBonus, statMod, allItems, effectiveMaxHp } from './useCharacter.js';
import { coinsToString } from '../constants/currency.js';
import { RACE_TRAIT_STRINGS } from '../constants/raceTraits.js';
import { subclassPromptLines } from '../constants/subclasses.js';
import { stackCounts, stackNames } from '../utils/itemStacks.js';
import { buildCtxSections } from '../prompts/state.js';
import { buildSystemPrompt as buildSystemPromptHaiku } from '../prompts/haiku.js';
import { buildSystemPromptSonnet } from '../prompts/sonnet.js';
import { buildSystemPromptSol } from '../prompts/sol.js';
import { buildSystemPromptTerra } from '../prompts/terra.js';
import { buildSystemPromptGrok43 } from '../prompts/grok43.js';
import { buildSystemPromptGrok46 } from '../prompts/grok46.js';

export { buildSystemPromptSonnet, buildSystemPromptSol, buildSystemPromptTerra, buildSystemPromptGrok43, buildSystemPromptGrok46 };
export const buildSystemPrompt = buildSystemPromptHaiku;
export const buildSystemPromptGpt = buildSystemPromptSol;

// Strip game tags from DM text before displaying
export const cleanDisplayText = (text) => text.replace(/\[[^\]]+\]/g, '').trim();

// ── Dice Engine ────────────────────────────────────────────────────────────────
// All dice rolling happens here in the app, never in the DM

// 5e skill -> governing ability. Rolls named by skill use the right stat
// instead of silently defaulting to 10 (+0).
// The canonical 18 5e skills, in display order, with their governing ability.
// SKILL_ABILITY below also carries aliases (sleight/sleightofhand) for parsing
// roll requests; this list is what the character sheet shows.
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

export const performSkillCheck = (statValue, difficulty, addProfBonus = false, level = 1, gearBonus = 0) => {
  const d20    = rollDie(20);
  const mod    = statMod(statValue);
  const prof   = addProfBonus ? profBonus(level) : 0;
  const total  = d20 + mod + prof + gearBonus;
  const hit    = total >= difficulty;
  return { d20, mod, prof, gearBonus, total, difficulty, hit };
};

export const performAttack = (weapon, stats, level) => {
  weapon = normalizeWeaponDamage(weapon);
  const profBonusValue = weapon.fixedAttackBonus == null ? profBonus(level) : 0;
  const atkRoll         = rollDie(20);
  const statBonus       = weapon.statBonus || 0;
  const weaponBonus     = weapon.bonus || 0;
  const statLabel       = (weapon.attackAbility || 'str').toUpperCase();
  const atkBonus        = weapon.fixedAttackBonus ?? (statBonus + profBonusValue + weaponBonus + (weapon.attackOnlyBonus || 0));
  const totalAtk        = atkRoll + atkBonus;
  const dmgRoll         = rollDice(weapon.damage);
  const dmgBonus        = statBonus + weaponBonus + weapon.damageBonus;
  const crit     = atkRoll === 20;
  const fumble   = atkRoll === 1;
  // Extra damage dice of another type (1d4 radiant, 2d6 fire...). Rolled
  // separately so the DM can narrate the damage types, and — per 5e — the dice
  // double on a critical hit just like the base weapon dice.
  const extras = (weapon.extras || []).map(e => {
    const roll = rollDice(e.dice) + (crit ? rollDice(e.dice) : 0);
    return { ...e, roll };
  });
  const extraTotal = extras.reduce((sum, e) => sum + e.roll, 0);
  const critBonus = crit ? rollDice(weapon.damage) : 0;
  const baseDmg = Math.max(weapon.natural ? 0 : 1, dmgRoll + dmgBonus + critBonus);
  const totalDmg = baseDmg + extraTotal;
  return { atkRoll, atkBonus, totalAtk, statBonus, statLabel, profBonus: profBonusValue, weaponBonus, dmgRoll, dmgBonus, extras, extraTotal, critBonus, baseDmg, totalDmg, crit, fumble };
};

// ── Model configs ──────────────────────────────────────────────────────────────
export const MODEL_CONFIGS = {
  sonnet: {
    provider: 'anthropic',
    model: 'claude-sonnet-4-5',
    max_tokens: 2048,
    label: 'Sonnet',
    emoji: '✨',
  },
  haiku: {
    provider: 'anthropic',
    model: 'claude-haiku-5-5',
    // New tokenizer and adaptive thinking share this output budget.
    max_tokens: 4096,
    output_config: { effort: 'low' },
    label: 'Haiku 5.5',
    emoji: '⚡',
  },
  gpt: {
    provider: 'openai',
    model: 'gpt-5.6-sol',
    max_tokens: 2048,
    reasoning_effort: 'low',
    label: 'GPT Sol',
    emoji: '🧠',
  },
  terra: {
    provider: 'openai',
    model: 'gpt-5.6-terra',
    max_tokens: 2048,
    reasoning_effort: 'medium',
    label: 'GPT Terra',
    emoji: '🌍',
  },
  grok: {
    provider: 'xai',
    model: 'grok-4.3',
    max_tokens: 2048,
    reasoning_effort: 'low',
    label: 'Grok 4.3',
    emoji: '🚀',
  },
  grok46: {
    provider: 'xai',
    model: 'grok-4.6',
    max_tokens: 2048,
    reasoning_effort: 'low',
    label: 'Grok 4.6',
    emoji: '🚀',
  },
  grok47: {
    provider: 'xai',
    model: 'grok-4.7',
    max_tokens: 2048,
    reasoning_effort: 'low',
    label: 'Grok 4.7',
    emoji: '🚀',
  },
};

// Stack duplicate inventory items for display
export const stackInventory = (inventory) => stackCounts(inventory);

// ── The Hook ───────────────────────────────────────────────────────────────────
export function useGame({ charRef, apiKey, openAiApiKey, xAiApiKey, onRequestCapture }) {

  const callDM = async (messages, systemPrompt, modelConfig = MODEL_CONFIGS.sonnet, signal = null, log = null, onPrompt = null, requestCharacter = null) => {
    // Opening generation uses a prepared character before React state updates.
    // All providers must read that same snapshot, not the previous campaign.
    const requestChar = requestCharacter || charRef.current;
    const provider = modelConfig.provider || 'anthropic';
    const fetchDM = (url, init) => fetch(url, {
      ...init,
      ...(onRequestCapture ? { [DM_CAPTURE_KEY]: {
        provider, onCapture:onRequestCapture,
        hints:{ 'Rules / character / world':typeof systemPrompt === 'string' ? systemPrompt : systemPrompt.static,
          'Equipped gear / constructs':systemPrompt.gear, 'Carried items':systemPrompt.items, 'Current state':dynamicTail },
      } } : {}),
    });
    const key = provider === 'openai'
      ? (openAiApiKey || import.meta.env.VITE_OPENAI_KEY)
      : provider === 'xai'
        ? (xAiApiKey || import.meta.env.VITE_XAI_KEY)
        : (apiKey || import.meta.env.VITE_ANTHROPIC_KEY);
    if (!key) {
      const providerName = provider === 'openai' ? 'OpenAI' : provider === 'xai' ? 'xAI' : 'Anthropic';
      throw new Error(`${providerName} API key is missing`);
    }

    // systemPrompt can be a string (legacy) or { static, dynamic }
    // Static block gets cached — bio, rules, companions, NPCs, towns (rarely change)
    // Dynamic block is fresh every message — HP, stats, inventory, gold, location
    // Caching is PREFIX based, so anything volatile must come LAST or it breaks
    // every cache breakpoint behind it. The dynamic state (HP, inventory, coins,
    // equipment) used to sit in the system array between the two breakpoints,
    // which meant any inventory or HP change re-cached the whole message history
    // as well. It now rides on the final user message instead, so both
    // breakpoints stay stable and only the tail is ever rewritten.
    const hasSplit = typeof systemPrompt === 'object' && systemPrompt.static;
    // Three tiers, each its own cache breakpoint, ordered most stable first:
    //   1. rules and world — changes almost never
    //   2. item descriptions — large, but only change when gear does
    //   3. volatile state — small, changes every turn, rides on the last message
    // Item text was previously resent fresh every turn at full price; it is the
    // single largest recurring cost in the prompt.
    // Ordered least volatile first, because caching is prefix-based: a change
    // rebuilds its own block and everything after it, never anything before.
    //   1. static — rules and world, changes almost never
    //   2. gear   — worn equipment and constructs, changes when you equip
    //   3. items  — carried inventory, changes whenever loot arrives
    // Splitting 2 from 3 means picking something up no longer rebuilds the
    // descriptions of everything you are wearing.
    const systemBlocks = hasSplit
      ? [
          { type: 'text', text: systemPrompt.static, cache_control: { type: 'ephemeral' } },
          ...(systemPrompt.gear
            ? [{ type: 'text', text: systemPrompt.gear, cache_control: { type: 'ephemeral' } }]
            : []),
          ...(systemPrompt.items
            ? [{ type: 'text', text: systemPrompt.items, cache_control: { type: 'ephemeral' } }]
            : []),
        ]
      : [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }];
    let dynamicTail = hasSplit ? systemPrompt.dynamic : '';
    // GPT gets its OWN lean dynamic tail. Claude's dynamic prompt contains a large
    // arc-policy essay plus a repeated preflight checklist that Sol does not need.
    // Preserve only the actual CURRENT STATE lines, then add a compact GPT arc block.
    if ((provider === 'openai' || provider === 'xai') && dynamicTail) {
      const arcMarker = '\nACTIVE ARC ANTAGONIST';
      const hooksMarker = '\n\nHOOKS — ARC OR NO ARC:';
      let liveState = dynamicTail;
      const arcIdx = liveState.indexOf(arcMarker);
      if (arcIdx >= 0) liveState = liveState.slice(0, arcIdx);
      const hooksIdx = liveState.indexOf(hooksMarker);
      if (hooksIdx >= 0) liveState = liveState.slice(0, hooksIdx);
      liveState = liveState.trim();

      const gptArc = arcContext(requestChar);

      dynamicTail = liveState + gptArc;
    }

    // Hand the assembled prompt to the caller so it can be recorded for
    // diagnosis. Blocks are passed whole; the caller deduplicates them, since
    // static is usually identical turn to turn.
    const promptRecord = onPrompt ? {
      at: new Date().toISOString(),
      model: modelConfig.model,
      staticBlock: hasSplit ? systemPrompt.static : systemPrompt,
      itemsBlock: hasSplit ? (systemPrompt.items || '') : '',
      dynamicBlock: dynamicTail,
      cachedMessages: messages.length > 2 ? messages.slice(0, -2).map(m => ({ role: m.role, content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) })) : [],
      freshMessages: (messages.length > 2 ? messages.slice(-2) : messages).map(m => ({ role: m.role, content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content) })),
    } : null;

    if (provider === 'xai') {
      // xAI Responses API is OpenAI-compatible, but its prompt cache is automatic.
      // Keep the same stable-prefix ordering and provide a sticky prompt_cache_key
      // without sending OpenAI-specific explicit cache breakpoint fields.
      const grokCtx = hasSplit ? buildCtxSections(requestChar) : null;
      const grokLocationContext = grokCtx
        ? [grokCtx.npcSection, grokCtx.townsSection].filter(Boolean).join('\n')
        : '';
      const developerContent = [
        { type: 'input_text', text: hasSplit ? systemPrompt.static : systemPrompt },
        ...(grokLocationContext ? [{ type: 'input_text', text: grokLocationContext }] : []),
        ...(hasSplit && systemPrompt.gear ? [{ type: 'input_text', text: systemPrompt.gear }] : []),
        ...(hasSplit && systemPrompt.items ? [{ type: 'input_text', text: systemPrompt.items }] : []),
      ];

      const input = [{ type: 'message', role: 'developer', content: developerContent }];
      messages.forEach((m, i) => {
        let text = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
        if (dynamicTail && i === messages.length - 1) text = `${text}\n\n${dynamicTail}`;
        const role = m.role === 'assistant' ? 'assistant' : 'user';
        input.push({
          type: 'message',
          role,
          content: [{ type: role === 'assistant' ? 'output_text' : 'input_text', text }],
        });
      });

      const res = await fetchDM('https://api.x.ai/v1/responses', {
        method: 'POST',
        signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: modelConfig.model,
          input,
          max_output_tokens: modelConfig.max_tokens,
          reasoning: { effort: modelConfig.reasoning_effort || 'low' },
          prompt_cache_key: `ai-dnd:${modelConfig.model}:${requestChar?.name || 'character'}`,
          store: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error?.message || `xAI API error ${res.status}`);
      if (data.status === 'incomplete') {
        throw new Error(`Grok reply incomplete${data.incomplete_details?.reason ? `: ${data.incomplete_details.reason}` : ''}`);
      }
      const text = (data.output || [])
        .filter(item => item?.type === 'message')
        .flatMap(item => item.content || [])
        .filter(part => part?.type === 'output_text')
        .map(part => part.text || '')
        .join('') || '...';
      const totalInput = data.usage?.input_tokens || 0;
      const cached = data.usage?.input_tokens_details?.cached_tokens || 0;
      const usage = {
        input_tokens: Math.max(0, totalInput - cached),
        output_tokens: data.usage?.output_tokens || 0,
        cache_read_input_tokens: cached,
        cache_creation_input_tokens: 0,
        total_tokens: data.usage?.total_tokens || (totalInput + (data.usage?.output_tokens || 0)),
        provider: 'xai',
      };
      if (log) log(`[CACHE] xAI actual: total ${totalInput.toLocaleString()} · cached ${cached.toLocaleString()} · fresh ${Math.max(0, totalInput - cached).toLocaleString()}`);
      if (promptRecord) onPrompt({ ...promptRecord, usage });
      return { text, usage };
    }

    if (provider === 'openai') {
      // OpenAI prompt caching is automatic and prefix-based. Preserve the same
      // stable -> gear -> carried-items -> history -> volatile-state ordering as
      // Anthropic, but do not send Anthropic cache_control objects.
      // GPT prompt experiment: OpenAI gets a lighter prompt than Sonnet/Haiku.
      // Location-tiered NPC/town context is intentionally removed from the first
      // cache layer and reinserted after its breakpoint below. A [LOCATION:] tag
      // can therefore change nearby/distant detail without invalidating ~13k rules.
      const gptCtx = hasSplit ? buildCtxSections(requestChar) : null;
      const gptLocationContext = gptCtx
        ? [gptCtx.npcSection, gptCtx.townsSection].filter(Boolean).join('\n')
        : '';
      // GPT arrives here with its final static instructions already assembled by
      // buildSystemPromptGpt(). callDM only handles cache layout and transport.
      const gptStaticInstructions = hasSplit ? systemPrompt.static : systemPrompt;

      const cacheBreakpoint = () => ({ mode: 'explicit' });
      const developerContent = [
        {
          type: 'input_text',
          text: gptStaticInstructions,
          prompt_cache_breakpoint: cacheBreakpoint(),
        },
        ...(gptLocationContext ? [{
          type: 'input_text',
          text: gptLocationContext,
          ...(!systemPrompt.gear ? { prompt_cache_breakpoint: cacheBreakpoint() } : {}),
        }] : []),
        ...(hasSplit && systemPrompt.gear ? [{
          type: 'input_text',
          text: systemPrompt.gear,
          prompt_cache_breakpoint: cacheBreakpoint(),
        }] : []),
        ...(hasSplit && systemPrompt.items ? [{
          type: 'input_text',
          text: systemPrompt.items,
        }] : []),
      ];

      const stableHistoryCount = Math.max(0, messages.length - 2);
      const previousHistoryBoundary = stableHistoryCount >= 3 ? stableHistoryCount - 3 : -1;
      const currentHistoryBoundary = stableHistoryCount >= 1 ? stableHistoryCount - 1 : -1;
      const input = [{
        type: 'message',
        role: 'developer',
        content: developerContent,
      }];

      messages.forEach((m, i) => {
        let text = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
        if (dynamicTail && i === messages.length - 1) text = `${text}\n\n${dynamicTail}`;
        const markHistory = i === previousHistoryBoundary || i === currentHistoryBoundary;
        const role = m.role === 'assistant' ? 'assistant' : 'user';
        input.push({
          type: 'message',
          role,
          content: [{
            // Responses API assistant history accepts output_text/refusal, while
            // user/developer messages accept input_text. The breakpoint itself
            // works on either role-valid text content item.
            type: role === 'assistant' ? 'output_text' : 'input_text',
            text,
            ...(markHistory ? { prompt_cache_breakpoint: cacheBreakpoint() } : {}),
          }],
        });
      });

      const res = await fetchDM('https://api.openai.com/v1/responses', {
        method: 'POST',
        signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: modelConfig.model,
          input,
          max_output_tokens: modelConfig.max_tokens,
          reasoning: { effort: modelConfig.reasoning_effort || 'low' },
          text: { verbosity: 'low' },
          prompt_cache_key: `ai-dnd:${modelConfig.model}:${requestChar?.name || 'character'}`,
          prompt_cache_options: { mode: 'explicit', ttl: '30m' },
          store: false,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `OpenAI API error ${res.status}`);
      }
      const data = await res.json();
      const text = (data.output || [])
        .filter(item => item?.type === 'message')
        .flatMap(item => item.content || [])
        .filter(part => part?.type === 'output_text')
        .map(part => part.text || '')
        .join('') || '...';
      const totalInput = data.usage?.input_tokens || 0;
      const cached = data.usage?.input_tokens_details?.cached_tokens || 0;
      const cacheWrite = data.usage?.input_tokens_details?.cache_write_tokens || 0;
      const usage = {
        input_tokens: Math.max(0, totalInput - cached - cacheWrite),
        output_tokens: data.usage?.output_tokens || 0,
        cache_read_input_tokens: cached,
        cache_creation_input_tokens: cacheWrite,
        total_tokens: data.usage?.total_tokens || (totalInput + (data.usage?.output_tokens || 0)),
        provider: 'openai',
      };
      if (log) log(`[CACHE] OpenAI actual: total ${totalInput.toLocaleString()} · cached ${cached.toLocaleString()} · write ${cacheWrite.toLocaleString()} · uncached ${Math.max(0, totalInput - cached - cacheWrite).toLocaleString()}`);
      if (promptRecord) onPrompt({ ...promptRecord, usage });
      return { text, usage };
    }

    const res = await fetchDM('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: modelConfig.model,
        max_tokens: modelConfig.max_tokens,
        ...(modelConfig.output_config ? { output_config: modelConfig.output_config } : {}),
        system: systemBlocks,
        // Cache the stable history (everything except the last 2 messages)
        // The last message before the tail gets the cache checkpoint
        messages: (msgs => {
          // Append the volatile state to the FINAL message so it sits after both
          // cache breakpoints rather than in front of them.
          if (!dynamicTail || !msgs.length) return msgs;
          const out = [...msgs];
          const last = out[out.length - 1];
          const text = typeof last.content === 'string' ? last.content : JSON.stringify(last.content);
          out[out.length - 1] = { ...last, content: `${text}\n\n${dynamicTail}` };
          return out;
        })(messages.length > 2
          ? [
              ...messages.slice(0, -2).map((m, i) =>
                i === messages.slice(0, -2).length - 1
                  ? {
                      ...m,
                      content: [{ type: 'text', text: typeof m.content === 'string' ? m.content : JSON.stringify(m.content), cache_control: { type: 'ephemeral' } }]
                    }
                  : m
              ),
              ...messages.slice(-2)
            ]
          : messages),
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${res.status}`);
    }
    const data = await res.json();
    if (promptRecord) onPrompt({ ...promptRecord, usage: data.usage || null });
    if (data.stop_reason === 'refusal') throw new Error('Anthropic declined this request.');
    const text = (data.content || []).filter(block => block.type === 'text').map(block => block.text || '').join('\n').trim();
    if (!text) throw new Error(data.stop_reason === 'max_tokens' ? 'The model used its output budget before producing narration. Please retry.' : 'Anthropic returned no narration. Please retry.');
    return { text, usage: data.usage || null };
  };

  // Process player action — handle attacks, intercepted skill rolls etc
  const buildActionContext = (userMsg, log) => {
    const char   = charRef.current;
    const rolls  = [];
    let context  = '';
    let rollResult = null;

    // Attack detection — only explicit combat actions
    // Excluded: "cut" (cut a deal, cut through), "kill" (too ambiguous in dialogue/planning)
    const attackWords = /\b(attack|strike|stab|slash|swing|lunge|thrust|smite|bash|cleave|slice|hack|fight|engage|charge|shoot|fire|loose|punch|kick|headbutt|bite|claw|gore|ram)\b/i;
    // Don't trigger if the attack word is inside quotes (player is speaking dialogue, not acting)
    const insideQuotes = /["'「][^"'「」]*\b(attack|strike|stab|slash|swing|lunge|thrust|smite|bash|cleave|slice|hack|fight|engage|charge|shoot|fire|loose|punch|kick|headbutt|bite|claw|gore|ram)\b[^"'「」]*["'」]/i;
    if (attackWords.test(userMsg) && !insideQuotes.test(userMsg) && !/\b(don't|dont|not|no|avoid|retreat|run|flee|hide|sneak)\b/i.test(userMsg)) {
      let sneakApplied = false;
      const natural = declaredNaturalAttack(userMsg);
      const hands = natural ? [natural] : declaredAttackHands(userMsg,char);
      for (const hand of hands) {
        const explicitlyArmed = /\b(?:main[- ]?hand|off[- ]?hand|both weapons|both blades)\b/i.test(userMsg) || ['mainhand','offhand'].some(h=>char.slots?.[h] && userMsg.toLowerCase().includes(char.slots[h].toLowerCase()));
        const weapon = needsFormAdjudication(char) && !explicitlyArmed ? null : resolveAttackProfile(char,hand,{automatic:true});
        if (!weapon) log?.(`[ATTACK] No weapon definition in ${hand} — no automated roll made for that hand`);
        if (weapon) {
          const result = performAttack(weapon, char.stats, char.level);

          // Check for sneak attack
          const rogueLevels = (char.classLevels || {}).Rogue || 0;
          const isStealth   = /\b(hiding|hidden|shadow|stealth|sneak|ambush|surprise|dark|darkness|unseen|undetected|ghost|backstab|behind|silently)\b/i.test(userMsg);
          let sneakDmg = 0;
          let sneakDesc = '';
          if (!weapon.natural && rogueLevels > 0 && isStealth && !result.fumble && !sneakApplied) {
            sneakApplied = true;
            const sneakDice = ['1d6','1d6','2d6','2d6','3d6'][Math.min(rogueLevels-1,4)];
            sneakDmg = rollDice(sneakDice);
            sneakDesc = ` + ${sneakDmg} sneak attack (${sneakDice})`;
          }

          if (result.crit) {
            const bonusDmg = result.critBonus;
            result.totalDmg += sneakDmg;
            const extraDesc = result.extras?.length ? result.extras.map(e => `+${e.roll} ${e.type} (${e.dice}, doubled)`).join('') : '';
            log?.(`[ATTACK] CRIT ${weapon.name}: d20=20 (nat) → dmg ${result.dmgRoll}+${result.dmgBonus}+${bonusDmg} crit${sneakDmg?`+${sneakDmg} sneak`:''}${extraDesc} = ${result.totalDmg}`);
            context += `\n\n[GAME DATA — ${hand} CRITICAL HIT with ${weapon.name}. Attack: ${result.atkRoll}(nat20)=${result.totalAtk} to hit. Damage: ${result.dmgRoll}+${result.dmgBonus}+${bonusDmg} crit bonus${sneakDmg?`+${sneakDmg} sneak`:''}${extraDesc} = ${result.totalDmg}. ${weapon.damageType ? 'Base damage type: '+weapon.damageType+(weapon.magical?' (magical)':'')+'. ' : ''}Narrate the player's action first, then resolve the outcome using this roll. Do NOT output any [HP:] or [DAMAGE:] tag for this attack — those tags hurt the PLAYER. The enemy's wounds are prose only.]`;
          } else if (result.fumble) {
            log?.(`[ATTACK] FUMBLE ${weapon.name}: d20=1 (nat) → automatic miss`);
            context += `\n\n[GAME DATA — ${hand} FUMBLE with ${weapon.name}. Attack roll: 1 (nat 1) — automatic miss. Narrate the player's action first, then the fumble.]`;
          } else {
            result.totalDmg += sneakDmg;
            const extraDesc2 = result.extras?.length ? result.extras.map(e => `+${e.roll} ${e.type} (${e.dice})`).join('') : '';
            log?.(`[ATTACK] ${weapon.name}: d20=${result.atkRoll} + ${result.statLabel}(${result.statBonus}) + prof(${result.profBonus})${result.weaponBonus ? ` + weapon(${result.weaponBonus})` : ''} = ${result.totalAtk} to hit → dmg ${result.dmgRoll}+${result.dmgBonus}${extraDesc2}${sneakDesc}=${result.totalDmg}`);
            context += `\n\n[GAME DATA — ${hand}: ${weapon.name} attack roll: d20=${result.atkRoll}+${result.atkBonus}=${result.totalAtk} to hit; damage if hit: ${result.dmgRoll}+${result.dmgBonus}${extraDesc2}${sneakDesc}=${result.totalDmg}. ${weapon.damageType ? 'Base damage type: '+weapon.damageType+(weapon.magical?' (magical)':'')+'. ' : ''}Narrate the player's action first, then resolve the outcome using this roll. Do NOT output any [HP:] or [DAMAGE:] tag for this attack — those tags hurt the PLAYER. The enemy's wounds are prose only.]`;
          }
          rolls.push({
            hand,
            weapon: weapon.name,
            label: `${weapon.name}${sneakDmg?' + Sneak Attack':''}`,
            value: result.totalAtk,
            dc: null,
            dmg: result.totalDmg,
            crit: result.crit,
            fumble: result.fumble,
            sneak: sneakDmg > 0,
          });
        }
      }
      const equipment = ['mainhand','offhand'].map(hand=>`${hand}: ${char.slots?.[hand] || 'empty'}`).join('; ');
      context += `\n\n[ATTACK ROLL COVERAGE — Equipped hands: ${equipment}. Declared attack hands: ${hands.join(', ')}. App rolls above cover only ${rolls.map(r=>`${r.hand} (${r.weapon})`).join(', ') || 'none of these attacks'}. Each listed result resolves one attack only, not every attack in a declared sequence. Missing automated data does NOT prohibit an offhand attack or another established capability. For genuinely uncertain unrolled attacks use the appropriate hand or named natural attack ROLL; when form-capable, confirm the currently established body and use the form attack ROLL if transformed. Do not substitute an equipped weapon for a declared natural attack. Do not reroll attacks already resolved above or add attacks the player did not declare. Judge legal attack counts, action economy, and offhand bonus-attack ability-damage restrictions from established rules/features; do not treat this automation as their limit.]`;
      rollResult = rolls.length > 1 ? {...rolls[0],attacks:rolls} : rolls[0] || null;
    }

    return { context, rollResult };
  };

  // When DM requests a skill roll, intercept and roll it
  const interceptRollRequest = (dmText, char, log) => {
    // Tolerant of how the DM phrases it: "[ROLL: dexterity difficulty 15]",
    // "[ROLL: dexterity saving throw difficulty 15]", "[ROLL: perception check DC 14]".
    // Previously only the bare "<stat> difficulty <N>" form matched, so every
    // saving throw silently failed to roll at all.
    const form = parseFormAttack(dmText);
    if (form) {
      const {weapon,dc}=form;
      const result=performAttack(weapon,char.stats,char.level);
      const hit=result.crit||(!result.fumble&&result.totalAtk>=dc);
      log?.(`[ROLL] Form attack: ${result.totalAtk} vs ${dc}; ${hit?'HIT':'MISS'}`);
      return {resultText:`[ROLL RESULT: form attack — d20 ${result.atkRoll} + form attack bonus ${result.atkBonus} = ${result.totalAtk} vs difficulty ${dc} — ${hit?'HIT':'MISS'}${hit?`; damage ${result.totalDmg} ${weapon.damageType}${result.crit?' (critical)':''}`:''}]`,rollResult:{label:'Form Attack',hand:'form',weapon:weapon.name,value:result.totalAtk,dc,dmg:hit?result.totalDmg:null,crit:result.crit,fumble:result.fumble}};
    }
    if (/\[ROLL:\s*form attack\b/i.test(dmText)) return {resultText:'[ROLL RESULT: invalid temporary form attack specification. Use established form mechanics and the documented form attack syntax; do not treat this as an attack failure.]',rollResult:null};
    const rollMatch = dmText.match(/\[ROLL:\s*([a-z' -]+?)\s*(saving throw|save|check)?\s*(?:difficulty|dc)\s*(\d+)\s*(?:ac)?\s*\]/i);
    if (!rollMatch) return { resultText: null, rollResult: null };

    const statLabel = rollMatch[1].trim().toLowerCase();          // as written, for display
    const statName  = statLabel.replace(/[\s-]+/g, '');                // normalised, for lookup
    const isSave   = /sav/i.test(rollMatch[2] || '');
    const diff     = parseInt(rollMatch[3]);
    // An "attack" isn't an ability or a skill — it's the equipped weapon's own
    // to-hit bonus. Without this it fell through to a stat that doesn't exist
    // and rolled at +0 regardless of Strength or weapon.
    if (/^(?:(?:mainhand|offhand)(?:attack|attackroll)?|attack|attackroll|attacks|tohit|hit|melee|ranged|weapon|weaponattack|(?:unarmed|unarmedstrike|punch|kick|headbutt|claws?|talons?|hooves|hoof|horns?|bite|vampiricbite|ram|tail)(?:attack|attackroll)?)$/.test(statName)) {
      const explicitNatural = /^(?:unarmed|punch|kick|headbutt|claw|talon|hooves|hoof|horn|bite|vampiricbite|ram|tail)/.test(statName);
      const hand = explicitNatural ? statName.replace(/attack(?:roll)?$/,'') : statName.startsWith('offhand') ? 'offhand' : 'mainhand';
      const attackWeapon = resolveAttackProfile(char,hand);
      if (!attackWeapon) return {
        resultText: `[ROLL RESULT: ${hand} attack roll unavailable — ${char.slots?.[hand] || 'no registered attack profile'} has no registered weapon mechanics. This is missing automation data, not a rule that the declared action is impossible. Use established capability or form attack rules; do not substitute another weapon or invent statistics.]`,
        rollResult: null,
      };
      const label=attackWeapon.name;
      const result = performAttack(attackWeapon, char.stats, char.level);
      const hit = result.crit || (!result.fumble && result.totalAtk >= diff);
      log?.(`[ROLL] ${statLabel} with ${label}: d20=${result.atkRoll} + ${result.statLabel}(${result.statBonus}) + prof(${result.profBonus})${result.weaponBonus ? ` + weapon(${result.weaponBonus})` : ''}${attackWeapon.attackOnlyBonus ? ` + unarmed gear(${attackWeapon.attackOnlyBonus})` : ''} = ${result.totalAtk} vs DC${diff} — ${hit?'HIT':'MISS'}`);
      return {
        resultText: `[ROLL RESULT: ${hand} attack with ${label} — d20 ${result.atkRoll} + ${result.statLabel} ${result.statBonus} + proficiency ${result.profBonus}${result.weaponBonus ? ` + equipment ${result.weaponBonus}` : ''}${attackWeapon.attackOnlyBonus ? ` + unarmed equipment ${attackWeapon.attackOnlyBonus}` : ''} = ${result.totalAtk} vs difficulty ${diff} — ${hit ? 'HIT' : 'MISS'}${hit ? `; damage ${result.totalDmg} total (${result.baseDmg}${attackWeapon.damageType?' '+attackWeapon.damageType:' base'}${result.extras.map(e=>` + ${e.roll} ${e.type}`).join('')})${result.crit?' (critical)':''}` : ''}]`,
        rollResult: {
          label: `${hand}: ${label}`,
          hand,
          weapon: label,
          value: result.totalAtk,
          dc: diff,
          dmg: hit ? result.totalDmg : null,
          crit: result.crit,
          fumble: result.fumble,
        },
      };
    }

    // There is no "defence roll" in 5e — AC is passive and attackers roll
    // against it. If the DM asks for one anyway, treat it as the dodge it
    // means: a Dexterity save, rather than rolling against a stat of 10.
    const DEFENCE_AS_DEX = /^(defence|defense|dodge|parry|evade|evasion|block|ac|armorclass|armourclass)$/;
    const statMap  = { strength:'str', dexterity:'dex', constitution:'con', intelligence:'int', wisdom:'wis', charisma:'cha' };
    const statKey  = statMap[statName] || SKILL_ABILITY[statName]
                   || (DEFENCE_AS_DEX.test(statName) ? 'dex' : statName);
    if (DEFENCE_AS_DEX.test(statName)) {
      log?.(`[ROLL] "${statLabel}" is not a 5e roll — AC is passive. Resolved as a Dexterity save.`);
    }
    // Anything that maps to nothing silently rolls against a phantom 10. Say so
    // in the log rather than letting it pass unnoticed.
    if (!statMap[statName] && !SKILL_ABILITY[statName] && !['str','dex','con','int','wis','cha'].includes(statKey)) {
      log?.(`[ROLL] WARNING: "${statLabel}" is not a known ability or skill — rolling against a default of 10 (+0). Tell the DM to name an ability or a 5e skill.`);
    }
    const effStats = effectiveStats(char.stats, char.slots, char.items || {});
    const statVal  = effStats[statKey] || 10;
    // Equipped gear with a bonus for this exact skill (e.g. stealth:+3) adds flat
    const db = allItems(char.items || {});
    let gearBonus = 0;
    Object.values(char.slots || {}).forEach(itemName => {
      const b = itemName && db[itemName]?.bonuses;
      if (b && typeof b[statName] === 'number') gearBonus += b[statName];
    });
    const check    = performSkillCheck(statVal, diff, true, char.level, gearBonus);
    const kind     = isSave ? 'saving throw' : 'check';

    log?.(`[ROLL] ${statLabel} ${kind} (${statKey}): d20=${check.d20}+${check.mod}+${check.prof}${gearBonus?`+${gearBonus}gear`:''}=${check.total} vs DC${diff} — ${check.hit?'SUCCESS':'FAILURE'}`);

    const resultText = `[ROLL RESULT: ${statLabel} ${kind} — d20 rolled ${check.d20} + ${check.mod} ${statKey.toUpperCase()} modifier + ${check.prof} proficiency${gearBonus ? ` + ${gearBonus} equipment` : ''} = ${check.total} vs difficulty ${diff} — ${check.hit ? 'SUCCESS' : 'FAILURE'}]`;
    const rollResult = {
      label: `${statName.charAt(0).toUpperCase() + statName.slice(1)} Check`,
      value: check.total,
      dc: diff,
    };

    return { resultText, rollResult };
  };

  // Keep the prompt cache warm across a short break. A cache READ refreshes the
  // 5-minute TTL, so one minimal call costs ~$0.006 against ~$0.071 to rebuild
  // the block from scratch — about 12x cheaper. Deliberately fired ONCE: pinging
  // continuously overtakes the cost of a single rebuild after roughly 50
  // minutes idle, so a lone extension is the whole of the win.
  const pingCache = async (systemPrompt, modelKey = 'sonnet') => {
    const key = apiKey || import.meta.env.VITE_ANTHROPIC_KEY;
    if (!key || !systemPrompt?.static) return null;
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({
          model: MODEL_CONFIGS[modelKey]?.model || MODEL_CONFIGS.sonnet.model,
          ...(MODEL_CONFIGS[modelKey]?.output_config ? { output_config: MODEL_CONFIGS[modelKey].output_config } : {}),
          max_tokens: 1,
          // The cached prefix must match the real call EXACTLY or this reads
          // nothing and writes a second entry instead.
          system: [{ type: 'text', text: systemPrompt.static, cache_control: { type: 'ephemeral' } }],
          messages: [{ role: 'user', content: '.' }],
        }),
      });
      if (!res.ok) return null;
      return await res.json();
    } catch { return null; }
  };

  return { callDM, buildActionContext, interceptRollRequest, pingCache };
}





