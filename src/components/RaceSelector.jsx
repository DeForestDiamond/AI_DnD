import { Fragment } from 'react';
import { raceGroups, migrateRace, RACE_TRAITS } from '../constants/raceTraits.js';
import { colors, fonts, cardStyle } from '../styles/theme.js';

// Short card teasers are presentation-only. Full race descriptions, bonuses
// and traits remain in the authoritative catalogue and selected detail panel.
const cardDescriptions = {
  Aasimar: 'Celestial-touched people.',
  Aarakocra: 'Avian folk of the skies.',
  Autognome: 'Mechanical gnomelike constructs.',
  Bugbear: 'Long-limbed ambushers.',
  Cambion: 'Winged mortal-fiend offspring.',
  Centaur: 'Swift equine fey.',
  Changeling: 'Shapechanging humanoids.',
  Dhampir: 'Vampire-touched wanderers.',
  Dragonborn: 'Proud draconic humanoids.',
  Dwarf: 'Hardy people of stone.',
  Elf: 'Long-lived, graceful fey descendants.',
  Fairy: 'Small, winged fey.',
  Firbolg: 'Giant-kin guardians of nature.',
  Genasi: 'Elemental-blooded people.',
  Giff: 'Hippo-like astral travelers.',
  Githyanki: 'Astral warriors and psionic hunters.',
  Githzerai: 'Disciplined psionic ascetics.',
  Gnome: 'Small, ingenious folk.',
  Goblin: 'Small and cunning goblinoids.',
  Goliath: 'Towering descendants of giants.',
  Hadozee: 'Gliding simian folk.',
  'Half-Elf': 'Of human and elven heritage.',
  'Half-Orc': 'Fierce and resilient warriors.',
  Halfling: 'Lucky, nimble wanderers.',
  Harengon: 'Quick rabbitfolk.',
  Hexblood: 'Hag-touched beings.',
  Hobgoblin: 'Martial fey-descended goblinoids.',
  Human: 'Adaptable and ambitious people.',
  Kalashtar: 'Spirit-bonded people of dreams.',
  Kender: 'Fearless, curious wanderers.',
  Kenku: 'Clever corvid mimics.',
  Kobold: 'Small draconic folk.',
  Leonin: 'Lionlike warriors.',
  Lizardfolk: 'Reptilian survivors.',
  Loxodon: 'Elephantine people.',
  Minotaur: 'Powerful horned humanoids.',
  Orc: 'Powerful, enduring people.',
  Owlin: 'Quiet owlfolk.',
  Plasmoid: 'Amorphous ooze people.',
  Reborn: 'Returned from death.',
  Satyr: 'Revel-loving fey.',
  Shifter: 'Bestial humanoids.',
  'Simic Hybrid': 'Magically adapted humanoids.',
  Tabaxi: 'Agile feline wanderers.',
  'Thri-kreen': 'Insectoid travelers.',
  Tiefling: 'Fiend-touched people.',
  Tortle: 'Shelled wanderers.',
  Triton: 'Aquatic guardians.',
  Vedalken: 'Analytical amphibious people.',
  Warforged: 'Living magical constructs.',
  'Yuan-ti': 'Serpent-blooded humanoids.',
};

// Both screens share the same catalogue and ancestry selection; creation uses
// the same visual card language as class selection, tools use compact fields.
export function RaceSelector({race,onChange,inputStyle,labelStyle,layout='compact'}) {
  const selected = migrateRace(race);
  const groups = raceGroups(selected);
  const group = groups.find(g => g.name === selected?.family);
  const style = inputStyle || {display:'block',width:'100%',boxSizing:'border-box',background:colors.bgDark,color:colors.text,border:`1px solid ${colors.border}`,padding:10,borderRadius:4,marginTop:5,colorScheme:'dark'};
  const label = labelStyle || {display:'block',color:colors.gold,fontSize:13,marginBottom:12};
  const ancestry = <>
    {group?.variants.length > 1 && <label style={label}>Subrace / Ancestry<select aria-label="Subrace / Ancestry" style={style} value={selected.name} onChange={e=>onChange(group.variants.find(r=>r.name === e.target.value))}>
      {group.variants.map(r=><option key={r.name} value={r.name}>{r.ancestry || 'General (legacy)'}</option>)}
    </select></label>}
    {selected && <div style={{fontSize:12,color:colors.textFaint,lineHeight:1.5,marginBottom:12}}>
      <strong style={{color:colors.gold}}>{selected.name}</strong> — {selected.desc || ''}
      {selected.bonus && <div style={{marginTop:6,color:colors.gold}}>{Object.entries(selected.bonus).filter(([,v])=>v).map(([k,v])=>k.toUpperCase()+' +'+v).join(' · ')}</div>}
      {RACE_TRAITS[selected.name]?.traits.length > 0 && <details style={{marginTop:8}}><summary>Racial traits</summary>{RACE_TRAITS[selected.name].traits.map(t=><div key={t.name} style={{marginTop:6}}><strong>{t.name}:</strong> {t.desc}</div>)}</details>}
    </div>}
  </>;
  if (layout === 'cards') {
    const rows = Array.from({length:Math.ceil(groups.length/2)},(_,i)=>groups.slice(i*2,i*2+2));
    return <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:12,marginBottom:24}}>
      {rows.map(row=><Fragment key={row[0].name}>
        {row.map(g=>{
          const representative = g.variants[0];
          const active = group?.name === g.name;
          return <button type="button" key={g.name} aria-label={g.name} aria-pressed={active} onClick={()=>{if(!active)onChange(representative);}}
            style={{...cardStyle(active),display:'grid',gridTemplateRows:'34px 36.4px 36px 15px',gap:4,alignContent:'start',alignItems:'start',justifyItems:'stretch',textAlign:'left',fontFamily:fonts.body,minWidth:0,width:'100%',boxSizing:'border-box',color:colors.text,height:'auto',padding:12,transform:'none'}}>
            <div style={{fontSize:28,lineHeight:'34px',height:34}}>{representative.emoji || '🧬'}</div>
            <div style={{fontFamily:fonts.display,color:colors.gold,fontSize:13,lineHeight:1.4,overflowWrap:'anywhere',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{g.name}</div>
            <div style={{fontSize:12,color:colors.textFaint,lineHeight:1.5,overflowWrap:'anywhere',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{cardDescriptions[g.name] || representative.desc || 'Custom heritage.'}</div>
            <div style={{fontSize:10,color:colors.gold,lineHeight:1.5}}>{g.variants.length > 1 ? `${g.variants.length} heritage options` : '\u00a0'}</div>
          </button>;
        })}
        {row.some(g=>g.name===group?.name) && <div style={{gridColumn:'1 / -1',border:`1px solid ${colors.borderDim}`,borderRadius:6,padding:14,background:'rgba(201,168,76,0.06)',minWidth:0}}>
          {ancestry}
        </div>}
      </Fragment>)}
    </div>;
  }
  return <>
    <label style={label}>Race<select aria-label="Race" style={style} value={group?.name || ''} onChange={e=>{
      const next = groups.find(g=>g.name === e.target.value);
      if(next) onChange(next.variants[0]);
    }}>
      {!group && <option value="">Choose a race…</option>}
      {groups.map(g=><option key={g.name}>{g.name}</option>)}
    </select></label>
    {ancestry}
  </>;
}
