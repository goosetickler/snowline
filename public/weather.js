function weatherIconKind(text){return /snow|flurr|sleet/i.test(text)?'snow':/thunder/i.test(text)?'storm':/rain|shower/i.test(text)?'rain':/cloud|fog/i.test(text)?'cloud':'sun'}
function compactWeatherMeta(slot){const caption=slot.querySelector('.weather-caption'),heading=slot.querySelector('.weather-heading');if(caption&&heading)heading.before(caption)}
/* NOAA/NWS integration; effects describe forecast wording, never precipitation probability. */
function snowIntensity(p){const short=p.shortForecast||'',detail=p.detailedForecast||'';if(/heavy\s+snow|blizzard/i.test(short))return 'heavy';if(/light\s+snow|flurr/i.test(short))return 'light';if(/heavy\s+snow|snow\s+may\s+be\s+heavy|blizzard/i.test(detail))return 'heavy';if(/light\s+snow|flurr/i.test(detail))return 'light';return 'steady'}
function createWeather(id,setup){
'use strict';
const ZONE=setup.timeZone||'America/Los_Angeles',KEY='snowline-weather-v2-'+id,TTL=20*60*1000,MAX_AGE=6*60*60*1000;
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dayKey=date=>new Intl.DateTimeFormat('en-CA',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(date));
function fiveDays(periods,now=Date.now()){
 const today=dayKey(now),groups=new Map();
 for(const p of periods){
  if(!Number.isFinite(Date.parse(p.startTime))||!Number.isFinite(Date.parse(p.endTime))||Date.parse(p.endTime)<=now)continue;
  const key=dayKey(p.startTime);if(key<today)continue;
  if(!groups.has(key))groups.set(key,{key,day:null,night:null});const g=groups.get(key);g[p.isDaytime?'day':'night']=p;
 }
 return [...groups.values()].sort((a,b)=>a.key.localeCompare(b.key)).slice(0,5);
}
function durationMs(s){const m=/^P(?:(\d+(?:\.\d+)?)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(s);return m?(+(m[1]||0)*86400+ +(m[2]||0)*3600+ +(m[3]||0)*60+ +(m[4]||0))*1000:NaN}
function snowfall72(grid,now=Date.now(),hours=72){
 const p=grid?.properties,field=p?.snowfallAmount,end=now+hours*3600000;
 if(!field||field.uom!=='wmoUnit:mm'||!Array.isArray(field.values))return null;
 const segments=[];
 for(const v of field.values){const [start,duration]=String(v.validTime).split('/');const a=Date.parse(start),span=durationMs(duration),b=a+span;
  if(!Number.isFinite(a)||!Number.isFinite(span)||span<=0||b<=now||a>=end)continue;
  if(typeof v.value!=='number'||!Number.isFinite(v.value)||v.value<0)return null;
  segments.push({a:Math.max(a,now),b:Math.min(b,end),rate:v.value/span});
 }
 segments.sort((a,b)=>a.a-b.a);let cursor=now,total=0;
 for(const s of segments){if(s.a>cursor+1000)return null;const start=Math.max(cursor,s.a);if(s.b>start){total+=(s.b-start)*s.rate;cursor=s.b}}
 return cursor>=end-1000?total/25.4:null;
}
const glyph=text=>/snow|flurr/i.test(text)?'❄':/thunder/i.test(text)?'ϟ':/rain|shower/i.test(text)?'☂':/cloud|fog/i.test(text)?'☁':'☀';
function effect(p){const text=p.shortForecast||'';if(/snow|flurr|sleet/i.test(text))return 'snow';if(/rain|shower|thunder/i.test(text))return 'rain';const speeds=(p.windSpeed||'').match(/\d+/g)||[];return /wind|breez/i.test(text)||Math.max(0,...speeds.map(Number))>=20?'wind':'calm'}
function particles(p){const kind=effect(p);if(kind==='calm')return '';const intensity=kind==='snow'?snowIntensity(p):'steady',count=kind==='snow'?{light:2,steady:4,heavy:6}[intensity]:3;return `<span class="weather-effect ${kind} ${intensity}" aria-hidden="true">${Array.from({length:count},(_,i)=>`<i style="--particle:${i};--left:${12+i*76/Math.max(1,count-1)}%">${kind==='snow'?'❄':''}</i>`).join('')}</span>`}

let current=null,inflight=null;
const motionObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('weather-visible',e.isIntersecting))):null;
try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v.fetchedAt==='number'&&Date.now()-v.fetchedAt<MAX_AGE&&Array.isArray(v.forecast?.properties?.periods))current=v}catch{}
function valid(data){return data&&Date.now()-data.fetchedAt<MAX_AGE&&fiveDays(data.forecast.properties.periods).length>0}
function weatherHtml(data,cached=false){
 const props=data.forecast.properties,days=fiveDays(props.periods),elevation=props.elevation?.value;
 const ft=Number.isFinite(elevation)?Math.round(elevation*3.28084).toLocaleString('en-US'):null;
 const issued=props.updateTime||props.generatedAt,stamp=issued&&Number.isFinite(Date.parse(issued))?new Date(issued).toLocaleString('en-US',{timeZone:ZONE,month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}):'Not supplied';
 const stale=issued&&Date.now()-Date.parse(issued)>24*3600000;
 const compactStamp=issued&&Number.isFinite(Date.parse(issued))?new Date(issued).toLocaleString('en-US',{timeZone:ZONE,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'Unavailable';
 return `<div class="weather-heading"><a class="weather-provider" href="https://forecast.weather.gov/MapClick.php?lat=${setup.coordinates[0]}&lon=${setup.coordinates[1]}" target="_blank" rel="noopener">NOAA</a><time class="weather-issued" title="Issued ${escape(stamp)}${cached?' · Cached':''}${stale?' · Older forecast':''}${data.refreshFailed?' · Update unavailable':''}" datetime="${escape(issued||'')}">${cached||stale||data.refreshFailed?'Cached · ':''}${escape(compactStamp)}</time><button class="weather-refresh" type="button" aria-label="Refresh forecast" title="Refresh forecast"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1"/></svg></button></div><div class="snow-outlook"><strong data-snow24-forecast="${id}">—</strong><span>Next 24H</span></div><div class="weather noaa-days">${days.map(g=>{
 const p=g.day||g.night,high=g.day?.temperature,low=g.night?.temperature,unit=p.temperatureUnit||'F';
 const probability=[g.day,g.night].map(v=>v?.probabilityOfPrecipitation?.value).filter(v=>typeof v==='number'&&Number.isFinite(v));const pop=probability.length?Math.max(...probability):null;
 const date=new Date(p.startTime),label=g.key===dayKey(Date.now())?(g.day?'Today':'Tonight'):date.toLocaleDateString('en-US',{timeZone:ZONE,weekday:'short'});
 return `<button type="button" class="day forecast-day" data-forecast-day="${g.key}" aria-label="${escape(label+': '+p.shortForecast)}"><span>${label}</span><b class="weather-glyph icon-${weatherIconKind(p.shortForecast)}" aria-hidden="true">${glyph(p.shortForecast)}</b>${particles(p)}<strong>${typeof high==='number'?Math.round(high)+'°':'—'} <em>/ ${typeof low==='number'?Math.round(low)+'°':'—'}</em></strong><span class="precip">${pop===null?'—':Math.round(pop)+'%'} precip</span><span class="sr-weather">${escape(unit)}</span></button>`;
 }).join('')}</div><p class="weather-caption">High / night low · °F${ft?' · Forecast at '+ft+' ft':''}</p><div class="forecast-detail" aria-live="polite"></div>`;
}
function render(){
 motionObserver?.disconnect();
 document.querySelectorAll('[data-weather="'+id+'"]').forEach(slot=>{
  if(!current||!valid(current))return;
  slot.innerHTML=weatherHtml(current,Date.now()-current.fetchedAt>=TTL||current.refreshFailed);compactWeatherMeta(slot);
  const days=fiveDays(current.forecast.properties.periods);
  const select=(key,expanded=true)=>{const g=days.find(d=>d.key===key);if(!g)return;slot.querySelectorAll('[data-forecast-day]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.forecastDay===key)));const p=g.day||g.night;slot.querySelector('.forecast-detail').innerHTML=`<strong>${escape(p.name)}</strong><p>${escape(expanded?(p.detailedForecast||p.shortForecast):p.shortForecast+' · '+p.windDirection+' '+p.windSpeed)}</p>${expanded&&g.day&&g.night?`<p class="night-detail"><b>${escape(g.night.name)}:</b> ${escape(g.night.detailedForecast||g.night.shortForecast)}</p>`:''}`};
  slot.querySelectorAll('[data-forecast-day]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.forecastDay)));if(days.length)select(days[0].key,false);
  slot.querySelector('.weather-refresh').addEventListener('click',()=>load(true));
  slot.querySelectorAll('.forecast-day').forEach(day=>{if(motionObserver)motionObserver.observe(day);else day.classList.add('weather-visible')});
 });
 const issued=current?.grid?.properties?.updateTime,snow=issued&&Date.now()-Date.parse(issued)<24*3600000?snowfall72(current.grid,Date.now(),24):null;
 document.querySelectorAll('[data-snow24-forecast="'+id+'"]').forEach(el=>{el.textContent=snow===null?'—':snow===0?'0″':snow<.1?'<0.1″':'~'+snow.toFixed(1)+'″';el.title=snow===null?'Forecast unavailable':'Approximate NOAA snowfall forecast for the next 24 hours; interval amounts prorated at the window edges.'});
}
async function load(force=false){
 if(current&&valid(current)){render();if(!force&&Date.now()-current.fetchedAt<TTL)return}
 if(inflight)return inflight;
 document.querySelectorAll('[data-weather="'+id+'"] .weather-refresh').forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true')});
 inflight=(async()=>{
  try{
   const result=window.SnowlineStatic?.enabled()?await window.SnowlineStatic.weather(id,force):await (async()=>{const response=await fetch('./api/resorts/'+encodeURIComponent(id)+'/weather',{signal:AbortSignal.timeout(30000),cache:'no-store'});if(!response.ok)throw Error('Forecast unavailable');return response.json()})();
   if(!Array.isArray(result.forecast?.properties?.periods)||!fiveDays(result.forecast.properties.periods).length)throw Error('No usable forecast');
   current={fetchedAt:Date.now(),forecast:result.forecast,grid:result.grid||null};
   try{localStorage.setItem(KEY,JSON.stringify(current))}catch{}
   render();
  }catch{
   if(current&&valid(current)){current.refreshFailed=true;render()}
   else document.querySelectorAll('[data-weather="'+id+'"]').forEach(slot=>{slot.innerHTML='<div class="panel-heading">Mountain weather</div><p class="feed-note">Weather is temporarily unavailable.</p><button class="weather-refresh" type="button">Try again</button>';const link=document.createElement('a');link.className='road-official';link.textContent='Open NOAA forecast';link.href='https://forecast.weather.gov/MapClick.php?lat='+setup.coordinates[0]+'&lon='+setup.coordinates[1];link.target='_blank';link.rel='noopener';slot.append(link);slot.querySelector('button').addEventListener('click',()=>load(true))});
  }finally{inflight=null;document.querySelectorAll('[data-weather="'+id+'"] .weather-refresh').forEach(b=>{b.disabled=false;b.removeAttribute('aria-busy')})}
 })();return inflight;
}
return {load,fiveDays,snowfall72,durationMs};
}
/* ECCC community forecasts are kept distinct from mountain-point forecasts. */
function ecccNearest(features,coordinates){
 const rad=v=>v*Math.PI/180,[lat,lon]=coordinates;
 return (features||[]).filter(f=>f.geometry?.type==='Point'&&f.properties?.forecastGroup?.forecasts?.length).map(f=>{
  const [x,y]=f.geometry.coordinates,h=Math.sin(rad(y-lat)/2)**2+Math.cos(rad(lat))*Math.cos(rad(y))*Math.sin(rad(x-lon)/2)**2;
  return {feature:f,distanceKm:6371*2*Math.asin(Math.min(1,Math.sqrt(h)))};
 }).filter(v=>v.distanceKm<=100).sort((a,b)=>a.distanceKm-b.distanceKm)[0]||null;
}
function ecccDays(properties){
 const forecasts=properties?.forecastGroup?.forecasts||[],groups=[];
 for(const f of forecasts){
  const name=f.period?.textForecastName?.en||f.period?.value?.en||'';if(!name)continue;
  const night=/night/i.test(name),key=/^(today|tonight|this afternoon|this evening)$/i.test(name)?'Today':name.replace(/\s+night$/i,'');
  let group=groups.at(-1);if(!group||group.key!==key){group={key,label:key,day:null,night:null};groups.push(group)}
  group[night?'night':'day']=f;
 }
 return groups.slice(0,5);
}
function createCanadianWeather(id,setup){
 const KEY='snowline-eccc-v1-'+id,TTL=1200000,MAX_AGE=21600000,ZONE=setup.timeZone||'America/Vancouver';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const temp=f=>{const value=f?.temperatures?.temperature?.find(t=>['high','low'].includes(t.class?.en))?.value?.en;return typeof value==='number'?Math.round(value*9/5+32)+'°':'—'};
 const summary=f=>f?.abbreviatedForecast?.textSummary?.en||f?.cloudPrecip?.en||'';
 const glyph=t=>/snow|flurr/i.test(t)?'❄':/thunder/i.test(t)?'ϟ':/rain|shower/i.test(t)?'☂':/cloud|fog/i.test(t)?'☁':'☀';
 let current=null,inflight=null;try{current=JSON.parse(localStorage.getItem(KEY))}catch{}
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('weather-visible',e.isIntersecting))):null;
 const valid=v=>v&&Date.now()-v.fetchedAt<MAX_AGE&&Date.now()-Date.parse(v.feature?.properties?.forecastGroup?.timestamp?.en)<86400000&&ecccDays(v.feature.properties).length;
 function render(){if(!valid(current))return;observer?.disconnect();const p=current.feature.properties,days=ecccDays(p),issued=p.forecastGroup.timestamp?.en,source=p.url?.en||setup.sourceUrl||'https://weather.gc.ca/';
  document.querySelectorAll('[data-weather="'+id+'"]').forEach(slot=>{
   slot.innerHTML=`<div class="weather-heading"><a class="weather-provider" href="${esc(source)}" target="_blank" rel="noopener">ECCC</a><time class="weather-issued" datetime="${esc(issued||'')}">${current.refreshFailed||Date.now()-current.fetchedAt>=TTL?'Cached · ':''}${esc(new Date(issued).toLocaleString('en-US',{timeZone:ZONE,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</time><button class="weather-refresh" type="button" aria-label="Refresh forecast">↻</button></div><div class="weather noaa-days">${days.map((g,i)=>{
    const f=g.day||g.night,t=summary(f),detail=f.textSummary?.en||t,pop=detail.match(/(\d{1,3})\s*(?:percent|%)\s*(?:chance|probability)/i),kind=/snow|flurr/i.test(t)?'snow':/rain|shower/i.test(t)?'rain':/wind|breez/i.test(t)?'wind':'calm',intensity=snowIntensity({shortForecast:t,detailedForecast:detail}),count=kind==='snow'?{light:2,steady:4,heavy:6}[intensity]:3;
    const fx=kind==='calm'?'':`<span class="weather-effect ${kind} ${intensity}" aria-hidden="true">${Array.from({length:count},(_,j)=>`<i style="--particle:${j};--left:${12+j*76/Math.max(1,count-1)}%">${kind==='snow'?'❄':''}</i>`).join('')}</span>`;
    return `<button type="button" class="day forecast-day" data-eccc-day="${i}" aria-label="${esc(g.label+': '+t)}"><span>${esc(g.label==='Today'?(g.day?'Today':'Tonight'):g.label.slice(0,3))}</span><b class="weather-glyph icon-${weatherIconKind(t)}" aria-hidden="true">${glyph(t)}</b>${fx}<strong>${temp(g.day)} <em>/ ${temp(g.night)}</em></strong><span class="precip">${pop?pop[1]+'% precip':'— precip'}</span></button>`;
   }).join('')}</div><p class="weather-caption">High / night low · °F · Nearby community: ${esc(p.name?.en||'ECCC location')} (${Math.round(current.distanceKm)} km away). Mountain conditions may differ.</p><div class="forecast-detail" aria-live="polite"></div>`;
   compactWeatherMeta(slot);const select=i=>{const g=days[i];slot.querySelectorAll('[data-eccc-day]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ecccDay===i)));slot.querySelector('.forecast-detail').innerHTML=[g.day,g.night].filter(Boolean).map(f=>`<strong>${esc(f.period?.textForecastName?.en||'Forecast')}</strong><p>${esc(f.textSummary?.en||summary(f))}</p>`).join('')};select(0);
   slot.querySelectorAll('[data-eccc-day]').forEach(b=>{b.onclick=()=>select(+b.dataset.ecccDay);if(observer)observer.observe(b);else b.classList.add('weather-visible')});slot.querySelector('.weather-refresh').onclick=()=>load(true);
  });
 }
 async function load(force=false){render();if(!force&&valid(current)&&Date.now()-current.fetchedAt<TTL)return;if(inflight)return inflight;
  inflight=(async()=>{try{const value=window.SnowlineStatic?.enabled()?await window.SnowlineStatic.weather(id,force):await (async()=>{const response=await fetch('./api/resorts/'+encodeURIComponent(id)+'/weather',{signal:AbortSignal.timeout(30000),cache:'no-store'});if(!response.ok)throw Error();return response.json()})(),nearest=ecccNearest(value.features,setup.coordinates);if(!nearest)throw Error();const next={...nearest,fetchedAt:Date.now()};if(!valid(next))throw Error();current=next;try{localStorage.setItem(KEY,JSON.stringify(current))}catch{}render()}catch{if(valid(current)){current.refreshFailed=true;render()}else document.querySelectorAll('[data-weather="'+id+'"]').forEach(slot=>{slot.innerHTML='<div class="panel-heading">Mountain weather</div><p class="feed-note">Forecast is unavailable. Check the official weather report.</p><a class="road-official" target="_blank" rel="noopener">Open Environment Canada</a><button class="weather-refresh" type="button">Try again</button>';slot.querySelector('a').href=setup.sourceUrl||'https://weather.gc.ca/';slot.querySelector('button').onclick=()=>load(true)})}finally{inflight=null}})();return inflight;
 }
 return {load};
}
const weatherInstances=new Map();
window.SnowlineWeather={load(id='ikon-ca-mammoth-mountain',force=false){const setup=window.RESORT_SERVICES?.resorts[id]?.weather;if(!setup)return;if(!weatherInstances.has(id))weatherInstances.set(id,setup.provider==='eccc'?createCanadianWeather(id,setup):createWeather(id,setup));return weatherInstances.get(id).load(force)}};
