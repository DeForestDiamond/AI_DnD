import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { EMPTY_CHAR } from '../src/hooks/character/defaults.js';
import { CLASSES,RACES } from '../src/constants/classes.js';
import { applyBindingTags } from '../src/helpers/bindings.js';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:5173';
const initial=applyBindingTags('[BIND: Ember Drake | monster | Ruby Seal | slots:1 | type:fire | legendary:no | Contained]\n[BIND GIFT: Ember Drake | Flame Fist | uses:3 | recharge:long | attack:2 | damage:2d6 fire | scope:unarmed | Fire on hit]',{...structuredClone(EMPTY_CHAR),name:'Binder Test',race:RACES[0],cls:CLASSES.find(c=>c.name==='Binder'),classLevels:{Binder:6},subclasses:{Binder:'Monster Binder'},level:6,hp:50,maxHp:50,stats:{str:18,dex:14,con:16,int:10,wis:10,cha:18},abilities:{cantrips:[],spells:[],martial:[],infusions:[],reviewedLevels:{Binder:6}}});
const browser=await chromium.launch({headless:true});
try{
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route(/https:\/\/api\.(anthropic\.com|openai\.com|x\.ai)\//,r=>r.abort());
  await page.goto(base);
  await page.locator('input[type="password"]').first().fill('test-only');
  await page.getByRole('button',{name:/Load \/ Import/}).click();
  await page.locator('input[type="file"][accept=".json"]').setInputFiles({name:'binder.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({_type:'fullsave',character:initial,messages:[{id:1,role:'dm',text:'The seal is intact.'}],storySummary:''}))});
  const section=page.getByRole('region',{name:'Bindings',exact:true});
  const button=section.getByRole('button',{name:'Arm next hit',exact:true});
  await button.waitFor();
  const review=page.getByRole('dialog',{name:'Manage Abilities',exact:true});
  if(await review.isVisible())await review.getByRole('button',{name:'Cancel',exact:true}).click();
  await button.click();
  await section.getByText(/Armed: Ember Drake/).waitFor();
  const waitSaved=async predicate=>{
    for(let i=0;i<100;i++){
      const state=await page.evaluate(async()=>{const {browserSaveStore}=await import('/src/helpers/browserSave.js');return browserSaveStore.load();});
      if(predicate(state?.character))return state;
      await page.waitForTimeout(100);
    }
    throw Error('Binding edit did not persist');
  };
  await waitSaved(c=>c?.bindings?.armed?.gift==='Flame Fist');
  await section.getByRole('button',{name:'Disarm',exact:true}).click();
  await waitSaved(c=>c?.name==='Binder Test'&&c.bindings?.armed===null);
  assert.deepEqual(errors,[]);
  console.log('Bindings: panel, armed state and persistence at '+width+'px passed.');
  await page.close();
 }
}finally{await browser.close();}
