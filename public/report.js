(()=>{
const configs=window.RESORT_SERVICES.resorts,TTL=600000,MAX_AGE=21600000,store=new Map(),attempts=new Map(),checking=new Set(),checks=new Map();let inflight=null;const visible=new Set();let observer;
function watch(){if(!('IntersectionObserver' in window))return;observer??=new IntersectionObserver(entries=>{for(const e of entries){const id=e.target.querySelector('[data-resort-report]')?.dataset.resortReport;if(!id)continue;if(e.isIntersecting)visible.add(id);else visible.delete(id)}load()},{rootMargin:'250px'});observer.disconnect();visible.clear();for(const slot of document.querySelectorAll('[data-resort-report]'))observer.observe(slot.closest('.resort-card'))}
const valid=v=>v?.resortId&&Number.isFinite(Date.parse(v.updatedAt))&&Number.isFinite(Date.parse(v.fetchedAt))&&Date.now()-Date.parse(v.fetchedAt)<MAX_AGE;
for(const id of Object.keys(configs)){try{const v=JSON.parse(localStorage.getItem('snowline-report-v5-'+id));if(valid(v))store.set(id,v)}catch{}}
function measure(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0?v+'″':'—'}
function renderStatusPanel(card,id,current){
 const panel=card.querySelector('[data-status-panel]');if(!panel)return;
 const status=window.SnowlineStatus.resolve(configs[id],current);panel.dataset.state=status.state;
 const heading=document.createElement('summary');heading.className='status-panel-heading';const title=document.createElement('h3');title.textContent='Status';const label=document.createElement('span');label.textContent=status.label==='Status unconfirmed'?'Unconfirmed':status.label;label.title=status.note||'';heading.append(title,label);
 const contents=[heading],hours=current?.operatingHours,hoursAge=Date.now()-Date.parse(hours?.checkedAt);
 if(hours?.label&&hoursAge>=-300000&&hoursAge<86400000){const row=document.createElement('div');row.className='status-hours';row.textContent='Scheduled lifts · '+hours.label;row.title='Resort local time · Scheduled hours may change';contents.push(row)}
 const updates=card.querySelector('[data-resort-updates]'),message=current?.reportMessage?.trim(),age=Date.now()-Date.parse(current?.reportMessageUpdatedAt||current?.updatedAt);
 if(updates){
  if(message&&message!=='--'&&age>=-300000&&age<86400000){
   const hash=window.SnowlineNotices.fingerprint(message),previous=updates.querySelector('details');
   if(updates.dataset.message!==hash){
    const notice=document.createElement('details');notice.className='terrain terrain-disclosure resort-updates';
    const summary=document.createElement('summary');summary.className='terrain-toggle';const name=document.createElement('span');name.className='notice-heading';name.textContent='Resort Updates';
    const dot=document.createElement('span');dot.className='notification-dot';dot.setAttribute('role','img');dot.setAttribute('aria-label','New unread resort update');dot.title='New unread resort update';dot.hidden=!window.SnowlineNotices.unread(id,message);name.append(dot);
    const date=document.createElement('time');date.className='notice-date';const rawDate=current.reportMessageUpdatedAt||current.updatedAt;date.dateTime=rawDate;date.textContent=new Date(rawDate).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});date.title=(current.reportMessageUpdatedAt?'Update published':'Report updated')+' · Resort local time';date.setAttribute('aria-label',date.title+' '+date.textContent);
    summary.append(name,date);const body=document.createElement('div');body.className='terrain-body resort-update-body';const p=document.createElement('p');p.textContent=message;body.append(p);notice.append(summary,body);notice.open=previous?.open||false;
    notice.addEventListener('toggle',()=>{if(notice.open){window.SnowlineNotices.markRead(id,message);dot.hidden=true}});updates.replaceChildren(notice);updates.dataset.message=hash;
   }
   const date=updates.querySelector('time'),rawDate=current.reportMessageUpdatedAt||current.updatedAt;if(date){date.dateTime=rawDate;date.textContent=new Date(rawDate).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});date.setAttribute('aria-label',date.title+' '+date.textContent)}
   updates.hidden=false;
   const resort=card.querySelector('details.resort');if(resort?.dataset.openUpdates==='true'){const notice=updates.querySelector('details');if(notice){delete resort.dataset.openUpdates;notice.open=true;requestAnimationFrame(()=>{if(notice.isConnected&&notice.open)notice.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}}
  }else{updates.hidden=true;updates.replaceChildren();delete updates.dataset.message}
 }

 const terrain=panel.querySelector('[data-status-terrain]');if(terrain)contents.push(terrain);panel.classList.toggle('has-hours',contents.length>1);panel.removeAttribute('title');panel.replaceChildren(...contents);
}
function feedback(id,current){const state=checks.get(id);if(checking.has(id))return {kind:'checking',label:'Checking official report…'};if(state?.failed)return {kind:'failed',label:current?'Couldn’t refresh · showing last report':'Couldn’t refresh · check official report'};if(state?.at){const minutes=Math.floor((Date.now()-state.at)/60000);return {kind:'checked',label:minutes<1?'Checked just now':'Checked '+minutes+' min ago'}}return {kind:'cached',label:current?'Showing saved report':configs[id]?.report?.provider==='link'?'See official report':''}}
function render(){for(const slot of document.querySelectorAll('[data-resort-report]')){const id=slot.dataset.resortReport,card=slot.closest('.resort-card'),current=store.get(id),stamp=current?Date.parse(current.updatedAt):0,age=Date.now()-stamp,snowFresh=current&&age>=-300000&&age<86400000,liftAge=Date.now()-Date.parse(current?.liftsUpdatedAt||current?.updatedAt),liftsFresh=current&&liftAge>=-300000&&liftAge<86400000,liftsUsable=current&&liftAge>=-300000&&liftAge<(current?.liftsBasis==='season-closed'?604800000:172800000);
 card.querySelector('[data-new24]').textContent=snowFresh?measure(current.newSnow24In):'—';card.querySelector('[data-new24]').title=current?'Reported at '+current.newSnowLocation:'Reported snowfall unavailable';card.querySelector('[data-new24]').setAttribute('aria-label',(snowFresh?measure(current.newSnow24In):'Unavailable')+' new snow in 24 hours'+(current?' at '+current.newSnowLocation:''));card.querySelector('[data-new24]').nextElementSibling.textContent=current&&current.newSnowLocation==='Mid-Mountain'?'24h · Mid-Mountain':'New snow · 24h';
 card.querySelector('[data-base-depth]').textContent=snowFresh?(current.baseDepthRangeIn?current.baseDepthRangeIn+'″':measure(current.baseDepthIn)):'—';
 card.querySelector('[data-lifts-open]').textContent=liftsUsable&&Number.isInteger(current.liftsOpen)?current.liftsTotal>0?current.liftsOpen+'/'+current.liftsTotal:String(current.liftsOpen):'—';
 card.querySelector('[data-lifts-open]').nextElementSibling.textContent=liftsUsable&&!liftsFresh?'Lifts · last report':'Lifts · reported';

 const state=feedback(id,current),line=card.querySelector('[data-collection-feedback]');if(line){line.textContent=state.label;line.dataset.state=state.kind;line.hidden=!state.label;line.setAttribute('aria-busy',String(checking.has(id)))}slot.setAttribute('aria-busy',String(checking.has(id)));const button=card.querySelector('[data-refresh-card]');if(button&&!button.dataset.manualBusy){button.disabled=checking.has(id);button.setAttribute('aria-busy',String(checking.has(id)))}
 slot.replaceChildren();const source=document.createElement('a');source.href=current?.sourceUrl||configs[id].report.sourceUrl;source.target='_blank';source.rel='noopener';source.textContent=current?.source||'Official report';slot.append(source);const time=document.createElement('span');time.textContent=current?(!snowFresh?'Older report · ':current.timestampKind==='checked'?'Source checked · ':'Report updated · ')+new Date(stamp).toLocaleString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):configs[id].report.provider==='link'?'See official report':'Live stats unavailable';slot.append(time);const checked=document.createElement('span');checked.className='report-check-state';checked.dataset.state=state.kind;checked.textContent=state.label;slot.append(checked);renderStatusPanel(card,id,current);if(liftsUsable&&!liftsFresh){const note=document.createElement('span');note.textContent='Lift report: '+new Date(current.liftsUpdatedAt||current.updatedAt).toLocaleTimeString('en-US',{timeZone:configs[id].weather?.timeZone||'America/Los_Angeles',hour:'numeric',minute:'2-digit'});slot.append(note)}const refresh=document.createElement('button');refresh.type='button';refresh.className='report-refresh';refresh.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1"/></svg>';refresh.setAttribute('aria-label','Refresh '+configs[id].name+' conditions');refresh.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();load(id)});if(configs[id].report.provider!=='link')slot.append(refresh);
}}
async function load(forceId){
 // A manual refresh must wait for and then request its own resort, not join an unrelated batch.
 if(inflight){await inflight;return forceId?load(forceId):undefined}
 if(forceId)attempts.delete(forceId);
 const ids=[...new Set([...document.querySelectorAll('[data-resort-report]')].map(e=>e.dataset.resortReport))].filter(id=>forceId?id===forceId:!observer||visible.has(id)).filter(id=>configs[id]?.report&&configs[id].report.provider!=='link'&&(forceId||!valid(store.get(id))||Date.now()-Date.parse(store.get(id).fetchedAt)>=TTL)&&Date.now()-(attempts.get(id)||0)>60000).slice(0,12);
 if(!ids.length){render();return {ok:configs[forceId]?.report?.provider==='link'?null:!checks.get(forceId)?.failed}}
 ids.forEach(id=>{attempts.set(id,Date.now());checking.add(id)});render();
 const fail=id=>{checks.set(id,{at:Date.now(),failed:true});if(store.has(id))store.get(id).refreshFailed=true};
 inflight=(async()=>{try{
  const r=await fetch('./api/reports?ids='+encodeURIComponent(ids.join(',')),{cache:'no-store',signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Report check failed');
  const data=await r.json();if(!Array.isArray(data.reports))throw Error('Invalid report response');
  const received=new Map(data.reports.filter(item=>ids.includes(item.resortId)).map(item=>[item.resortId,item]));
  for(const id of ids){const item=received.get(id);if(valid(item)){store.set(id,item);checks.set(id,{at:Date.now(),failed:!!item.refreshFailed});try{localStorage.setItem('snowline-report-v5-'+id,JSON.stringify(item))}catch{}}else fail(id)}
 }catch{ids.forEach(fail)}finally{ids.forEach(id=>checking.delete(id));inflight=null;render();queueMicrotask(()=>load())}})();
 await inflight;return {ok:!ids.some(id=>checks.get(id)?.failed)};
}
window.SnowlineReport={render,load(id){watch();return load(id)}};
})();
