(()=>{
let dialog,stop,interval,resize,opener,previousOverflow,game,awake;
function facts(resorts,now=Date.now()){
 const cards=[];for(const r of resorts){let report,weather;try{report=JSON.parse(localStorage.getItem('snowline-report-v9-'+r.id));weather=JSON.parse(localStorage.getItem('snowline-weather-v2-'+r.id))}catch{}
 const age=now-Date.parse(report?.updatedAt),fresh=Number.isFinite(age)&&age>=-300000&&age<86400000&&!report?.refreshFailed;
 const add=(kind,label,value,detail,section)=>cards.push({id:r.id,title:r.name,state:r.state,location:r.location,kind,label,value,detail:detail||r.location,section});
 if(fresh&&Number.isFinite(report.newSnow24In)&&report.newSnow24In>=0)add('snow','Fresh snow · 24H',report.newSnow24In+'″ new snow',r.location);
 if(fresh&&Number.isFinite(report.baseDepthIn)&&report.baseDepthIn>0)add('base','Base depth',(report.baseDepthRangeIn||report.baseDepthIn)+'″ base',r.location);
 const liftAge=now-Date.parse(report?.liftsUpdatedAt||report?.updatedAt);if(fresh&&liftAge<86400000&&liftAge>=-300000&&Number.isInteger(report.liftsOpen)&&report.liftsOpen>=0)add('lifts','Lifts · latest report',report.liftsOpen+(report.liftsTotal>0?' of '+report.liftsTotal:'')+' lifts',r.location);
 const message=report?.reportMessage?.trim(),messageAge=now-Date.parse(report?.reportMessageUpdatedAt||report?.updatedAt);
 if(!report?.refreshFailed&&message&&message!=='--'&&messageAge>=-300000&&messageAge<86400000)add('update','Resort update','Mountain news',message.length>150?message.slice(0,147)+'…':message,'updates');
 const hours=report?.operatingHours,hoursAge=now-Date.parse(hours?.checkedAt);if(hours?.label&&hoursAge>=-300000&&hoursAge<(hours.scheduleOnly&&hours.timestampKind==='reviewed'&&hours.validUntil?7*86400000:86400000)&&(!hours.validUntil||now<Date.parse(hours.validUntil)))add('hours','Scheduled lift hours',hours.label,'Resort local time · '+r.location);
 const props=weather?.forecast?.properties,weatherAge=now-Date.parse(props?.updateTime||props?.generatedAt),period=props?.periods?.find(p=>Date.parse(p.endTime)>now);
 if(period&&Number.isFinite(period.temperature)&&weatherAge>=-300000&&weatherAge<86400000&&now-weather.fetchedAt<21600000&&!weather.refreshFailed){add('weather',period.name+' · Forecast',period.temperature+'°'+(period.temperatureUnit||'F'),period.shortForecast+' · '+r.location);if(period.windSpeed)add('wind','Mountain wind forecast',period.windSpeed,(period.windDirection||'')+' · '+r.location)}
 if(!cards.some(c=>c.id===r.id))add('resort','Explore the mountain',r.location,r.passName+' · '+r.country);
 }return cards;
}
function chooseFact(options,last){const different=options.filter(f=>f.kind!==last?.kind&&f.id!==last?.id),pool=different.length?different:options.filter(f=>f!==last);const available=pool.length?pool:options;const kinds=[...new Set(available.map(f=>f.kind))],kind=kinds[Math.floor(Math.random()*kinds.length)],group=available.filter(f=>f.kind===kind);return group[Math.floor(Math.random()*group.length)]}


function createScreenAwake(doc,nav){
 let active=false,lock=null,pending=null,generation=0;
 async function acquire(){
  if(!active||doc.hidden||!nav?.wakeLock?.request||pending||lock&&!lock.released)return pending;
  const token=generation;
  pending=(async()=>{
   try{
    const next=await Promise.resolve().then(()=>nav.wakeLock.request('screen'));
    if(!active||token!==generation||doc.hidden){await next.release();return}
    lock=next;next.addEventListener('release',()=>{if(lock===next)lock=null});
   }catch{}finally{pending=null;if(active&&token!==generation)acquire()}
  })();
  return pending;
 }
 const visibility=()=>{if(!doc.hidden)acquire()};
 return {
  start(){if(!active){active=true;generation++;doc.addEventListener('visibilitychange',visibility)}return acquire()},
  stop(){active=false;generation++;doc.removeEventListener('visibilitychange',visibility);const previous=lock;lock=null;return previous?.release().catch(()=>{})},
 };
}

window.SnowlineScreensaver={facts,chooseFact,createScreenAwake,
 open(resorts,openResort,play=false){
  if(dialog?.open)return;
  if(!dialog){
   dialog=document.createElement('dialog');dialog.className='screensaver-dialog';
   dialog.innerHTML='<div class="screensaver-scene" aria-hidden="true"></div><div class="screensaver-controls"><span>snowline.</span><button type="button" class="screensaver-exit" aria-label="Close screensaver">×</button></div><button type="button" class="screensaver-fact" hidden></button>';
   document.body.append(dialog);dialog.querySelector('.screensaver-exit').onclick=()=>dialog.close();
   dialog.addEventListener('close',()=>{stop?.();stop=null;game?.stop();game=null;awake?.stop();dialog.dataset.playing='false';clearInterval(interval);resize?.disconnect();resize=null;document.body.style.overflow=previousOverflow;opener?.focus({preventScroll:true})});
  }
  opener=document.activeElement;previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
  dialog.dataset.playing=String(play);dialog.setAttribute('aria-label',play?'Ski game':'Mountain screensaver');dialog.querySelector('.screensaver-exit').setAttribute('aria-label',play?'Close ski game':'Close screensaver');dialog.showModal();
  awake??=createScreenAwake(document,typeof navigator==='undefined'?{}:navigator);awake.start();
  const scene=dialog.querySelector('.screensaver-scene'),button=dialog.querySelector('.screensaver-fact');button.hidden=true;
  if(play){scene.removeAttribute('aria-hidden');game=window.SnowlineSkiGame.start(scene);return}
  scene.setAttribute('aria-hidden','true');
  let width=0,height=0;
  function start(){const rect=scene.getBoundingClientRect();if(rect.width===width&&rect.height===height)return;width=rect.width;height=rect.height;stop?.();stop=window.SnowlineRider.loading(scene,{pan:true})}
  start();resize=new ResizeObserver(start);resize.observe(scene);
  const options=facts(resorts);let last;
  function show(){
   if(document.hidden||!dialog.open||!options.length)return;
   const fact=chooseFact(options,last);last=fact;button.replaceChildren();
   const heading=document.createElement('h2');heading.textContent=fact.title;if(fact.state){const state=document.createElement('span');state.className='resort-region';state.textContent=' · '+fact.state;state.title=fact.location||fact.state;heading.append(state)}button.append(heading);
   for(const [tag,text] of [['strong',fact.value],['small',fact.label],['p',fact.detail]]){if(tag==='p'&&text===fact.location)continue;const el=document.createElement(tag);el.textContent=text;button.append(el)}
   button.hidden=false;button.classList.remove('fact-arrive');void button.offsetWidth;button.classList.add('fact-arrive');button.onclick=()=>{dialog.close();openResort(fact.id,fact.section)};
  }
  show();interval=setInterval(show,12000);
 },
 play(resorts,openResort){this.open(resorts,openResort,true)}
};
})();
