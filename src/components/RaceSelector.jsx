import { Fragment } from 'react';
import { raceGroups, migrateRace, RACE_TRAITS } from '../constants/raceTraits.js';
import { colors, fonts, cardStyle } from '../styles/theme.js';

const familyDescriptions = {
  Goliath: 'Towering descendants of giants, with supernatural gifts inherited from their giant ancestry.',
  Genasi: 'Elemental-blooded people whose heritage grants powers of air, earth, fire or water.',
  Shifter: 'Bestial humanoids who can unleash the power of their animal ancestry.',
  Dragonborn: 'Proud draconic humanoids with a breath weapon and resistance shaped by their dragon ancestry.',
  Aasimar: 'Celestial-touched people with healing magic and powerful transformations.',
  Tiefling: 'Fiend-touched people with inherited magic and supernatural resistance.',
  'Half-Elf': 'Born of human and elven heritage, with adaptable talents and ancestral gifts.',
  Elf: 'Graceful, long-lived people with keen senses, fey ancestry and diverse magical traditions.',
  Dwarf: 'Hardy people renowned for resilience, craftsmanship and their deep connection to stone.',
  Gnome: 'Small, ingenious people with a natural talent for magic, invention or stealth.',
  Halfling: 'Small, courageous and lucky wanderers with an instinct for slipping out of trouble.',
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
            style={{...cardStyle(active),display:'block',textAlign:'left',fontFamily:fonts.body,minWidth:0,width:'100%',boxSizing:'border-box',color:colors.text}}>
            <div style={{fontSize:28,marginBottom:6}}>{representative.emoji || '🧬'}</div>
            <div style={{fontFamily:fonts.display,color:colors.gold,fontSize:13,marginBottom:4}}>{g.name}</div>
            <div style={{fontSize:12,color:colors.textFaint,lineHeight:1.5,overflowWrap:'anywhere'}}>{familyDescriptions[g.name] || representative.desc}</div>
            {g.variants.length > 1 && <div style={{fontSize:10,color:colors.gold,marginTop:8}}>{g.variants.length} heritage options</div>}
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
