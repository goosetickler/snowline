/* GitHub Pages has no Worker. Fetch official public forecasts on demand;
   road conditions always link to the live official service, never a daily snapshot. */
(()=>{
 const enabled=()=>window.SNOWLINE_API_BASE===''||/\.github\.io$/.test(location.hostname)&&!window.SNOWLINE_API_BASE;
 const pending=new Map(),cache=new Map(),TTL=1200000;
 const config=id=>window.RESORT_SERVICES?.resorts[id];
 async function read(url){
  const parsed=new URL(url);
  if(!['https://api.weather.gov','https://api.weather.gc.ca'].includes(parsed.origin))throw Error('Invalid official weather source');
  const response=await fetch(parsed.href,{headers:{Accept:'application/geo+json, application/json'},signal:AbortSignal.timeout(18000)});
  if(!response.ok)throw Error('Official forecast unavailable');
  return response.json();
 }
 async function weather(id,force=false){
  if(pending.has(id))return pending.get(id);
  const saved=cache.get(id);if(!force&&saved&&Date.now()-saved.at<TTL)return saved.value;
  const task=(async()=>{
   const c=config(id)?.weather;if(!c)throw Error('Weather not configured');
   let value;
   if(c.provider==='eccc'){
    const [lat,lon]=c.coordinates,url=new URL('https://api.weather.gc.ca/collections/citypageweather-realtime/items');
    url.searchParams.set('f','json');url.searchParams.set('bbox',[lon-1,lat-.7,lon+1,lat+.7].map(n=>n.toFixed(4)).join(','));url.searchParams.set('limit','100');
    value={provider:'eccc',...await read(url.href)};
    if(!Array.isArray(value.features))throw Error('Invalid ECCC forecast');
   }else if(c.provider==='noaa'){
    let endpoints=c.endpoints;
    // Resolve current grid coordinates; configured endpoints remain a fallback.
    try{endpoints=(await read('https://api.weather.gov/points/'+c.coordinates.join(','))).properties}catch(error){if(!endpoints)throw error}
    const [forecast,grid]=await Promise.allSettled([read(endpoints.forecast),read(endpoints.forecastGridData)]);
    if(forecast.status!=='fulfilled'||!Array.isArray(forecast.value.properties?.periods))throw Error('Invalid NOAA forecast');
    value={provider:'noaa',forecast:forecast.value,grid:grid.status==='fulfilled'?grid.value:null};
   }else throw Error('Weather provider not supported');
   cache.set(id,{at:Date.now(),value});return value;
  })();
  pending.set(id,task);try{return await task}finally{pending.delete(id)}
 }
 function roads(id){
  const c=config(id)?.roads;if(!c)throw Error('Road service not configured');
  const sourceUrl=c.sourceUrl||'https://quickmap.dot.ca.gov/';
  return {resortId:id,provider:c.label||'Caltrans',live:false,coverage:c.coverage||'Check the official road service for your route.',routes:[],sourceUrl,sourceLabel:c.sourceLabel||'Open '+(c.label||'Caltrans QuickMap')};
 }
 async function cameras(id){
  const c=config(id)?.cameras;if(!c)throw Error('Cameras not configured');
  let catalog;try{catalog=(await window.SnowlineDaily.load()).cameras?.[id]}catch{}
  const age=Date.now()-Date.parse(catalog?.checkedAt);
  if(catalog&&age>=-300000&&age<7*86400000&&catalog.cameras?.length)return catalog;
  return {resortId:id,fallbackUrl:c.fallbackUrl,cameras:(c.cameras||[]).map(camera=>({...camera,provider:camera.provider||'embed'}))};
 }
 window.SnowlineStatic={enabled,weather,roads,cameras};
})();
