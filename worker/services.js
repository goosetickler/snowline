const resortServices=(()=>{
 const memory=new Map(),flights=new Map();
 async function cached(request,ctx,key,ttl,maxAge,loader){
  const cache=globalThis.caches?.default,cacheKey=new Request(new URL('/_cache/services-v1/'+encodeURIComponent(key),request.url));
  let previous=memory.get(key);if(!previous&&cache){try{const hit=await cache.match(cacheKey);if(hit)previous=await hit.json()}catch{}}
  if(previous&&Date.now()-Date.parse(previous.fetchedAt)<ttl)return previous;
  if(!flights.has(key))flights.set(key,(async()=>{const data={...await loader(),fetchedAt:new Date().toISOString()};memory.set(key,data);if(cache)ctx.waitUntil(cache.put(cacheKey,new Response(JSON.stringify(data),{headers:{'cache-control':'public, max-age='+Math.ceil(maxAge/1000)}})).catch(()=>{}));return data})().finally(()=>flights.delete(key)));
  try{return await flights.get(key)}catch(error){if(previous&&Date.now()-Date.parse(previous.fetchedAt)<maxAge)return {...previous,stale:true};throw error}
 }
 async function read(url,asJson=false){const response=await fetch(url,{headers:{Accept:asJson?'application/json, application/geo+json':'text/html','User-Agent':'Snowline/1.0 (+https://snowline-california.mkrystek.chatgpt.site)'},signal:AbortSignal.timeout(12000)});if(!response.ok)throw Error('Upstream HTTP '+response.status+' from '+new URL(url).hostname);return asJson?response.json():response.text()}
 function text(html){return html.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;|&#160;/g,' ').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim()}
 function pacific(date,time){if(!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||!/^\d{2}:\d{2}:\d{2}$/.test(time||''))return null;const base=Date.parse(date+'T'+time+'Z');const offset=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'shortOffset'}).formatToParts(base).find(p=>p.type==='timeZoneName')?.value;const hours=Number((offset||'GMT-8').replace('GMT',''));return new Date(base-hours*3600000).toISOString()}
 function chainPoints(feed){if(!Array.isArray(feed.data))throw Error('Invalid chain feed');return feed.data.map(x=>x.cc).filter(Boolean).filter(x=>x.inService==='true').map(x=>({id:x.index,route:x.location?.route,location:x.location?.locationName,lat:Number(x.location?.latitude),lon:Number(x.location?.longitude),direction:x.location?.direction,status:x.statusData?.status,description:x.statusData?.statusDescription,updatedAt:pacific(x.recordTimestamp?.recordDate,x.recordTimestamp?.recordTime),changedAt:pacific(x.statusData?.statusTimestamp?.statusDate,x.statusData?.statusTimestamp?.statusTime)}))}
 function notices(html,route){const start=html.search(new RegExp('<h3[^>]*>\\s*(?:US|SR)\\s*'+route.number+'\\s*</h3>','i'));if(start<0)throw Error('Highway format changed');const section=html.slice(start).split(/<hr\b|<\/main>/i)[0];let region='',items=[];for(const match of section.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)){let body=match[1];const heading=body.match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);if(heading){region=text(heading[1]);body=body.replace(heading[0],'')}const value=text(body);if(!route.regions.some(r=>region.includes(r))||!value||/Please research chain control locations/i.test(value))continue;items.push({text:value,region})}if(!items.length)throw Error('No regional highway notices');return items}
 async function roads(request,ctx,id,config){
  const adapter=ROAD_PROVIDERS[config.provider];if(!adapter)throw Error('Unsupported road provider');return adapter(request,ctx,id,config);
 }
 function wsdotRoutes(feed,config,checkedAt){if(!Array.isArray(feed.features))throw Error('Invalid WSDOT report');const matches=feed.features.map(f=>f.attributes).filter(a=>a.PassName===config.passName);if(matches.length!==1)throw Error('Pass report unavailable');const a=matches[0];const descriptions=[a.RoadCondition&&'Road: '+a.RoadCondition,a.Weather&&'Weather: '+a.Weather,a.PublicMessage1&&a.TravelDirection1+': '+a.PublicMessage1,a.PublicMessage2&&a.TravelDirection2+': '+a.PublicMessage2].filter(Boolean);return [{id:config.passName,label:config.passName,points:[],chainStatus:'unknown',statusLabel:'Official pass report',notices:descriptions.map(value=>({text:value})),noticesCheckedAt:checkedAt,noticesStale:false,sourceUpdatedAt:a.DisplayDate||null,sourceUrl:config.sourceUrl}]}
 function tripcheckNotices(html){const start=html.indexOf('id="rcResultHeadingHWY372"');if(start<0)throw Error('Century Drive report unavailable');const tail=html.slice(start),next=tail.indexOf('class="panel panel-default"');const section=next<0?tail:tail.slice(0,next);const notices=[];for(const match of section.matchAll(/<div class="result-detail">([\s\S]*?)(?=<div class="result-detail">|$)/g)){const block=match[1],heading=text(block.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i)?.[1]||'');if(!heading.startsWith('HWY372'))continue;const fields=[...block.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi)].map(m=>text(m[1])+': '+text(m[2]));if(fields.length)notices.push({text:heading+' · '+fields.join(' · ')})}if(!notices.length)throw Error('No Century Drive details');return notices}

 function tripcheckPassRoutes(html,config,checkedAt,stale=false){
  const wanted=new Set((config.stations||[]).map(String)),routes=[];
  for(const match of html.matchAll(/<div class="result-detail">([\s\S]*?)(?=<div class="result-detail">|$)/g)){
   const block=match[1],station=block.match(/mountain-pass-report-station[^>]*>\s*Station\s+(\d+)/i)?.[1];
   if(!wanted.has(station))continue;
   const label=text(block.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i)?.[1]||'');
   if(!/^ORE?58\s*:/i.test(label))continue;
   const fields=[...block.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi)].map(m=>[text(m[1]),text(m[2].replace(/<No Restriction>/gi,'No restriction'))]);
   const updated=fields.find(([key])=>key==='Last Updated')?.[1];
   const date=updated?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
   if(!date)throw Error('Missing TripCheck observation timestamp');
   const hour=(Number(date[4])%12)+(date[6].toUpperCase()==='PM'?12:0);
   const sourceUpdatedAt=pacific(date[3]+'-'+date[1].padStart(2,'0')+'-'+date[2].padStart(2,'0'),String(hour).padStart(2,'0')+':'+date[5]+':00');
   const age=Date.parse(checkedAt)-Date.parse(sourceUpdatedAt);
   if(!Number.isFinite(age)||age< -300000)throw Error('Invalid TripCheck observation timestamp');
   const notices=fields.filter(([key,value])=>key!=='Last Updated'&&value).map(([key,value])=>({text:key+': '+value}));
   if(!notices.some(n=>/^Pavement Condition:/.test(n.text)))throw Error('Missing TripCheck road conditions');
   routes.push({id:'OR58-'+station,label,points:[],chainStatus:'unknown',statusLabel:'Official pass report',notices,sourceUpdatedAt,noticesCheckedAt:checkedAt,noticesStale:stale||age>21600000,sourceUrl:config.sourceUrl});
  }
  if(routes.length!==wanted.size||!routes.length)throw Error('Willamette Pass road reports unavailable');
  return routes;
 }

 const ROAD_PROVIDERS={...(typeof createRoadProviders==='function'?createRoadProviders({read,cached}):{}),wsdot:async(request,ctx,id,config)=>{const data=await cached(request,ctx,'wsdot-mountain-passes',120000,900000,async()=>({feed:await read('https://data.wsdot.wa.gov/arcgis/rest/services/TravelInformation/TravelInfoMtPassReports/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json',true)}));return {resortId:id,provider:'WSDOT',coverage:config.coverage+' Source update time is not supplied; confirm conditions on the official report before travel.',routes:wsdotRoutes(data.feed,config,data.fetchedAt).map(r=>({...r,noticesStale:data.stale||false})),sourceUrl:config.sourceUrl,sourceLabel:'Open WSDOT report',checkedAt:data.fetchedAt}},
 tripcheck:async(request,ctx,id,config)=>{const data=await cached(request,ctx,'tripcheck-road-v2-'+config.sourceUrl,120000,900000,async()=>({html:await read(config.sourceUrl)}));const routes=config.stations?tripcheckPassRoutes(data.html,config,data.fetchedAt,data.stale||false):[{id:'HWY372',label:'Century Drive · HWY372',points:[],chainStatus:'unknown',statusLabel:'Official road report',notices:tripcheckNotices(data.html),noticesCheckedAt:data.fetchedAt,noticesStale:data.stale||false,sourceUrl:config.sourceUrl}];return {resortId:id,provider:'ODOT TripCheck',live:true,coverage:config.coverage,routes,sourceUrl:config.sourceUrl,sourceLabel:config.sourceLabel||'Open Oregon TripCheck',checkedAt:data.fetchedAt}},
 caltrans:async(request,ctx,id,config)=>{
  const districts=await Promise.allSettled(config.districts.map(d=>cached(request,ctx,'caltrans-chain-'+d,120000,900000,async()=>({points:chainPoints(await read('https://cwwp2.dot.ca.gov/data/d'+d+'/cc/ccStatusD'+String(d).padStart(2,'0')+'.json',true))}))));
  const points=districts.flatMap(r=>r.status==='fulfilled'?r.value.points:[]),[west,south,east,north]=config.bounds;
  const routes=await Promise.all(config.routes.map(async route=>{
   const selected=points.filter(p=>p.route===route.id&&p.lon>=west&&p.lon<=east&&p.lat>=south&&p.lat<=north);
   const fresh=selected.filter(p=>p.updatedAt&&Date.now()-Date.parse(p.updatedAt)<900000&&Date.now()-Date.parse(p.updatedAt)>-300000);
   let highway=null;try{highway=await cached(request,ctx,'caltrans-highway-'+route.number,120000,900000,async()=>({html:await read('https://roads.dot.ca.gov/?roadnumber='+route.number)}));highway.notices=notices(highway.html,route)}catch{highway=null}
   const active=fresh.filter(p=>p.status&&p.status!=='R-0');
   return {id:route.id,label:route.label,chainStatus:fresh.length?active.length?'restrictions':'none-reported':'unknown',points:active,reportingPoints:fresh.length,unknownPoints:selected.length-fresh.length,chainAsOf:fresh.map(p=>p.updatedAt).sort().at(-1)||null,notices:highway?.notices||[],noticesCheckedAt:highway?.fetchedAt||null,noticesStale:highway?.stale||false,sourceUrl:'https://roads.dot.ca.gov/?roadnumber='+route.number};
  }));
  return {resortId:id,provider:'Caltrans',coverage:config.coverage,routes,checkedAt:new Date().toISOString(),sourceUrl:'https://quickmap.dot.ca.gov/',partial:districts.some(r=>r.status==='rejected')};
 }};
 function youtubeCatalog(html,url){const match=html.match(/<script\b[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);if(!match)throw Error('Camera catalog format changed');const root=JSON.parse(match[1]),found=new Map();function walk(v){if(!v||typeof v!=='object')return;const f=v.fields,video=f?.YoutubeId?.value,title=f?.Title?.value;if(/^[\w-]{11}$/.test(video||'')&&typeof title==='string'&&title.trim()){const source=new URL(f.Link?.value?.href||url,url);if(source.origin===new URL(url).origin)found.set(video,{id:video,provider:'youtube',name:title.trim(),elevation:f.Elevation?.value||'',sourceUrl:source.href})}for(const value of Object.values(v))if(value&&typeof value==='object')walk(value)}walk(root);if(!found.size)throw Error('No cameras');return [...found.values()].slice(0,20)}
 const EMBED_HOSTS=new Set(['camstreamer.com','relay.ozolio.com','player.brownrice.com','vauth.command.verkada.com','watch.hdrelay.io','g1.ipcamlive.com','tellurideskiresort.roundshot.com','aspen.roundshot.com']);

 function htmlCameras(html,url){
  html=html.replace(/\\u003c/gi,'<').replace(/\\u003e/gi,'>').replace(/\\\//g,'/').replace(/&lt;iframe/gi,'<iframe').replace(/&lt;\/iframe&gt;/gi,'</iframe>');
  const found=new Map();
  const attr=(tag,name)=>{const m=tag.match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*(?:(["\x27])([\\s\\S]*?)\\1|([^\\s>]+))','i'));return m?.[2]||m?.[3]};
  const clean=value=>text(value||'').trim();
  const useful=value=>value&&value.length<100&&!/^(?:resort cameras?|webcams?|live cameras?|youtube(?: video player)?|camera(?:\s*\d+)?)$/i.test(value);
  function nameFor(tag,index){
   const explicit=clean(attr(tag,'title'));if(useful(explicit))return explicit;
   // Some resort templates place the location AFTER the video, in a sibling span.
   const tail=html.slice(index,index+2400).split(/<iframe\b/i)[0];
   const after=tail.match(/<span\b[^>]*class=["'][^"']*heading-two[^"']*["'][^>]*>([\s\S]*?)<\/span>/i)||tail.match(/<h[2-6]\b[^>]*class=["'][^"']*webcam[^"']*title[^"']*["'][^>]*>([\s\S]*?)<\/h[2-6]>/i);
   const next=clean(after?.[1]);if(useful(next))return next;
   const current=html.lastIndexOf('<iframe',index),beforeEnd=current>=0&&index-current<1800?current:index;
   const before=html.slice(Math.max(0,beforeEnd-3500),beforeEnd).split(/<iframe\b/i).at(-1);
   const headings=[...before.matchAll(/<(?:h[2-6]|span)\b[^>]*>([\s\S]*?)<\/(?:h[2-6]|span)>/gi)].map(m=>clean(m[1])).filter(useful);
   return headings.at(-1)||'';
  }
  function add(key,camera){const old=found.get(key);if(!old||!useful(old.name)&&useful(camera.name))found.set(key,camera)}
  for(const match of html.matchAll(/<iframe\b([^>]*?)>/gi)){
   const tag=match[1],src=attr(tag,'src')||attr(tag,'data-src');if(!src)continue;
   let embed;try{embed=new URL(src.replace(/&amp;/g,'&'),url)}catch{continue}if(embed.protocol!=='https:')continue;
   const video=['www.youtube.com','youtube.com','www.youtube-nocookie.com','youtube-nocookie.com'].includes(embed.hostname)&&embed.pathname.match(/^\/embed\/([\w-]{11})$/)?.[1];
   const name=nameFor(tag,match.index+match[0].length);
   if(video){add(video,{id:video,provider:'youtube',name,sourceUrl:url});continue}
   if(!EMBED_HOSTS.has(embed.hostname))continue;
   add(embed.href,{id:'embed-'+found.size,provider:'embed',name,embedUrl:embed.href,sourceUrl:url});
  }
  // Lazy video buttons and direct YouTube links on official camera pages.
  for(const match of html.matchAll(/<(?:a|button|div)\b[^>]*>/gi)){
   const tag=match[0],candidate=attr(tag,'data-video-link')||attr(tag,'data-video-url')||attr(tag,'data-src')||attr(tag,'href');
   if(!candidate)continue;let u;try{u=new URL(candidate.replace(/&amp;/g,'&'),url)}catch{continue}
   const host=u.hostname.replace(/^www\./,'');let id=host==='youtu.be'?u.pathname.slice(1):['youtube.com','youtube-nocookie.com'].includes(host)?u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|live)\/([\w-]{11})$/)?.[1]:null;
   if(!/^[\w-]{11}$/.test(id||''))continue;
   const label=clean(attr(tag,'title')||attr(tag,'aria-label')||'');
   const nearby=html.slice(Math.max(0,match.index-400),match.index+500);
   if(!/cam|snow.?stake|live.?stream/i.test(label+' '+nearby))continue;
   add(id,{id,provider:'youtube',name:useful(label)?label:nameFor(tag,match.index),sourceUrl:url});
  }
  for(const match of html.matchAll(/<img\b[^>]*\bsrc=["']https:\/\/img\.youtube\.com\/vi\/([\w-]{11})\/[^"']*["'][^>]*>/gi)){
   const name=clean(attr(match[0],'alt'));add(match[1],{id:match[1],provider:'youtube',name:useful(name)?name:'',sourceUrl:url});
  }
  for(const m of html.matchAll(/<a\b[^>]*href=["'](https?:\/\/aspen\.roundshot\.com\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)){
   if(!/roundshot-mountain-cam/.test(m[0]))continue;const u=new URL(m[1]);u.protocol='https:';const name=clean(m[2]);add(u.href,{id:'roundshot-'+found.size,provider:'embed',name:useful(name)?name:'Mountain panorama',embedUrl:u.href,sourceUrl:url});
  }
  if(!found.size)throw Error('No supported embeds discovered');
  const names=new Map();return [...found.values()].slice(0,20).map((camera,index)=>{const base=useful(camera.name)?camera.name:'Camera '+(index+1),count=(names.get(base)||0)+1;names.set(base,count);return {...camera,name:count>1?base+' ('+count+')':base}});
 }


 function cameraData(root,sourceUrl){
  const found=new Map();function walk(v,title=''){
   if(!v||typeof v!=='object'||v.isHideSlide===true||v.isHideSection===true||v.isHideComponent===true)return;
   title=text(v.title||v.webcamLabel||title||'');const relay=v.relationships?.hdRelayCam;
   if(relay?.hdRelayLink?.uri){try{const u=new URL(relay.hdRelayLink.uri);if(u.protocol==='https:'&&EMBED_HOSTS.has(u.hostname))found.set(u.href,{id:'relay-'+found.size,provider:'embed',name:!title||/^(?:webcams?|cameras?)$/i.test(title)?text(relay.name||'Camera'):title,embedUrl:u.href,sourceUrl})}catch{}}
   for(const x of Object.values(v))if(x&&typeof x==='object')walk(x,title);
  }walk(root);if(!found.size)throw Error('No supported camera data');return [...found.values()].slice(0,20);
 }
 async function discoverCameras(config){
  let html='';try{html=await read(config.catalogUrl)}catch{}let cameras=[];
  if(config.catalogDataUrl&&new URL(config.catalogDataUrl).origin===new URL(config.catalogUrl).origin)try{cameras=cameraData(await read(config.catalogDataUrl,true),config.catalogUrl)}catch{}
  if(!cameras.length)try{cameras=youtubeCatalog(html,config.catalogUrl)}catch{}
  if(!cameras.length)try{cameras=htmlCameras(html,config.catalogUrl)}catch{}
  if(!cameras.length){
   const origin=new URL(config.catalogUrl).origin,children=new Set();
   for(const m of html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)){try{const u=new URL(m[1].replace(/&amp;/g,'&'),config.catalogUrl);u.hash='';if(u.origin===origin&&u.href!==config.catalogUrl&&/webcam-modal|(?:camera|webcam)[^/]*\//i.test(u.pathname))children.add(u.href)}catch{}}
   for(const url of [...children].slice(0,2)){try{cameras=htmlCameras(await read(url),url);if(cameras.length)break}catch{}}
  }
  // Only configured, individually verified official camera sources are eligible as fallbacks.
  if(!cameras.length&&config.fallbackCameras)cameras=config.fallbackCameras.filter(c=>/^[\w-]{11}$/.test(c.id)).map(c=>({...c,provider:'youtube'}));
  if(!cameras.length)throw Error('No supported streams found on the checked camera pages');
  return {cameras};
 }
 function winterTerrain(report,sourceUrl){
  if(report?.IsSuccessful===false)return {};
  const date=String(report?.Date||''),epoch=date.match(/\/Date\((\d+)\)\//)?.[1],ms=epoch?Number(epoch):Date.parse(date);
  if(!Number.isFinite(ms))return {};
  const trails=[...new Map((report.GroomingAreas||[]).filter(a=>!/^all summer/i.test(a.Name||'')).flatMap(a=>a.Trails||[]).filter(t=>/^skiing$/i.test(t.TrailType||'')).map(t=>[t.Id,t])).values()];
  return {trailsOpen:trails.filter(t=>t.IsOpen===true).length,trailsTotal:trails.length,...(trails.some(t=>t.IsOpen===true)?{operatingStatus:'Season Open',statusEvidence:'winter-trails',statusUpdatedAt:new Date(ms).toISOString(),statusSourceUrl:sourceUrl}: {})};
 }
 function mtnStatus(r,sourceUrl){
  const s=r.SnowReport||{},message=text([s.Report,s.News,s.Alert].filter(v=>v&&v!=='--').join(' ')).slice(0,1800),plain=message.replace(/[’']/g,"'");
  let status=null;
  if(/(?:^(?:closed)|(?:we(?:'re| are)|(?:resort|mountain|ski area) is) (?:now )?closed) for (?:the )?(?:\d{4}(?:[\/–-]\d{2,4})? )?(?:winter )?season/i.test(plain))status='Closed for season';
  else if(/(?:we(?:'re| are)|(?:resort|mountain) is) (?:now )?open for (?:the |our )?(?:\d{4}(?:[\/–-]\d{2,4})? )?(?:winter )?season/i.test(plain))status='Season Open';
  else if(/^open$/i.test(r.OperatingStatus||'')&&numeric(s.TotalOpenTrails)>0)status='Open';
  else if(/^closed$/i.test(r.OperatingStatus||'')&&numeric(s.TotalOpenTrails)>0&&/(?:ski(?:ing|ers)?|snowboard(?:ing|ers)?|winter operations|open trails)/i.test(plain)&&(r.MountainAreas||[]).some(a=>(a.Trails||[]).some(t=>/^open$/i.test(t.Status||'')&&/^(?:novice|easy|easiest|beginner|intermediate|advanced|expert|extreme|difficult|very difficult|most difficult)$/i.test(t.Difficulty||''))))status='Season Open';
  else if(/^(?:preseason|pre-season|temporarily closed|on hold|delayed|closed for season)$/i.test(r.OperatingStatus||''))status=r.OperatingStatus;
  return {reportMessage:message.slice(0,800),...(status?{operatingStatus:status,statusUpdatedAt:s.LastUpdate,statusSourceUrl:sourceUrl}: {})};
 }
 const CAMERA_PROVIDERS={link:async()=>({cameras:[],linkOnly:true}), 'embed-list':async(request,ctx,config)=>({cameras:config.cameras.filter(c=>{try{const u=new URL(c.embedUrl);return u.protocol==='https:'&&EMBED_HOSTS.has(u.hostname)}catch{return false}}).map(c=>({...c,provider:'embed'})),fetchedAt:new Date().toISOString()}) ,'html-embeds':async(request,ctx,config)=>cached(request,ctx,'cameras-discovery-v3-'+config.catalogUrl,21600000,86400000,()=>discoverCameras(config)),'sitecore-youtube':async(request,ctx,config)=>cached(request,ctx,'cameras-discovery-v3-'+config.catalogUrl,6*3600000,24*3600000,()=>discoverCameras(config)),'youtube-list':async(request,ctx,config)=>({cameras:config.cameras.filter(c=>/^[\w-]{11}$/.test(c.id)).map(c=>({...c,provider:'youtube'})),fetchedAt:new Date().toISOString()})};
 function numeric(value){if(value===null||value===undefined||value===''||value==='--')return null;const n=Number(value);return Number.isFinite(n)&&n>=0?n:null}
 function normalizeSnow(r,id,c,fetchedAt){const s=r.SnowReport;if(!s||!Number.isFinite(Date.parse(s.LastUpdate)))throw Error('No current snow report');const base=s.BaseArea||{},station=[s.BaseArea,s.MidMountainArea,s.SummitArea].find(a=>a&&numeric(a.Last24HoursIn)!==null)||base,open=numeric(s.TotalOpenLifts),total=numeric(s.TotalLifts),range=String(s.SnowBaseRangeIn||'');return {resortId:id,resort:SERVICE_CONFIG.resorts[id].name,source:'MtnPowder',sourceUrl:c.sourceUrl,liftsReportValue:officialLiftCount(s.Report,total),liftsSeasonClosed:(r.MountainAreas||[]).flatMap(a=>a.Lifts||[]).length>0&&(r.MountainAreas||[]).flatMap(a=>a.Lifts||[]).every(l=>/closed.for.season/i.test(l.Status)),...mtnStatus(r,c.sourceUrl),updatedAt:s.LastUpdate,liftsUpdatedAt:s.LastUpdate,fetchedAt,newSnow24In:numeric(station.Last24HoursIn),newSnowLocation:station.Name&&station.Name!=='--'?station.Name:'Resort reporting station',baseDepthIn:numeric(base.BaseIn),baseDepthRangeIn:/^\s*\d+(?:\.\d+)?\s*(?:-\s*\d+(?:\.\d+)?)?\s*$/.test(range)?range.trim().replace(/\s*-\s*/,'–'):null,liftsOpen:Number.isInteger(open)&&open<=total?open:null,liftsTotal:Number.isInteger(total)&&total>0?total:null}}
 function frObject(html,name){const expression=new RegExp('FR\\.'+name+'\\s*=\\s*','g');let found,match;while((match=expression.exec(html))){const tail=html.slice(match.index+match[0].length);let depth=0,quoted=false,escaped=false,end=0;for(;end<tail.length;end++){const ch=tail[end];if(quoted){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quoted=false}else if(ch==='"')quoted=true;else if(ch==='{')depth++;else if(ch==='}'&&!--depth){end++;break}}try{found=JSON.parse(tail.slice(0,end))}catch{}}if(!found)throw Error('Missing '+name);return found}
 function vailLiftCounts(items,summary){const unique=[...new Map(items.map(l=>[l.Id,l])).values()],active=l=>l.Status===1||l.Status===3||/^(open|scheduled)$/i.test(String(l.Status)),scheduled=unique.some(l=>l.Status===3||/^scheduled$/i.test(String(l.Status))),hasClosed=unique.some(l=>l.Status===0||/^closed$/i.test(String(l.Status)));return {liftsOpen:unique.length?unique.filter(active).length:summary?.open??null,liftsReportValue:scheduled?unique.filter(active).length:null,liftsTotal:summary?.total>unique.length?summary.total:hasClosed?unique.length:null}}
 function liftSummary(html){const plain=text(html.replace(/<script\b[\s\S]*?<\/script>/gi,''));const m=plain.match(/(?:^|\s)(\d+)\s*\/\s*(\d+)\s+Lifts Open\b/i);if(!m||+m[2]<1||+m[1]>+m[2])return null;return {open:+m[1],total:+m[2]}}
 function sierraReport(html){const plain=text(html.replace(/<script\b[\s\S]*?<\/script>/gi,'')).replace(/&#8243;|&Prime;/gi,'″');const section=plain.slice(plain.indexOf('24 Hour Snowfall'));const snow=section.match(/24 Hour\s+(\d+(?:\.\d+)?)″\s+(\d+(?:\.\d+)?)″/),depth=section.match(/Depth\s+(\d+(?:\.\d+)?)″\s+(\d+(?:\.\d+)?)″/),lifts=section.match(/Lifts Open\s+(\d+)\s*\/\s*(\d+)/),stamp=section.match(/(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+([A-Z][a-z]{2})\s+(\d{1,2}),\s+(\d{4})\s+(\d{1,2}):(\d{2})\s*(AM|PM)/);
  if(!snow||!depth||!stamp)throw Error('Sierra report format changed');const month=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(stamp[1])+1;if(!month)throw Error('Invalid report date');const hour=(+stamp[4]%12)+(stamp[6]==='PM'?12:0),updatedAt=pacific(stamp[3]+'-'+String(month).padStart(2,'0')+'-'+stamp[2].padStart(2,'0'),String(hour).padStart(2,'0')+':'+stamp[5]+':00');return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:+snow[1],newSnowLocation:'Summit reporting station',baseDepthIn:+depth[2],baseDepthRangeIn:null,liftsOpen:lifts&&+lifts[1]<=+lifts[2]?+lifts[1]:null,liftsTotal:lifts&&+lifts[2]>0?+lifts[2]:null,...(()=>{const runs=section.match(/Runs Open\s+(\d+)\s*\/\s*(\d+)/);return runs?{trailsOpen:+runs[1],trailsTotal:+runs[2],...(+runs[1]>0?{operatingStatus:'Season Open',statusUpdatedAt:updatedAt,statusEvidence:'dated-winter-trails'}:{})}:{}})()};
 }
 const REPORT_PROVIDERS={
  'sierra-page':async(request,ctx,id,c)=>{const data=await cached(request,ctx,'sierra-report-v2-'+id,600000,21600000,async()=>({report:sierraReport(await read(c.sourceUrl))}));return {resortId:id,resort:SERVICE_CONFIG.resorts[id].name,source:'Resort report',sourceUrl:c.sourceUrl,...data.report,fetchedAt:data.fetchedAt,refreshFailed:data.stale||false}},
  mtnpowder:async(request,ctx,id,c)=>{const feed=await cached(request,ctx,'mtnpowder-feed',600000,21600000,async()=>({feed:await read('https://mtnpowder.com/feed/',true)}));const matches=feed.feed.Resorts.filter(r=>r.Name===c.feedName);if(matches.length!==1)throw Error();return {...normalizeSnow(matches[0],id,c,feed.fetchedAt),refreshFailed:feed.stale||false}},
  'vail-page':async(request,ctx,id,c)=>{let snow,s,updated,timestampKind='reported';try{snow=await cached(request,ctx,'vail-snow-v2-'+id,600000,21600000,async()=>{const html=await read(c.sourceUrl);return {report:frObject(html,'snowReportData'),winterStatus:reportStatusParser?.(html,c,new Date().toISOString())||{},html:c.winterNarrative?html:null}});s=snow.report;updated=Date.parse(String(s.LastUpdatedText||'').replace(/^Updated\s*/i,'').replace(/\s+at\s+/i,' '));if(!Number.isFinite(updated))throw Error('Missing source date')}catch{const headerUrl=new URL('/api/PageApi/GetWeatherDataForHeader',c.sourceUrl).href;snow=await cached(request,ctx,'vail-header-'+id,600000,21600000,async()=>{const h=await read(headerUrl,true);if(!Array.isArray(h.SnowReportSections))throw Error('No header conditions');const find=label=>h.SnowReportSections.find(item=>label.test(text(item.Description||'')))?.Depth;return {report:{TwentyFourHourSnowfall:find(/24\s*Hour/i),BaseDepth:find(/Base\s*Depth/i)}}});s=snow.report;if(numeric(s.TwentyFourHourSnowfall?.Inches)===null&&numeric(s.BaseDepth?.Inches)===null)throw Error('No header snow stats');updated=Date.parse(snow.fetchedAt);timestampKind='checked'}let lifts=null;try{lifts=await cached(request,ctx,'vail-lifts-v4-'+id,300000,3600000,async()=>{const html=await read(c.liftsUrl);let report=null;try{report=frObject(html,'TerrainStatusFeed')}catch{}return {report,summary:liftSummary(html)}})}catch{}const items=lifts?.report?.Lifts||[],unique=[...new Map(items.map(l=>[l.Id,l])).values()];const date=lifts?.report?.Date,ms=String(date).match(/\/Date\((\d+)\)\//)?.[1],liftDate=ms?Number(ms):Date.parse(date);return {resortId:id,resort:SERVICE_CONFIG.resorts[id].name,source:'Resort report',sourceUrl:c.sourceUrl,updatedAt:new Date(updated).toISOString(),timestampKind,liftsUpdatedAt:Number.isFinite(liftDate)?new Date(liftDate).toISOString():null,fetchedAt:snow.fetchedAt,newSnow24In:numeric(s.TwentyFourHourSnowfall?.Inches),newSnowLocation:'Resort reporting station',baseDepthIn:numeric(s.BaseDepth?.Inches),baseDepthRangeIn:null,...vailLiftCounts(unique,lifts?.summary),...winterTerrain(lifts?.report,c.liftsUrl),...(snow.winterStatus||{}),...(snow.html?reportNarrativeParser?.(snow.html,c,snow.fetchedAt,new Date(updated).toISOString()):{}),refreshFailed:snow.stale||lifts?.stale||false}}

 };
 let statusNoticeProvider=null,reportStatusParser=null,reportHoursParser=null,reportNarrativeParser=null;
 if(typeof createExtendedReportProviders==='function'){const extra=createExtendedReportProviders({read,cached,text,numeric});statusNoticeProvider=extra._statusNotice;reportStatusParser=extra._parsers.parseWinterStatus;reportHoursParser=extra._parsers.parseOperatingHours;reportNarrativeParser=extra._parsers.parseVailNarrative;delete extra._statusNotice;delete extra._parsers;Object.assign(REPORT_PROVIDERS,extra)}
 function scheduledHours(html,c={}){
  if(c.hoursSchedule){const schedule=c.hoursSchedule,now=new Date(),season=now.getUTCFullYear()-(now.getUTCMonth()<6?1:0);if(season!==schedule.season||(schedule.validFrom&&Date.now()<Date.parse(schedule.validFrom))||(schedule.validUntil&&Date.now()>=Date.parse(schedule.validUntil))||!new RegExp(schedule.pattern,'i').test(text(html)))throw Error('Current seasonal lift schedule unavailable');return schedule.label;}
  const plain=text(html.replace(/<script\b[\s\S]*?<\/script>/gi,'')).replace(/&ndash;|&#8211;|&mdash;|&#8212;/g,'–');
  const shared=reportHoursParser?.(html);if(shared)return shared;const m=plain.match(/Scheduled Lift Hours:\s*(\d{1,2}(?::\d{2})?\s*[AP]M)\s*[-–—]\s*(\d{1,2}(?::\d{2})?\s*[AP]M)(?:\s*(Daily))?/i);
  if(!m)throw Error('Scheduled lift hours unavailable');return m[1].replace(/\s+/g,' ')+'–'+m[2].replace(/\s+/g,' ')+(m[3]?' daily':'');
 }
 function officialLiftCount(message,total){
  const plain=text(String(message||'')),matches=[...plain.matchAll(/\b(\d{1,3})\s+lifts?\s+(?:(?:are|will be)\s+)?(?:(?:expected|scheduled|planned)\s+to\s+(?:spin|operate|open)(?:\s+today)?|(?:open|operating)(?:\s+today)?(?=[,.!;]|\s+(?:conditions|as of)\b|$))\b/gi)];
  const onlyLift=plain.match(/Lifts currently open:\s*([A-Za-z][A-Za-z -]{1,60})\s+only\b/i);if(!matches.length&&onlyLift)return 1;const skiingCount=plain.match(/(?:skiing|riding)(?: and (?:skiing|riding))? on (\d{1,3}) lifts?\b/i);if(!matches.length&&skiingCount&&Number(skiingCount[1])<=total)return Number(skiingCount[1]);const operatingList=plain.match(/Lifts operating (?:will )?include\s+([^.]+)/i);if(!matches.length&&operatingList){const named=[...operatingList[1].matchAll(/\b(?:Chair\s*\d{1,2}|MC\s*\d{1,2})\b/gi)].map(m=>m[0].replace(/\s/g,'').toLowerCase());const n=new Set(named).size;if(n&&n<=total)return n}const chairs=plain.match(/(?:can enjoy|will (?:operate|offer)|access to)\s+(?:the\s+)?chairs?\s+((?:\d{1,2}\s*(?:,\s*|and\s*|&\s*))+\d{1,2})\b/i);if(!matches.length&&chairs){const count=new Set(chairs[1].match(/\d+/g)).size;return count<=total?count:null}const counts=[...new Set(matches.map(m=>Number(m[1])))];return counts.length===1&&counts[0]>=0&&(!total||counts[0]<=total)?counts[0]:null;
 }
 function dailyLiftSnapshot(previous,report,zone,now=Date.now()){
  const stamp=Date.parse(report.liftsUpdatedAt||report.updatedAt),age=now-stamp,prior=previous&&now-Date.parse(previous.updatedAt)<172800000&&(!previous.validUntil||now<Date.parse(previous.validUntil))?previous:null;
  if(report.liftsValidUntil&&now>=Date.parse(report.liftsValidUntil))return prior;
  if(report.refreshFailed||!Number.isFinite(stamp)||age< -300000||age>=(report.liftsSeasonClosed?604800000:86400000))return prior;
  const explicit=report.liftsSeasonClosed?0:report.liftsReportValue??officialLiftCount(report.reportMessage,report.liftsTotal),hour=Number(new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',hourCycle:'h23'}).format(new Date(now)));
  const reportHour=Number(new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',hourCycle:'h23'}).format(new Date(stamp)));
  // Live-only feeds may seed a dated report during daytime, never during shutdown.
  const valid=explicit!==null||((report.liftsOpen>0||(hour>=7&&hour<16))&&reportHour<16&&Number.isInteger(report.liftsOpen)&&report.liftsOpen>=0);
  if(!valid)return prior;const candidate={open:explicit??report.liftsOpen,total:report.liftsTotal,updatedAt:report.liftsUpdatedAt||report.updatedAt,...(report.liftType?{liftType:report.liftType}:{}),...(report.liftsValidUntil?{validUntil:report.liftsValidUntil}:{}),basis:report.liftsSeasonClosed?'season-closed':explicit!==null?'official-report':'daytime-report'};
  return !prior||stamp>Date.parse(prior.updatedAt)||(stamp===Date.parse(prior.updatedAt)&&candidate.basis==='official-report')?candidate:prior;
 }
 async function dailyLifts(request,ctx,id,report){
  const zone=SERVICE_CONFIG.resorts[id].weather?.timeZone||'America/Los_Angeles',key='reported-lifts-v6-'+id,cache=globalThis.caches?.default,url=new Request(new URL('/_cache/'+key,request.url));let previous=memory.get(key);if(!previous&&cache)try{const hit=await cache.match(url);if(hit)previous=await hit.json()}catch{}
  const snapshot=dailyLiftSnapshot(previous,report,zone);if(snapshot){memory.set(key,snapshot);if(cache)await cache.put(url,new Response(JSON.stringify(snapshot),{headers:{'cache-control':'public, max-age=172800'}})).catch(()=>{});}
  return {...report,liftsOpen:snapshot?.open??null,liftsTotal:snapshot?snapshot.total:report.liftsTotal,liftType:snapshot?.liftType??report.liftType,liftsValidUntil:snapshot?.validUntil??report.liftsValidUntil,liftsUpdatedAt:snapshot?.updatedAt??null,liftsReported:true,liftsBasis:snapshot?.basis??null};
 }
 async function collectReport(request,ctx,id){const c=SERVICE_CONFIG.resorts[id]?.report;if(!c||!REPORT_PROVIDERS[c.provider])return {resortId:id,error:'Live report not connected',sourceUrl:c?.sourceUrl||null};try{const report=await REPORT_PROVIDERS[c.provider](request,ctx,id,c);if(reportStatusParser&&report.reportMessage&&Date.now()-Date.parse(report.reportMessageUpdatedAt||report.updatedAt)<86400000){const derived=reportStatusParser(report.reportMessage,c,report.reportMessageUpdatedAt||report.updatedAt);if(!report.operatingStatus||derived.operatingStatus==='Preseason'||derived.operatingStatus==='Hike-only')Object.assign(report,derived)}if(reportHoursParser&&report.reportMessage&&Date.now()-Date.parse(report.reportMessageUpdatedAt||report.updatedAt)<86400000){const label=reportHoursParser(report.reportMessage);if(label)report.operatingHours={label,checkedAt:report.reportMessageUpdatedAt||report.fetchedAt,sourceUrl:c.sourceUrl}}if(report.operatingStatus==='Preseason'&&report.nextOpeningDate&&report.liftsOpen===0){report.liftsReportValue=0;report.liftsUpdatedAt=report.statusUpdatedAt}if(c.statusNotice&&c.provider!=='wordpress-snow-page'&&statusNoticeProvider&&(!report.operatingStatus||!Number.isFinite(Date.parse(report.statusUpdatedAt||report.updatedAt))||Date.now()-Date.parse(report.statusUpdatedAt||report.updatedAt)>=86400000||report.refreshFailed||c.statusNotice.checkConflict||c.statusNotice.overrideStatus))try{const notice=await statusNoticeProvider(request,ctx,id,c);if(c.statusNotice.checkConflict&&notice.operatingStatus==='Preseason'&&report.liftsOpen>0){Object.assign(report,{...notice,operatingStatus:'Conflicting reports',operatingStatusNote:'Official sources disagree: the live lift/trail feed reports open terrain, but the hours page announces a December 4 opening. Confirm with the resort before travel.'})}else Object.assign(report,notice);if(report.operatingStatus==='Preseason'&&report.liftsOpen===0){report.liftsReportValue=0;report.liftsUpdatedAt=report.statusUpdatedAt}}catch{}if(c.hoursUrl)try{const hours=await cached(request,ctx,'scheduled-hours-v1-'+id,21600000,86400000,async()=>({label:scheduledHours(await read(c.hoursUrl),c)}));if(!hours.stale)report.operatingHours={label:hours.label,checkedAt:hours.fetchedAt,sourceUrl:c.hoursUrl,...(c.hoursSchedule?.validUntil?{validUntil:c.hoursSchedule.validUntil}:{})}}catch{}return await dailyLifts(request,ctx,id,report)}catch(error){console.warn('Resort report failed',JSON.stringify({resortId:id,provider:c.provider,reason:String(error?.message||'Unknown failure').slice(0,180)}));if(c.statusNotice&&statusNoticeProvider)try{const notice=await statusNoticeProvider(request,ctx,id,c);if(notice.operatingStatus){const checkedAt=new Date().toISOString(),fallback={resortId:id,source:'Resort report',sourceUrl:c.sourceUrl,updatedAt:checkedAt,timestampKind:'checked',fetchedAt:checkedAt,newSnow24In:null,baseDepthIn:null,liftsOpen:null,liftsTotal:null,error:'Numeric report temporarily unavailable',...notice};if(c.hoursUrl)try{fallback.operatingHours={label:scheduledHours(await read(c.hoursUrl),c),checkedAt,sourceUrl:c.hoursUrl}}catch{}return fallback}}catch{}const snapshot=typeof REPORT_SNAPSHOTS!=='undefined'?REPORT_SNAPSHOTS[id]:null;if(snapshot&&Date.now()-Date.parse(snapshot.updatedAt)>=0&&Date.now()-Date.parse(snapshot.updatedAt)<86400000)return {...snapshot,fetchedAt:new Date().toISOString(),refreshFailed:true,snapshot:true};return {resortId:id,error:'Resort report temporarily unavailable',sourceUrl:c.sourceUrl}}}

 // Reviewed published schedules survive source delivery failures without pretending to be live checks.
 function reviewedHours(report,c,now=Date.now()){
  const h=c?.reviewedHours,season=new Date(now).getUTCFullYear()-(new Date(now).getUTCMonth()<6?1:0),at=Date.parse(h?.checkedAt),end=Date.parse(h?.validUntil);
  if(report.operatingHours?.label||!h||h.season!==season||!Number.isFinite(at)||!Number.isFinite(end)||now<at||now>=end||/preseason|closed for season|temporarily closed|hike.only/i.test(report.operatingStatus||''))return report;
  const segment=h.segments?.find(s=>now>=Date.parse(s.validFrom)&&now<Date.parse(s.validUntil));
  if(h.segments&&!segment)return report;
  return {...report,operatingHours:{label:segment?.label||h.label,checkedAt:h.checkedAt,validUntil:segment?.validUntil||h.validUntil,sourceUrl:h.sourceUrl,timestampKind:'reviewed',scheduleOnly:true}};
 }
 async function getReport(request,ctx,id){return reviewedHours(await collectReport(request,ctx,id),SERVICE_CONFIG.resorts[id]?.report)}
 const getWeather=typeof createWeatherService==='function'?createWeatherService({read,cached}):null;
 async function handle(request,ctx,env={}){const requestUrl=new URL(request.url);if(requestUrl.pathname==='/api/reports'){const ids=[...new Set((requestUrl.searchParams.get('ids')||'').split(','))].filter(id=>SERVICE_CONFIG.resorts[id]?.report&&SERVICE_CONFIG.resorts[id].report.provider!=='link').slice(0,12);const reports=[];for(let i=0;i<ids.length;i+=4)reports.push(...await Promise.all(ids.slice(i,i+4).map(id=>getReport(request,ctx,id))));return json({reports})}const match=requestUrl.pathname.match(/^\/api\/resorts\/([^/]+)\/(roads|cameras|report|weather)$/);if(!match)return null;const id=match[1],kind=match[2],config=SERVICE_CONFIG.resorts[id]?.[kind];if(!config)return json({error:'Service not configured'},404);try{if(kind==='weather')return json(await getWeather(request,ctx,id,config));if(kind==='report')return json(await getReport(request,ctx,id));if(kind==='roads')return json(await roads(request,ctx,id,{...config,env}));const adapter=CAMERA_PROVIDERS[config.provider];if(!adapter)throw Error();return json({resortId:id,fallbackUrl:config.fallbackUrl,...await adapter(request,ctx,config)})}catch{return json({error:kind==='roads'?'Road information temporarily unavailable':kind==='weather'?'Weather temporarily unavailable':'Camera catalog temporarily unavailable',fallbackUrl:kind==='roads'?(config.sourceUrl||'https://quickmap.dot.ca.gov/'):config.fallbackUrl},503)}}
 return {reviewedHours,vailLiftCounts,officialLiftCount,dailyLiftSnapshot,handle,chainPoints,notices,youtubeCatalog,htmlCameras,frObject,pacific,sierraReport,liftSummary,wsdotRoutes,tripcheckNotices,tripcheckPassRoutes,normalizeSnow,winterTerrain,mtnStatus,discoverCameras,cameraData,scheduledHours};
})();
