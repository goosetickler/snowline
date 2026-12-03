/* Resort elevation estimates from real terrain and NOAA; not measured trail temperatures. */
(()=>{'use strict';
const RATE=3.5,FEET=3.280839895,demCache=new Map();
function terrainPath(resort){return resort.map?.elevationData||(resort.id==='ikon-ca-mammoth-mountain'?'./data/mammoth-elevation.json':null)}
function elevationBands(grid){const values=grid.elevationsM.filter((v,i)=>grid.mask[i]>=35&&Number.isFinite(v));if(!values.length)throw Error('No mapped elevations');const low=Math.min(...values)*FEET,high=Math.max(...values)*FEET;return [low,(low+high)/2,high].map(ft=>Math.round(ft/50)*50)}
function loadTerrain(url){if(!url)return Promise.reject(Error('Terrain unavailable'));if(!demCache.has(url))demCache.set(url,fetch(url,{signal:AbortSignal.timeout(12000)}).then(r=>{if(!r.ok)throw Error('Terrain unavailable');return r.json()}).catch(e=>{demCache.delete(url);throw e}));return demCache.get(url)}
function estimate(tempF,anchorM,elevationM){if(![tempF,anchorM,elevationM].every(Number.isFinite))return null;return tempF-(elevationM-anchorM)*FEET/1000*RATE}
function sample(grid,lng,lat){const [w,s,e,n]=grid.bounds;if(!Number.isFinite(lng)||!Number.isFinite(lat)||lng<w||lng>e||lat<s||lat>n)return null;const x=Math.min(grid.width-1,Math.floor((lng-w)/(e-w)*grid.width)),y=Math.min(grid.height-1,Math.floor((n-lat)/(n-s)*grid.height)),i=y*grid.width+x;return grid.mask[i]>=35&&Number.isFinite(grid.elevationsM[i])?grid.elevationsM[i]:null}
function anchor(data,now=Date.now()){
 const p=data?.forecast?.properties,issued=Date.parse(p?.updateTime||p?.generatedAt),age=now-issued,el=p?.elevation;
 if(!p||!Number.isFinite(age)||age< -300000||age>86400000||!Number.isFinite(el?.value)||!['wmoUnit:m','m'].includes(el.unitCode))return null;
 const periods=(p.periods||[]).filter(p=>Number.isFinite(p.temperature)&&['F','C'].includes(p.temperatureUnit)&&Date.parse(p.endTime)>now&&Date.parse(p.startTime)<now+3*86400000).slice(0,6);
 if(!periods.length)return null;return {periods,elevationM:el.value,issuedAt:new Date(issued).toISOString(),stale:!!data.stale};
}
const palette=[[65,74,165],[44,139,202],[102,206,219],[232,222,127],[235,139,87]];
function color(temp,min,max){const t=Math.max(0,Math.min(.999999,(temp-min)/Math.max(1,max-min)))*(palette.length-1),i=Math.floor(t),u=t-i;return palette[i].map((v,k)=>Math.round(v*(1-u)+palette[i+1][k]*u))}
function attach({dialog,resort,isCurrent,onModeChange}){
 const KEY='snowline-weather-v2-'+resort.id;const abort=new AbortController();let alive=true,active=false,grid,forecast,reference,periodIndex=0,map,flat,flatImage,loading,bitmap,demo=false,demoF=20,popup;
 const temp=document.createElement('button');temp.type='button';temp.className='map-tool temperature-toggle';temp.textContent='Temp';temp.setAttribute('aria-label','Temperature overlay');temp.setAttribute('aria-pressed','false');temp.title='Toggle elevation temperature estimates';dialog.querySelector('.map-tools').append(temp);
 const panel=document.createElement('section');panel.className='temperature-panel';panel.setAttribute('aria-label','Elevation temperature estimate');panel.hidden=true;
 panel.innerHTML='<p class="temperature-status" role="status"></p><div class="temperature-body" hidden><label class="temperature-period"><select aria-label="Temperature forecast period" title="NOAA forecast period · elevation estimates in °F"></select></label><div class="temperature-bands"></div><p class="feed-note">Elevation estimates · not measured trail temperatures</p><div class="temperature-legend" aria-label="Estimated temperature color scale"><div></div><span class="temperature-cold"></span><span class="temperature-warm"></span></div><label class="temperature-demo" hidden title="Demo reference temperature at 10,000 feet"><output>Demo 20°F</output><input type="range" min="-10" max="60" value="20" step="1" aria-label="Demo temperature at 10000 feet"></label></div><button type="button" class="temperature-try" hidden>Try a 20°F demo</button>';
 dialog.querySelector('.map-stage').after(panel);const status=panel.querySelector('.temperature-status'),body=panel.querySelector('.temperature-body'),select=panel.querySelector('select'),tryDemo=panel.querySelector('.temperature-try');
 function valid(){return alive&&isCurrent()}
 function show(on){popup?.remove();popup=null;onModeChange?.(on);active=on;temp.setAttribute('aria-pressed',String(on));panel.hidden=!on;dialog.classList.toggle('temperature-active',on);if(map?.getLayer('temperature-raster'))map.setLayoutProperty('temperature-raster','visibility',on&&reference?'visible':'none');if(flatImage)flatImage.style.display=on&&reference?'':'none';if(on&&!grid&&!loading)load();else if(on&&reference)paint();requestAnimationFrame(()=>{if(valid())map?.resize()})}
 temp.onclick=()=>show(!active);
 async function load(){
  loading=true;status.textContent='Loading terrain and NOAA forecast…';try{
   grid=await loadTerrain(terrainPath(resort));if(!valid())return;
   let data;try{const cached=JSON.parse(localStorage.getItem(KEY));if(cached&&Date.now()-cached.fetchedAt<1200000&&anchor(cached))data=cached}catch{}
   if(!data){try{if(window.SnowlineStatic?.enabled())data=await window.SnowlineStatic.weather(resort.id);else{const r=await fetch('./api/resorts/'+resort.id+'/weather',{signal:AbortSignal.any([abort.signal,AbortSignal.timeout(18000)])});if(r.ok)data=await r.json()}if(abort.signal.aborted)return}catch(e){if(e.name==='AbortError')return}}
   if(!valid())return;forecast=anchor(data);
   if(!forecast){status.textContent='A fresh NOAA forecast is unavailable. You can explore a clearly labeled demo instead.';tryDemo.hidden=false;return}
   select.replaceChildren();for(const p of forecast.periods){const option=document.createElement('option');option.value=String(forecast.periods.indexOf(p));option.textContent=p.name;select.append(option)}setPeriod();
  }catch(e){if(valid())status.textContent='Elevation data could not load. The trail map is still available.'}finally{loading=false}
 }
 function setPeriod(){demo=false;const p=forecast.periods[periodIndex];reference={tempF:p.temperatureUnit==='C'?p.temperature*9/5+32:p.temperature,elevationM:forecast.elevationM};select.parentElement.hidden=false;panel.querySelector('.temperature-demo').hidden=true;status.textContent=(forecast.stale?'Cached NOAA':'NOAA')+' · '+p.name;select.title='NOAA forecast · elevation estimates in °F · issued '+new Date(forecast.issuedAt).toLocaleString('en-US',{timeZone:'America/Los_Angeles'})+' PT';panel.classList.add('temperature-ready');body.hidden=false;tryDemo.hidden=true;paint()}
 select.onchange=()=>{periodIndex=Number(select.value);setPeriod()};
 function setDemo(){demo=true;reference={tempF:demoF,elevationM:elevationBands(grid)[0]/FEET};status.textContent='Demo scenario · not the current forecast';select.parentElement.hidden=true;panel.querySelector('.temperature-demo').hidden=false;panel.querySelector('output').textContent='Demo '+demoF+'°F at '+elevationBands(grid)[0].toLocaleString()+' ft';panel.querySelector('.temperature-demo').title='Demo reference at the mapped base elevation';panel.querySelector('input').setAttribute('aria-label','Demo temperature at '+elevationBands(grid)[0]+' feet');panel.classList.add('temperature-ready');tryDemo.hidden=true;body.hidden=false;paint()}
 tryDemo.onclick=setDemo;panel.querySelector('input').oninput=e=>{demoF=Number(e.target.value);setDemo()};
 function paint(){
  if(!valid()||!grid||!reference)return;popup?.remove();popup=null;
  const temps=grid.elevationsM.filter((v,i)=>grid.mask[i]>=35).map(v=>estimate(reference.tempF,reference.elevationM,v)),min=Math.floor(Math.min(...temps)/5)*5,max=Math.max(min+10,Math.ceil(Math.max(...temps)/5)*5);
  const canvas=document.createElement('canvas');canvas.width=grid.width;canvas.height=grid.height;const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(grid.width,grid.height);
  for(let i=0;i<grid.elevationsM.length;i++){const rgb=color(estimate(reference.tempF,reference.elevationM,grid.elevationsM[i]),min,max);pixels.data.set([...rgb,Math.round(grid.mask[i]*.86)],i*4)}ctx.putImageData(pixels,0,0);bitmap=canvas.toDataURL('image/png');
  panel.querySelector('.temperature-cold').textContent=min+'°';panel.querySelector('.temperature-warm').textContent=max+'°F';
  const bands=panel.querySelector('.temperature-bands');bands.replaceChildren();for(const ft of elevationBands(grid)){const b=document.createElement('div'),value=document.createElement('strong'),label=document.createElement('span');value.textContent='~'+Math.round(estimate(reference.tempF,reference.elevationM,ft/FEET))+'°';label.textContent=ft.toLocaleString()+' ft';b.append(value,label);bands.append(b)}
  if(map&&map.getLayer('trail-casing')){
   const [w,s,e,n]=grid.bounds,coords=[[w,n],[e,n],[e,s],[w,s]];
   if(map.getSource('temperature-image'))map.getSource('temperature-image').updateImage({url:bitmap,coordinates:coords});else{map.addSource('temperature-image',{type:'image',url:bitmap,coordinates:coords});map.addLayer({id:'temperature-raster',type:'raster',source:'temperature-image',layout:{visibility:active?'visible':'none'},paint:{'raster-opacity':.88,'raster-fade-duration':0,'raster-resampling':'linear'}},'trail-casing')}
   map.setLayoutProperty('temperature-raster','visibility',active?'visible':'none');
  }
  requestAnimationFrame(()=>{if(valid())map?.resize()});
  if(flat){
   if(!flatImage){flatImage=document.createElementNS('http://www.w3.org/2000/svg','image');flatImage.setAttribute('class','temperature-flat-image');flatImage.style.pointerEvents='none';flat.group.prepend(flatImage)}
   const [w,s,e,n]=grid.bounds,a=flat.project([w,n]),b=flat.project([e,s]);for(const [k,v] of Object.entries({x:a[0],y:a[1],width:b[0]-a[0],height:b[1]-a[1],href:bitmap,preserveAspectRatio:'none'}))flatImage.setAttribute(k,v);flatImage.style.display=active?'':'none';
  }
 }
 function reading(lng,lat){if(!active||!grid||!reference)return null;const m=sample(grid,lng,lat);if(m===null)return null;return '~'+Math.round(estimate(reference.tempF,reference.elevationM,m))+'°F · '+Math.round(m*FEET/50)*50+' ft · '+(demo?'demo estimate':'elevation estimate')}
 function click(e){const text=reading(e.lngLat.lng,e.lngLat.lat);if(!text)return;const layers=['trail-line','lift-line'].filter(id=>map?.getLayer(id)&&map.getLayoutProperty(id,'visibility')!=='none');const f=layers.length?map.queryRenderedFeatures([[e.point.x-7,e.point.y-7],[e.point.x+7,e.point.y+7]],{layers})[0]:null;const box=document.createElement('div'),h=document.createElement('strong'),p=document.createElement('div');h.textContent=f?.properties?.name||'Temperature by elevation';p.textContent=text;box.append(h,p);popup?.remove();popup=new maplibregl.Popup().setLngLat(e.lngLat).setDOMContent(box).addTo(map)}
 return {isActive(){return active&&!!reference},ready(m,f){map=m;flat=f;if(m)m.on('click',click);if(f)f.svg.addEventListener('click',e=>{if(!active)return;const point=f.svg.createSVGPoint();point.x=e.clientX;point.y=e.clientY;const local=point.matrixTransform(f.group.getScreenCTM().inverse()),[w,s,ee,n]=grid?.bounds||[0,0,0,0],a=f.project([w,n]),b=f.project([ee,s]),lng=w+(local.x-a[0])/(b[0]-a[0])*(ee-w),lat=n-(local.y-a[1])/(b[1]-a[1])*(n-s),text=reading(lng,lat);if(text)f.info.textContent=text});if(reference)paint()},destroy(){alive=false;abort.abort();popup?.remove();if(map){map.off('click',click);if(map.getLayer('temperature-raster'))map.removeLayer('temperature-raster');if(map.getSource('temperature-image'))map.removeSource('temperature-image')}temp.remove();panel.remove();flatImage?.remove();dialog.classList.remove('temperature-active')}};
}
window.SnowlineTemperature={estimate,sample,anchor,color,terrainPath,elevationBands,loadTerrain,attach};
})();
