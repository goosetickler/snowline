// One shared daily snapshot for cards and highlights; source dates are never advanced.
(()=>{
 const URL='https://raw.githubusercontent.com/goosetickler/snowline/main/public/data/daily-resort-report.json?schema=2&v=3',KEY='snowline-daily-v1',TTL=600000;
 let data=null,checked=0,pending=null;
 function normalize(value){
  if(!value||!Array.isArray(value.resorts)||!Number.isFinite(Date.parse(value.auditedAt)))throw Error('Invalid daily report');
  const ids=new Set();
  const reports=value.resorts.map(row=>{
   if(!row?.id||ids.has(row.id))throw Error('Invalid resort identity');
   ids.add(row.id);
   const report=row.report||{...row,resortId:row.id,newSnowLocation:'Resort',snapshotStatus:row.status};
   return {...report,resortId:row.id,fetchedAt:report.fetchedAt||value.auditedAt,snapshotCollectedAt:value.auditedAt};
  });
  return {reports,cameras:Object.fromEntries(value.resorts.filter(row=>row.cameraCatalog).map(row=>[row.id,row.cameraCatalog])),collectedAt:value.auditedAt};
 }
 try{const saved=JSON.parse(localStorage.getItem(KEY));data=normalize(saved)}catch{}
 window.SnowlineDaily={
  normalize,
  async load(force=false){
   if(pending)return pending;
   if(!force&&data&&Date.now()-checked<TTL)return data;
   pending=(async()=>{
    try{
     const response=await fetch(URL,{cache:'no-cache',signal:AbortSignal.timeout(20000)});
     if(!response.ok)throw Error('Daily report unavailable');
     const raw=await response.json(),next=normalize(raw);
     data=next;checked=Date.now();
     try{localStorage.setItem(KEY,JSON.stringify(raw))}catch{}
     return data;
    }catch(error){checked=Date.now();if(data)return {...data,downloadFailed:true};throw error}
    finally{pending=null}
   })();
   return pending;
  }
 };
})();
(()=>{
const configs=window.RESORT_SERVICES.resorts,TTL=600000,MAX_AGE=172800000,store=new Map(),attempts=new Map(),checking=new Set(),checks=new Map();let inflight=null;const visible=new Set();let observer;
function watch(){if(!('IntersectionObserver' in window))return;observer??=new IntersectionObserver(entries=>{for(const e of entries){const id=e.target.querySelector('[data-resort-report]')?.dataset.resortReport;if(!id)continue;if(e.isIntersecting)visible.add(id);else visible.delete(id)}load()},{rootMargin:'250px'});observer.disconnect();visible.clear();for(const slot of document.querySelectorAll('[data-resort-report]'))observer.observe(slot.closest('.resort-card'))}
const valid=v=>v?.resortId&&Number.isFinite(Date.parse(v.updatedAt))&&Number.isFinite(Date.parse(v.fetchedAt))&&Date.now()-Date.parse(v.fetchedAt)<MAX_AGE;
for(const id of Object.keys(configs)){try{const v=JSON.parse(localStorage.getItem('snowline-report-v9-'+id));if(valid(v))store.set(id,v)}catch{}}
function measure(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0?v+'″':'—'}
function renderStatusPanel(card,id,current){
 const panel=card.querySelector('[data-status-panel]');if(!panel)return;
 const status=window.SnowlineStatus.resolve(configs[id],current);panel.dataset.state=status.state;
 const heading=document.createElement('summary');heading.className='status-panel-heading';const title=document.createElement('h3');title.textContent='Status';const label=document.createElement('span');label.textContent=status.label==='Status unconfirmed'?'Unconfirmed':status.label;label.title=status.note||'';heading.append(title,label);
 const contents=[heading],hours=current?.operatingHours,hoursAge=Date.now()-Date.parse(hours?.checkedAt);
 if(hours?.label&&hoursAge>=-300000&&hoursAge<(hours.scheduleOnly&&hours.timestampKind==='reviewed'&&hours.validUntil?7*86400000:86400000)&&(!hours.validUntil||Date.now()<Date.parse(hours.validUntil))){const row=document.createElement('div');row.className='status-hours';row.textContent='Scheduled lifts · '+hours.label;row.title='Resort local time · Scheduled hours may change';contents.push(row)}
 const reportAge=Date.now()-Date.parse(current?.updatedAt),liftAge=Date.now()-Date.parse(current?.liftsUpdatedAt||current?.updatedAt),missing=[];
 if(current&&['open','preview','limited'].includes(status.state)){
  if(!(reportAge>=-300000&&reportAge<86400000&&(current.baseDepthIn!=null||current.baseDepthRangeIn)))missing.push('base depth');
  if(!(liftAge>=-300000&&liftAge<172800000&&Number.isInteger(current.liftsOpen)))missing.push('lift count');
  if(!(reportAge>=-300000&&reportAge<86400000&&current.newSnow24In!=null))missing.push('24-hour snow');
 }
 if((status.state==='limited'||status.state==='temporary-closed'||status.state==='unknown'&&current?.liftsOpen>0)&&status.note){const note=document.createElement('p');note.className='status-coverage';note.textContent=status.note;contents.push(note)}
 if(missing.length){const note=document.createElement('p');note.className='status-coverage';note.textContent='Current stats unavailable: '+missing.join(', ')+'.';contents.push(note)}
 const updates=card.querySelector('[data-resort-updates]'),message=current?.reportMessage?.trim(),age=Date.now()-Date.parse(current?.reportMessageUpdatedAt||current?.updatedAt);
 if(updates){
  if(message&&message!=='--'&&age>=-300000&&age<172800000){
   const hash=window.SnowlineNotices.fingerprint(message),previous=updates.querySelector('details');
   if(updates.dataset.message!==hash){
    const notice=document.createElement('details');notice.className='terrain terrain-disclosure resort-updates';
    const summary=document.createElement('summary');summary.className='terrain-toggle';const name=document.createElement('span');name.className='notice-heading';name.textContent='Resort Updates';
    const dot=document.createElement('span');dot.className='notification-dot';dot.setAttribute('role','img');dot.setAttribute('aria-label','New unread resort update');dot.title='New unread resort update';dot.hidden=!window.SnowlineNotices.unread(id,message);name.append(dot);
    const date=document.createElement('time');date.className='notice-date';const rawDate=current.reportMessageUpdatedAt||current.updatedAt;date.dateTime=rawDate;date.textContent=(age>=86400000?'Older · ':'')+new Date(rawDate).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});date.title=(current.reportMessageUpdatedAt?'Update published':'Report updated')+' · Resort local time';date.setAttribute('aria-label',date.title+' '+date.textContent);
    summary.append(name,date);const body=document.createElement('div');body.className='terrain-body resort-update-body';const p=document.createElement('p');p.textContent=message;body.append(p);notice.append(summary,body);notice.open=previous?.open||false;
    notice.addEventListener('toggle',()=>{if(notice.open){window.SnowlineNotices.markRead(id,message);dot.hidden=true}});updates.replaceChildren(notice);updates.dataset.message=hash;
   }
   const date=updates.querySelector('time'),rawDate=current.reportMessageUpdatedAt||current.updatedAt;if(date){date.dateTime=rawDate;date.textContent=(age>=86400000?'Older · ':'')+new Date(rawDate).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});date.setAttribute('aria-label',date.title+' '+date.textContent)}
   updates.hidden=false;
   const resort=card.querySelector('details.resort');if(resort?.dataset.openUpdates==='true'){const notice=updates.querySelector('details');if(notice){delete resort.dataset.openUpdates;notice.open=true;requestAnimationFrame(()=>{if(notice.isConnected&&notice.open)notice.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}}
  }else{updates.hidden=true;updates.replaceChildren();delete updates.dataset.message}
 }

 const terrain=panel.querySelector('[data-status-terrain]');if(terrain)contents.push(terrain);panel.classList.toggle('has-hours',contents.length>1);panel.removeAttribute('title');panel.replaceChildren(...contents);
}
function feedback(id,current){
 if(checking.has(id))return {kind:'checking',label:'Checking report…'};
 const stamp=Date.parse(current?.updatedAt),dated=Number.isFinite(stamp),age=Date.now()-stamp,date=dated?new Date(stamp).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):null;
 if(checks.get(id)?.failed)return {kind:'failed',label:date?'Refresh failed · '+date:'Report unavailable · view official report'};
 if(date)return {kind:age>=86400000?'older':'updated',label:(age>=86400000?'Older report · ':current.timestampKind==='checked'?'Checked · ':'Updated · ')+date};
 return {kind:'unavailable',label:configs[id]?.report?.provider==='link'?'View official report':'Report unavailable'};
}
function render(){for(const slot of document.querySelectorAll('[data-resort-report]')){const id=slot.dataset.resortReport,card=slot.closest('.resort-card'),current=store.get(id),stamp=current?Date.parse(current.updatedAt):0,age=Date.now()-stamp,snowFresh=current&&age>=-300000&&age<172800000,liftAge=Date.now()-Date.parse(current?.liftsUpdatedAt||current?.updatedAt),liftsFresh=current&&liftAge>=-300000&&liftAge<86400000,liftsUsable=current&&(!current.liftsValidUntil||Date.now()<Date.parse(current.liftsValidUntil))&&liftAge>=-300000&&liftAge<(current?.liftsBasis==='season-closed'?604800000:172800000);
 card.querySelector('[data-new24]').textContent=snowFresh?measure(current.newSnow24In):'—';card.querySelector('[data-new24]').title=current?'Reported at '+current.newSnowLocation:'Reported snowfall unavailable';card.querySelector('[data-new24]').setAttribute('aria-label',(snowFresh?measure(current.newSnow24In):'Unavailable')+' new snow in 24 hours'+(current?' at '+current.newSnowLocation:''));card.querySelector('[data-new24]').nextElementSibling.textContent=age>=86400000&&snowFresh?'24h snow · last report':current&&current.newSnowLocation==='Mid-Mountain'?'24h · Mid-Mountain':'New snow · 24h';
 card.querySelector('[data-base-depth]').textContent=snowFresh?(current.baseDepthRangeIn?current.baseDepthRangeIn+'″':measure(current.baseDepthIn)):'—';
 card.querySelector('[data-lifts-open]').textContent=liftsUsable&&Number.isInteger(current.liftsOpen)?current.liftsTotal>0?current.liftsOpen+'/'+current.liftsTotal:String(current.liftsOpen):'—';
 card.querySelector('[data-lifts-open]').nextElementSibling.textContent=liftsUsable&&!liftsFresh?'Lifts · last report':current?.liftType==='surface'?'Surface lifts · reported':'Lifts · reported';

 const state=feedback(id,current),line=card.querySelector('[data-collection-feedback]');if(line){line.textContent=state.label;line.dataset.state=state.kind;line.hidden=!state.label;line.setAttribute('aria-busy',String(checking.has(id)))}slot.setAttribute('aria-busy',String(checking.has(id)));const button=card.querySelector('[data-refresh-card]');if(button&&!button.dataset.manualBusy){button.disabled=checking.has(id);button.setAttribute('aria-busy',String(checking.has(id)))}
 slot.replaceChildren();const source=document.createElement('a');source.href=current?.sourceUrl||configs[id].report.sourceUrl;source.target='_blank';source.rel='noopener';source.className='report-check-state';source.dataset.state=state.kind;source.textContent=state.label;source.title='View official resort report · Resort local time'+(liftsUsable&&!liftsFresh?' · Lift report: '+new Date(current.liftsUpdatedAt||current.updatedAt).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'');slot.append(source);renderStatusPanel(card,id,current);const refresh=document.createElement('button');refresh.type='button';refresh.className='report-refresh';refresh.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1"/></svg>';refresh.setAttribute('aria-label','Reload daily report for '+configs[id].name);refresh.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();load(id)});if(configs[id].report.provider!=='link')slot.append(refresh);
}}
async function load(forceId){
 if(inflight){await inflight;return forceId?load(forceId):undefined}
 const ids=Object.keys(configs);
 ids.forEach(id=>checking.add(id));render();
 inflight=(async()=>{
  try{
   const data=await window.SnowlineDaily.load(!!forceId);
   for(const item of data.reports){
    const id=item.resortId;if(!configs[id])continue;
    const previous=store.get(id);
    // A more recent manual/live cache wins over an older daily snapshot.
    if(previous&&Date.parse(previous.fetchedAt)>Date.parse(item.fetchedAt))continue;
    store.set(id,item);checks.set(id,{at:Date.now(),failed:!!data.downloadFailed});
    try{localStorage.setItem('snowline-report-v9-'+id,JSON.stringify(item))}catch{}
   }
  }catch{for(const id of ids)checks.set(id,{at:Date.now(),failed:true})}
  finally{ids.forEach(id=>checking.delete(id));render();inflight=null}
 })();
 await inflight;return {ok:!checks.get(forceId)?.failed};
}
window.SnowlineReport={render,pause(){observer?.disconnect();visible.clear()},load(id){watch();return load(id)}};
})();
