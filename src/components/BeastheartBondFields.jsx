import { colors } from '../styles/theme.js';

export function BeastheartBondFields({ character, choice, onChange }) {
  const names = Object.keys(character.companions || {});
  const existing = names.find(n => n.toLowerCase() === choice.name.trim().toLowerCase());
  const field = {display:'block', width:'100%', boxSizing:'border-box', margin:'4px 0 8px', padding:8,
    background:colors.bg, color:colors.text, border:'1px solid ' + colors.border, borderRadius:4};
  return <fieldset style={{color:colors.textFaint, border:'1px solid ' + colors.borderDim, margin:'0 0 12px'}}>
    <legend>Bonded companion</legend>
    <label>Companion name
      <input style={field} value={choice.name} list="beastheart-companions" placeholder="e.g. Bramble"
        onChange={e => onChange({...choice, name:e.target.value})} />
    </label>
    <datalist id="beastheart-companions">{names.map(n => <option key={n} value={n} />)}</datalist>
    {existing ? <small>{character.companions[existing].race || existing} · Existing companion</small> :
      <label>Creature species
        <input style={field} value={choice.species} placeholder="e.g. Owlbear or displacer beast"
          onChange={e => onChange({...choice, species:e.target.value})} />
      </label>}
  </fieldset>;
}
