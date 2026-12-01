/* Directory-only picker. Browsing filters never requests resort conditions. */
(()=>{
window.createLocationPicker=function({select,button,regions,resorts,openResort,onChoose,isSaved}){
 let dialog,country='all',favoritesOnly=false,opener=button,recent=[];
 try{const value=JSON.parse(localStorage.getItem('snowline-location-recents-v1'));if(Array.isArray(value))recent=value.filter(v=>typeof v==='string').slice(0,3)}catch{}
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>';
 function sync(){button.textContent=select.selectedOptions[0]?.textContent||'Choose mountains';button.setAttribute('aria-label','Choose location: '+button.textContent)}
 function choose(value){
  select.value=value;if(select.value!==value)return;
  recent=[value,...recent.filter(v=>v!==value)].slice(0,3);try{localStorage.setItem('snowline-location-recents-v1',JSON.stringify(recent))}catch{}
  onChoose(value,{favoritesOnly});sync();dialog.close();
 }
 function tile(r,compact=false){
  const b=document.createElement('button');b.type='button';b.className=compact?'location-recent':'location-tile';b.setAttribute('aria-pressed',String(select.value===r.value));b.setAttribute('aria-label',r.name+', '+r.supportedCount+' resort'+(r.supportedCount===1?'':'s'));
  if(!compact){const code=document.createElement('span');code.className='location-code';code.textContent=r.value;const count=document.createElement('span');count.className='location-number';count.textContent=String(r.supportedCount);b.append(code,count)}
  const name=document.createElement('span');name.className='location-name';name.textContent=r.name;b.append(name);b.onclick=()=>choose(r.value);return b;
 }
 function render(){
  dialog.querySelectorAll('.location-nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view==='resorts')));
  const fav=dialog.querySelector('.location-favorites');fav.setAttribute('aria-pressed',String(favoritesOnly));fav.innerHTML='<span aria-hidden="true">'+(favoritesOnly?'★':'☆')+'</span> Favorites only';
  const query=dialog.querySelector('.location-search').value.trim().toLowerCase(),all=regions(favoritesOnly),inCountry=all.filter(r=>country==='all'||r.country===country),available=inCountry.filter(r=>!query||[r.name,r.value].join(' ').toLowerCase().includes(query)),grid=dialog.querySelector('.location-grid');grid.replaceChildren();
  dialog.querySelectorAll('[data-country]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.country===country)));
  const total=inCountry.reduce((sum,r)=>sum+r.supportedCount,0),show=dialog.querySelector('.location-all');show.hidden=Boolean(query);show.replaceChildren();const name=document.createElement('span');name.innerHTML=icon;const text=document.createElement('span');text.textContent=country==='all'?'All North America':'All '+country;const count=document.createElement('span');count.textContent=total+' resorts';show.append(name,text,count);show.onclick=()=>choose(country);show.setAttribute('aria-pressed',String(select.value===country));
  for(const r of available)grid.append(tile(r));if(!available.length){const p=document.createElement('p');p.textContent=query?'No matching locations':favoritesOnly?'No favorites for this pass. Turn Favorites only off to browse all resorts.':'No destinations for this pass.';grid.append(p)}
  const results=dialog.querySelector('.location-results');results.replaceChildren();results.hidden=!query;
  if(query){
   const matches=resorts().filter(r=>(!favoritesOnly||isSaved(r.id))&&(country==='all'||r.country===country)&&[r.name,r.location,r.state,r.country].join(' ').toLowerCase().includes(query)).slice(0,20);
   for(const r of matches){const b=document.createElement('button');b.type='button';b.className='location-result';const title=document.createElement('strong');title.textContent=r.name;const meta=document.createElement('span');meta.textContent=r.location+' · '+r.passName;b.append(title,meta);b.onclick=()=>{openResort(r.id);dialog.close()};results.append(b)}
   if(!matches.length){const p=document.createElement('p');p.textContent='No matching resorts';results.append(p)}
  }
  const host=dialog.querySelector('.location-recents');host.replaceChildren();for(const id of recent){const r=inCountry.find(r=>r.value===id);if(r)host.append(tile(r,true))}dialog.querySelector('.location-recent-section').hidden=Boolean(query)||!host.children.length;
 }
 function mount(){
  dialog=document.createElement('dialog');dialog.className='location-dialog';dialog.setAttribute('aria-labelledby','location-heading');dialog.innerHTML='<header class="location-header"><div><h2 id="location-heading">Choose your mountains</h2><p>Search a resort or pick a state or province</p></div><button type="button" class="location-close" aria-label="Close location picker">×</button></header><div class="location-content"><label class="location-search-wrap"><span aria-hidden="true">⌕</span><input type="search" class="location-search" placeholder="Resort, state or province" aria-label="Search resorts and locations"></label><div class="location-countries location-filter-row" role="group" aria-label="Resort filters"><button type="button" class="location-favorites"><span aria-hidden="true">☆</span> Favorites only</button><button type="button" data-country="all">All</button><button type="button" data-country="United States"><span aria-hidden="true">🇺🇸</span> US</button><button type="button" data-country="Canada"><span aria-hidden="true">🇨🇦</span> Canada</button></div><div class="location-results" hidden></div><section class="location-recent-section" hidden><h3>Recent</h3><div class="location-recents"></div></section><button type="button" class="location-all"></button><div class="location-grid" role="group" aria-label="States and provinces"></div></div>';document.body.append(dialog);
  // Keep navigation inside the modal's top layer so it stays visible and usable.
  const sourceNav=document.querySelector('.primary-nav');
  if(sourceNav){
   const nav=sourceNav.cloneNode(true);nav.classList.add('location-nav');
   nav.querySelectorAll('[data-view]').forEach(b=>{
    b.removeAttribute('aria-haspopup');b.removeAttribute('aria-expanded');
    b.onclick=()=>{if(b.dataset.view==='resorts')return;dialog.close();sourceNav.querySelector('[data-view="'+b.dataset.view+'"]')?.click()};
   });
   dialog.append(nav);
  }
  dialog.querySelector('.location-search').oninput=render;dialog.querySelector('.location-favorites').onclick=()=>{favoritesOnly=!favoritesOnly;render()};dialog.querySelector('.location-close').onclick=()=>dialog.close();
  // Country tabs narrow the directory in the picker; only choosing a destination commits.
  dialog.querySelectorAll('[data-country]').forEach(b=>b.onclick=()=>{country=b.dataset.country;render()});
  dialog.addEventListener('close',()=>{button.setAttribute('aria-expanded','false');opener?.setAttribute('aria-expanded','false');document.body.style.overflow=dialog.dataset.previousOverflow||'';if(opener?.isConnected&&opener.getClientRects().length)opener.focus({preventScroll:true})});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 }
 function open(trigger=button){
  if(!dialog)mount();if(dialog.open)return;opener=trigger;favoritesOnly=false;dialog.querySelector('.location-search').value='';country=regions(false).find(r=>r.value===select.value)?.country||(['United States','Canada'].includes(select.value)?select.value:'all');render();dialog.dataset.previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();button.setAttribute('aria-expanded','true');opener?.setAttribute('aria-expanded','true');
 }
 button.onclick=()=>open(button);select.addEventListener('change',sync);sync();return {sync,open};
};
})();
