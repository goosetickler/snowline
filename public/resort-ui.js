/* Lightweight directory filters and external directions. No location is requested. */
(()=>{
 const eligible=r=>(['Ikon','Epic'].includes(r.passName)||(r.custom===true&&r.passName==='Independent'))&&['United States','Canada'].includes(r.country)&&/^[A-Z]{2}$/.test(r.state||'');
 const supported=(r,services)=>eligible(r)&&Boolean(services?.[r.id]?.weather);
 function regionOptions(resorts,services,pass='all'){
  const grouped=new Map();
  for(const r of resorts){if(!supported(r,services)||(pass!=='all'&&r.passName!==pass))continue;let group=grouped.get(r.state);if(!group){group={value:r.state,name:r.location,country:r.country,supportedCount:0};grouped.set(r.state,group)}if(services?.[r.id]?.weather)group.supportedCount++}
  return [...grouped.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(g=>({...g,label:g.supportedCount?`${g.name} (${g.supportedCount})`:g.name}));
 }
 function directions(resort,device={}){
  const ua=device.userAgent||'',platform=device.platform||'';const apple=!/Android/i.test(ua)&&/iPhone|iPad|iPod|Macintosh|MacIntel|Mac OS X/i.test(ua+' '+platform);
  const query=resort.directionsQuery||[resort.name+' ski resort',resort.location,resort.country].join(', ');
  const url=new URL(apple?'https://maps.apple.com/directions':'https://www.google.com/maps/dir/');
  if(apple){url.searchParams.set('destination',query);url.searchParams.set('mode','driving')}else{url.searchParams.set('api','1');url.searchParams.set('destination',query);url.searchParams.set('travelmode','driving')}
  return {url:url.href,provider:apple?'Apple Maps':'Google Maps'};
 }
 window.SnowlineUI={eligible,supported,regionOptions,directions};
})();
