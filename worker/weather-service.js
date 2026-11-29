/* Shared official weather cache. No per-visitor upstream API keys. */
const createWeatherService=({read,cached})=>async(request,ctx,id,c)=>{
 if(c.provider==='eccc'){
  const [lat,lon]=c.coordinates,bbox=[lon-1,lat-.7,lon+1,lat+.7].map(n=>n.toFixed(4)).join(',');
  return cached(request,ctx,'eccc-weather-'+id,1200000,21600000,async()=>{
   const url=new URL('https://api.weather.gc.ca/collections/citypageweather-realtime/items');url.searchParams.set('f','json');url.searchParams.set('bbox',bbox);url.searchParams.set('limit','100');
   const geo=await read(url.href,true);if(!Array.isArray(geo.features))throw Error('Invalid ECCC forecast');
   return {provider:'eccc',features:geo.features};
  });
 }
 if(c.provider!=='noaa')throw Error('Weather source not supported');
 return cached(request,ctx,'nws-weather-'+id,1200000,21600000,async()=>{
  let endpoints=c.endpoints;
  try{const mapping=await cached(request,ctx,'nws-point-'+c.coordinates.join(','),86400000,604800000,async()=>({properties:(await read('https://api.weather.gov/points/'+c.coordinates.join(','),true)).properties}));endpoints=mapping.properties}catch(error){if(!endpoints)throw error}
  const safe=url=>{if(new URL(url).origin!=='https://api.weather.gov')throw Error('Invalid NWS source');return url};
  const [forecast,grid]=await Promise.allSettled([read(safe(endpoints.forecast),true),read(safe(endpoints.forecastGridData),true)]);
  if(forecast.status!=='fulfilled'||!Array.isArray(forecast.value.properties?.periods))throw Error('Forecast unavailable');
  return {provider:'noaa',forecast:forecast.value,grid:grid.status==='fulfilled'?grid.value:null};
 });
};
