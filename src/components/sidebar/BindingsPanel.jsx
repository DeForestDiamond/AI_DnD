import { useState } from 'react';
import { colors, fonts, btn } from '../../styles/theme.js';
import { CollapsibleSection, npcInput } from './common/index.jsx';
import { bindingStatus, bindingDC, bindingAllowed, giftAvailable, isAttackGift, armedBinding } from '../../helpers/bindings.js';
import { DAMAGE_TYPES } from '../../utils/weaponDamage.js';

const initialEntry={name:'',kind:'vestige',vessel:'',slots:'1',type:'force',legendary:false,desc:''};
const initialGift={name:'',desc:'',uses:'0',recharge:'none',attack:'0',damage:'',scope:'attack'};
export function BindingsPanel({character,onBindingChange,disabled=false}){
 const status=bindingStatus(character),armed=armedBinding(character);
 const [entry,setEntry]=useState(initialEntry),[gift,setGift]=useState(initialGift),[target,setTarget]=useState(''),[showRecord,setShowRecord]=useState(false),[error,setError]=useState('');
 if(!status.level&&!status.entries.length)return null;
 const act=action=>{
   const result=onBindingChange?.(action);
   setError(result?.error||'');
   return !result?.error&&!!result;
 };
 const label={fontSize:11,color:colors.textFaint,display:'block',marginBottom:4};
 const small={...btn(false),fontSize:10,padding:'5px 7px',maxWidth:'100%',whiteSpace:'normal'};
 const input=(title,value,onChange,props={})=><label style={label}>{title}<input style={{...npcInput,marginTop:3}} value={value} onChange={e=>onChange(e.target.value)} {...props}/></label>;
 const select=(title,value,onChange,options)=><label style={label}>{title}<select style={{...npcInput,marginTop:3,colorScheme:'dark'}} value={value} onChange={e=>onChange(e.target.value)}>{options.map(n=><option key={n} value={n}>{n}</option>)}</select></label>;
 const textarea=(title,value,onChange)=><label style={label}>{title}<textarea style={{...npcInput,marginTop:3,resize:'vertical',minHeight:52}} value={value} onChange={e=>onChange(e.target.value)} maxLength={900}/></label>;
 const changeEntry=(k,v)=>setEntry(p=>({...p,[k]:v}));
 const changeGift=(k,v)=>setGift(p=>({...p,[k]:v}));
 return <CollapsibleSection title="⛓ BINDINGS" count={status.entries.length||undefined} defaultOpen={true}>
   <section aria-label="Bindings" style={{minWidth:0,overflowWrap:'anywhere',fontSize:12,color:colors.textFaint}}>
     <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:6}}>
       <span style={{fontFamily:fonts.display,color:colors.gold}}>Pact slots {status.used}/{status.capacity}</span>
       <span>Save DC {bindingDC(character)}</span>
     </div>
     <div style={{height:6,borderRadius:3,background:colors.borderDim,margin:'6px 0',overflow:'hidden'}}><div style={{height:'100%',width:(status.capacity?Math.min(100,status.used/status.capacity*100):0)+'%',background:status.overCapacity?colors.red:colors.gold}}/></div>
     <div style={{fontSize:11,marginBottom:8}}>{status.base} base + {status.extra} earned slots. Binder level {status.level}.</div>
     {!!character.bindingTagErrors?.length&&<div role="alert" style={{color:colors.red,marginBottom:8}}><strong>Binding registration rejected</strong>{character.bindingTagErrors.map((e,i)=><div key={e.id||i}>{e.entity}{e.gift?' / '+e.gift:''}: {e.message}</div>)}<div>Ask the DM to correct the complete registration tags without repeating the ritual.</div></div>}
     {status.overCapacity&&<div role="alert" style={{color:colors.red}}>Over capacity — all gifts dormant.</div>}
     {armed&&<div style={{padding:6,border:'1px solid '+colors.gold,borderRadius:4,marginBottom:8}}>Armed: {armed.entity} · {armed.gift} ({armed.mode==='manifested'?'Manifested Gift':'next hit'}) <button type="button" style={{...small,marginTop:5}} disabled={disabled} onClick={()=>act({type:'disarm'})}>Disarm</button></div>}
     {!status.entries.length&&<div style={{fontStyle:'italic',marginBottom:8}}>No pacts recorded. Establish a binding in the story first.</div>}
     {status.entries.map(e=><div key={e.name} style={{padding:8,border:'1px solid '+colors.borderDim,borderRadius:4,marginBottom:7,background:colors.bgDark}}>
       <div style={{fontFamily:fonts.display,color:colors.gold,fontSize:13}}>{e.name}</div>
       <div style={{fontSize:11}}>{e.kind}{e.legendary?' · Legendary':''} · {e.slots} slot{e.slots===1?'':'s'}</div>
       <div>Vessel: {e.vessel}</div><div style={{fontSize:11,lineHeight:1.4,margin:'4px 0'}}>{e.desc}</div>
       {e.gifts.map((g,i)=>{
         const active=!status.overCapacity&&bindingAllowed(character,e.kind,e.legendary)&&giftAvailable(g)&&(i===0||(status.level>=8&&e.slots>=2));
         return <div key={g.name} style={{borderTop:'1px solid '+colors.borderDim,paddingTop:6,marginTop:6}}>
           <div style={{display:'flex',justifyContent:'space-between',gap:4,flexWrap:'wrap'}}><strong style={{color:colors.goldFaint}}>{g.name}</strong><span>{g.uses?g.remaining+'/'+g.uses:'At will'}</span></div>
           <div style={{fontSize:11,lineHeight:1.4,margin:'4px 0'}}>{g.desc}</div>
           {g.uses>0&&<div style={{fontSize:10}}>Recharge: {g.recharge}</div>}
           {isAttackGift(g)&&<div style={{fontSize:11,color:colors.gold}}>{g.attack?('+'+g.attack+' attack '):''}{g.damage?('+'+g.damage.dice+' '+g.damage.type):''} · {g.scope==='unarmed'?'unarmed only':'attack'}{status.level>=5?' + Manifested Gift 1d6':''}</div>}
           <div style={{display:'flex',gap:4,flexWrap:'wrap',marginTop:5}}>
           {isAttackGift(g)&&<button type="button" style={small} disabled={disabled||!active} onClick={()=>act({type:'arm',entity:e.name,gift:g.name,mode:'gift'})}>Arm next hit</button>}
           {status.level>=5&&!isAttackGift(g)&&<button type="button" style={small} disabled={disabled||!active} onClick={()=>act({type:'arm',entity:e.name,gift:g.name,mode:'manifested'})}>Channel 1d6 {e.type}</button>}
           {!isAttackGift(g)&&<span style={{fontSize:10}}>Declare use in story.</span>}
           </div>
         </div>;
       })}
       <div style={{display:'flex',gap:4,flexWrap:'wrap',marginTop:8}}>
         <button type="button" style={small} disabled={disabled||!status.level} onClick={()=>{setEntry({...e,slots:String(e.slots)});setShowRecord(true);}}>Edit record</button>
         <button type="button" style={small} disabled={disabled||!status.level} onClick={()=>{setTarget(e.name);setGift(initialGift);}}>Record gift</button>
       </div>
     </div>)}
     {status.level>0&&<button type="button" style={{...small,width:'100%',marginBottom:6}} disabled={disabled} onClick={()=>{setEntry(initialEntry);setShowRecord(v=>!v);}}>{showRecord?'Close binding editor':'Record established binding'}</button>}
     {showRecord&&<form style={{padding:7,border:'1px solid '+colors.borderDim,borderRadius:4,marginBottom:8}} onSubmit={event=>{event.preventDefault();if(act({type:'record',entry})){setShowRecord(false);setEntry(initialEntry);}}}>
       <div style={{fontSize:10,marginBottom:6}}>Record or correct an already established pact; this does not perform a ritual.</div>
       {input('Entity name',entry.name,v=>changeEntry('name',v),{required:true,maxLength:100})}
       {select('Binding kind',entry.kind,v=>changeEntry('kind',v),['vestige','monster','soul'])}
       {input('Vessel / seal',entry.vessel,v=>changeEntry('vessel',v),{required:true,maxLength:180})}
       {input('Occupied pact slots',entry.slots,v=>changeEntry('slots',v),{type:'number',min:1,max:100,required:true})}
       {select('Manifested damage type',entry.type,v=>changeEntry('type',v),DAMAGE_TYPES)}
       <label style={label}><input type="checkbox" checked={entry.legendary} onChange={e=>changeEntry('legendary',e.target.checked)}/> Legendary entity</label>
       {textarea('Established pact / limitations',entry.desc,v=>changeEntry('desc',v))}
       <button type="submit" style={small} disabled={disabled||!status.level}>Save binding record</button>
     </form>}
     {target&&<form style={{padding:7,border:'1px solid '+colors.borderDim,borderRadius:4,marginBottom:8}} onSubmit={event=>{event.preventDefault();if(act({type:'gift',entity:target,gift:{...gift,damage:gift.damage||null}})){setTarget('');setGift(initialGift);}}}>
       <div style={{color:colors.gold,fontSize:12,marginBottom:5}}>Gift for {target}</div>
       {input('Gift name',gift.name,v=>changeGift('name',v),{required:true,maxLength:100})}
       {textarea('Agreed power / restrictions',gift.desc,v=>changeGift('desc',v))}
       {input('Maximum uses (0 = at will)',gift.uses,v=>changeGift('uses',v),{type:'number',min:0,max:999,required:true})}
       {select('Recharge',gift.recharge,v=>changeGift('recharge',v),['none','short','long'])}
       {input('Extra attack bonus',gift.attack,v=>changeGift('attack',v),{type:'number',min:0,max:100,required:true})}
       {input('Extra damage dice (e.g. 2d6 fire)',gift.damage,v=>changeGift('damage',v),{placeholder:'Optional'})}
       {select('Attack scope',gift.scope,v=>changeGift('scope',v),['attack','unarmed'])}
       <div style={{display:'flex',gap:4,flexWrap:'wrap'}}><button type="submit" style={small} disabled={disabled}>Save gift</button><button type="button" style={small} onClick={()=>setTarget('')}>Cancel gift</button></div>
     </form>}
     {error&&<div role="alert" style={{color:colors.red,marginTop:5}}>{error}</div>}
     <div style={{fontSize:10,lineHeight:1.4,marginTop:8}}>The DM confirms rituals, capacity upgrades, releases and rests. Arm one gift for a qualifying hit; a miss leaves it armed. Other effects remain narrative.</div>
   </section>
 </CollapsibleSection>;
}
