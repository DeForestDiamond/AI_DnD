import { raceGroups, migrateRace, RACE_TRAITS } from '../constants/raceTraits.js';
import { colors } from '../styles/theme.js';

// Shared by initial creation and every Character Tools mode.
export function RaceSelector({race,onChange,inputStyle,labelStyle}) {
  const selected = migrateRace(race);
  const groups = raceGroups(selected);
  const group = groups.find(g => g.name === selected?.family);
  const style = inputStyle || {display:'block',width:'100%',boxSizing:'border-box',background:colors.bgDark,color:colors.text,border:`1px solid ${colors.border}`,padding:10,borderRadius:4,marginTop:5,colorScheme:'dark'};
  const label = labelStyle || {display:'block',color:colors.gold,fontSize:13,marginBottom:12};
  return <>
    <label style={label}>Race<select aria-label="Race" style={style} value={group?.name || ''} onChange={e=>{
      const next = groups.find(g=>g.name === e.target.value);
      if(next) onChange(next.variants[0]);
    }}>
      {!group && <option value="">Choose a race…</option>}
      {groups.map(g=><option key={g.name}>{g.name}</option>)}
    </select></label>
    {group?.variants.length > 1 && <label style={label}>Subrace / Ancestry<select aria-label="Subrace / Ancestry" style={style} value={selected.name} onChange={e=>onChange(group.variants.find(r=>r.name === e.target.value))}>
      {group.variants.map(r=><option key={r.name} value={r.name}>{r.ancestry || 'General (legacy)'}</option>)}
    </select></label>}
    {selected && <div style={{fontSize:12,color:colors.textFaint,lineHeight:1.5,marginBottom:12}}>
      <strong>{selected.name}</strong> — {selected.desc || ''}
      {selected.bonus && <div>{Object.entries(selected.bonus).filter(([,v])=>v).map(([k,v])=>k.toUpperCase()+' +'+v).join(' · ')}</div>}
      {RACE_TRAITS[selected.name]?.traits.length > 0 && <details><summary>Racial traits</summary>{RACE_TRAITS[selected.name].traits.map(t=><div key={t.name}><strong>{t.name}:</strong> {t.desc}</div>)}</details>}
    </div>}
  </>;
}
