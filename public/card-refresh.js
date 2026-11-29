/* One refresh transaction per card; existing content remains visible. */
(()=>{
const pending=new Set(),dismissTimers=new WeakMap();
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-refresh-card]');if(!button)return;e.preventDefault();e.stopPropagation();const id=button.dataset.refreshCard;if(pending.has(id))return;
 const card=button.closest('.resort-card'),status=card.querySelector('.card-refresh-status');
 const snapshot=()=>[...card.querySelectorAll('[data-base-depth],[data-lifts-open],[data-new24],.noaa-days,.forecast-detail,.road-notices')].map(x=>x.textContent).join('|');const before=snapshot();clearTimeout(dismissTimers.get(status));pending.add(id);button.dataset.manualBusy='true';button.disabled=true;button.setAttribute('aria-busy','true');status.textContent='Checking feeds…';window.SnowlineRider?.play(card.querySelector('details.resort'));
 try{const results=await Promise.allSettled([window.SnowlineReport.load(id),window.SnowlineWeather.load(id,true),window.ResortServices.refreshRoads(id)]);const missing=results.some(r=>r.status==='rejected'||r.value?.ok===false)||/temporarily unavailable|could not be refreshed|Forecast is unavailable/.test(card.textContent);status.textContent=missing?'Some feeds unavailable · retained available data':before===snapshot()?'Checked · latest available data unchanged':'Checked · latest available data shown';}
 catch{status.textContent='Could not finish checking · retained available data'}
 finally{pending.delete(id);if(button.isConnected){delete button.dataset.manualBusy;button.disabled=false;button.removeAttribute('aria-busy');dismissTimers.set(status,setTimeout(()=>{if(status.isConnected&&!pending.has(id))status.textContent=''},3500))}}
},true);
})();
