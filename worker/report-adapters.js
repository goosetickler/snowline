/* Public first-party reports. No credentials, estimates or nearby-station substitutions. */
function createExtendedReportProviders({read,cached,text,numeric}){
 const zoneDate=(parts,zone)=>{const [year,month,day,hour,minute,second=0]=parts.map(Number),guess=Date.UTC(year,month-1,day,hour,minute,second);if(!Number.isFinite(guess))throw Error('Missing report timestamp');const rendered=new Intl.DateTimeFormat('en-US',{timeZone:zone,timeZoneName:'longOffset'}).formatToParts(guess).find(p=>p.type==='timeZoneName')?.value;const offset=rendered?.match(/GMT([+-])(\d{2}):(\d{2})/);if(!offset)throw Error('Invalid report timezone');const minutes=(+offset[2]*60+ +offset[3])*(offset[1]==='-'?-1:1);return new Date(guess-minutes*60000).toISOString()};
 const month=s=>['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'].indexOf(s.slice(0,3).toLowerCase())+1;
 const hour=(h,ampm)=>(+h%12)+(/pm/i.test(ampm)?12:0);
 function plain(html){return text(html.replace(/<!--[\s\S]*?-->/g,' ').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi,' ')).replace(/&rdquo;|&#8221;|&#8243;|&Prime;/gi,'”')}
 function counts(open,total){open=numeric(open);total=numeric(total);return {liftsOpen:Number.isInteger(open)&&Number.isInteger(total)&&total>0&&open<=total?open:null,liftsTotal:Number.isInteger(total)&&total>0?total:null}}
 function parseAspen(s){const m=String(s.lastUpdated||'').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s+([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/i);if(!m)throw Error('Aspen timestamp unavailable');const updatedAt=zoneDate([m[6],month(m[4]),m[5],hour(m[1],m[3]),m[2]],'America/Denver');return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:numeric(s.snow24Hours?.inches),baseDepthIn:numeric(s.snowBase?.inches),baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',...counts(s.lifts?.openCount??s.lifts?.open,s.lifts?.totalCount??s.lifts?.total),liftsReportValue:counts(s.lifts?.openCount??s.lifts?.open,s.lifts?.totalCount??s.lifts?.total).liftsOpen,operatingStatus:s.status||null,reportMessage:text(s.today||'').slice(0,800)}}
 function jsonAssignment(html,name){const start=html.indexOf('window.'+name+' = ');if(start<0)throw Error('Missing resort report data');const tail=html.slice(start+('window.'+name+' = ').length);let depth=0,quote=false,escaped=false;for(let i=0;i<tail.length;i++){const c=tail[i];if(quote){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quote=false}else if(c==='"')quote=true;else if(c==='{')depth++;else if(c==='}'&&!--depth)return JSON.parse(tail.slice(0,i+1))}throw Error('Invalid resort report JSON')}
 function parseAlta(html,fetchedAt){const a=jsonAssignment(html,'Alta'),s=a.conditions||{},m=String(s.dated_at||'').match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/);if(!m)throw Error('Alta timestamp unavailable');const updatedAt=zoneDate(m.slice(1),'America/Denver');return {updatedAt,liftsUpdatedAt:fetchedAt,liftsTimestampKind:'checked',newSnow24In:a.seasonal?.show_24hr_snow===false?null:numeric(s.last24),baseDepthIn:a.seasonal?.show_base_depth===false?null:numeric(s.base_depth),baseDepthRangeIn:null,newSnowLocation:'Alta resort snow study plot',...counts(a.operations?.lifts?.open,a.operations?.lifts?.total)}}
 function parseHolding(html,area='bald'){let p=plain(html);if(area==='dollar'){const start=p.indexOf('Current Dollar');if(start<0)throw Error('Dollar Mountain report unavailable');p=p.slice(start)}else if(area==='bald'){const start=p.indexOf('Current Top of Bald Mountain');if(start<0)throw Error('Bald Mountain report unavailable');p=p.slice(start)}const match=p.match(/Lifts Open\s+(\d+)\s*\/\s*(\d+)\s+([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})[\s\S]*?Snowfall\s+(\d+(?:\.\d+)?)\s*[”"″]\s*Overnight\s+(\d+(?:\.\d+)?)\s*[”"″]\s*24 hours\s+(\d+(?:\.\d+)?)\s*[”"″]\s*7 days\s+(\d+(?:\.\d+)?)\s*[”"″]\s*Base[\s\S]*?Last Updated:\s*([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{1,2}):(\d{2})\s*(AM|PM)\s*MT/i);if(!match)throw Error('Mountain report format changed');const m=match;const updatedAt=zoneDate([m[5],month(m[10]),m[11],hour(m[12],m[14]),m[13]],'America/Denver');return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:numeric(m[7]),baseDepthIn:numeric(m[9]),baseDepthRangeIn:null,newSnowLocation:area==='dollar'?'Dollar Mountain reporting station':'Resort reporting station',...counts(m[1],m[2]),liftsReportValue:counts(m[1],m[2]).liftsOpen,...winterSummary(p.match(/Trails Open\s+(\d+)\s*\/\s*(\d+)/i)?.[1],updatedAt)}}
 function parseBoyne(html,zone){const p=plain(html),m=p.match(/Snow Report for [A-Za-z]+,\s*([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4}),\s*at\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);if(!m)throw Error('Boyne report timestamp unavailable');const updatedAt=zoneDate([m[3],month(m[1]),m[2],hour(m[4],m[6]),m[5]],zone);const l=p.match(/OPEN LIFTS\s+(\d+)\s+LIFTS OF\s+(\d+)/i),b=p.match(/BASE DEPTH\s+(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*["”″]/i),snow=p.match(/SNOWFALL\s+(\d+(?:\.\d+)?)\s*["”″]\s*(?:24\s*(?:hours?|hrs?)|Last 24)/i);return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:snow?numeric(snow[1]):null,baseDepthIn:b&&!b[2]?numeric(b[1]):null,baseDepthRangeIn:b?.[2]?b[1]+'–'+b[2]:null,newSnowLocation:'Resort reporting station',...counts(l?.[1],l?.[2]),...winterSummary(p.match(/Open Trails\s+(\d+)\s+TRAILS OF\s+(\d+)/i)?.[1],updatedAt)}}

 // RCR uses legacy URL-escaped JSON strings, including occasional %uXXXX escapes.
 function unescapeRcr(value){return String(value??'').replace(/%([0-9a-f]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16))).replace(/%u([0-9a-f]{4})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)))}
 const cmToIn=value=>{const n=numeric(typeof value==='string'?value.trim():value);return n===null?null:Math.round(n/2.54*10)/10};
 function parseRcr(s,c){
  if(unescapeRcr(s.resortName)!==c.feedName)throw Error('RCR resort identity mismatch');
  // The feed's numeric UTC offset is authoritative; parenthesized timezone labels can be wrong.
  const date=unescapeRcr(s.saveDate).replace(/\s*\([^)]*\)\s*$/,'');
  const ms=Date.parse(date);if(!/GMT[+-]\d{4}/.test(date)||!Number.isFinite(ms))throw Error('RCR report timestamp unavailable');
  const updatedAt=new Date(ms).toISOString(),message=text(unescapeRcr(s.editor)).slice(0,1200);
  const status=unescapeRcr(s.resortOpenFlag).trim();
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:cmToIn(s.newSnow24),baseDepthIn:cmToIn(s.snowPack),baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',...counts(s.liftsOperating,c.liftsTotal),trailsOpen:numeric(s.runsOpen),operatingStatus:status,reportMessage:message,statusSourceUrl:c.sourceUrl};
 }
 function parseSkiBig3(xml,c){
  if(!/^\s*(?:<\?xml[^>]*>\s*)?<conditions\b/i.test(xml)||/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error('Invalid SkiBig3 conditions XML');
  const field=name=>{const values=[...xml.matchAll(new RegExp('<'+name+'\\s*>([\\s\\S]*?)</'+name+'>','g'))];if(values.length!==1)return null;return text(values[0][1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')).trim()};
  const d=String(field('last_updated')||'').match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/);if(!d)throw Error('SkiBig3 report timestamp unavailable');
  const updatedAt=zoneDate(d.slice(1),'America/Edmonton');
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:cmToIn(field('snowfall-24-hours-lower')),baseDepthIn:cmToIn(field('base-lower')),baseDepthRangeIn:null,newSnowLocation:'Lower mountain reporting station',...counts(field('lifts-open'),field('lifts-total')),trailsOpen:numeric(field('runs-open')),trailsTotal:numeric(field('runs-total')),...winterSummary(field('runs-open'),updatedAt),reportMessage:field('notes')?.slice(0,1200)||null};
 }

 function parseLouise(html){
  const p=plain(html),m=p.match(/Updated:\s*[A-Za-z]+,\s*([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})\s+at\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if(!m)throw Error('Lake Louise report timestamp unavailable');
  const updatedAt=zoneDate([m[3],month(m[1]),m[2],hour(m[4],m[6]),m[5]],'America/Edmonton');
  const upper=p.match(/Upper Mountain Snowfall\s+([\s\S]*?)(?:Mid Mountain Snowfall|Note:)/i)?.[1];if(!upper)throw Error('Lake Louise upper snow plot unavailable');
  const snow=upper.match(/(\d+(?:\.\d+)?)\s*cm\s+[\d.]+\s*in\s+Last 24 Hours/i),base=upper.match(/(\d+(?:\.\d+)?)\s*cm\s+[\d.]+\s*in\s+Base/i),lifts=p.match(/(\d+)\s+Lifts Open\s+(\d+)\s+Runs Open/i);
  if(!snow&&!base&&!lifts)throw Error('Lake Louise report format changed');
  const message=plain(html.match(/<div class="obj-condition-body[^"]*">([\s\S]*?)<\/div>/i)?.[1]||'').split("SEE WHAT'S NEW")[0].trim();
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:snow?cmToIn(snow[1]):null,baseDepthIn:base?cmToIn(base[1]):null,baseDepthRangeIn:null,newSnowLocation:'Upper mountain reporting station',liftsOpen:lifts?numeric(lifts[1]):null,liftsTotal:null,trailsOpen:lifts?numeric(lifts[2]):null,...winterSummary(lifts?.[2],updatedAt),reportMessage:message.slice(0,1200)};
 }
 function parseSunPeaks(html,year){
  const p=plain(html),m=p.match(/Snow Conditions\s+Updated\s+([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?\s+at\s+(\d{1,2}):(\d{2})\s*(am|pm)/i);if(!m||!Number.isInteger(year))throw Error('Sun Peaks timestamp unavailable');
  const updatedAt=zoneDate([year,month(m[1]),m[2],hour(m[3],m[5]),m[4]],'America/Vancouver');
  const block=p.slice(p.indexOf(m[0])),snow=block.match(/New Snow\s*\*?\s*[\d.]+\s*cm\s+24 Hr\s+(\d+(?:\.\d+)?)\s*cm/i),base=block.match(/Snow Base\s+Mid Mountain\s+(\d+(?:\.\d+)?)\s*cm/i),lifts=p.match(/lifts Open\s+(\d+)\s*\/\s*(\d+)/i);
  if(!snow&&!base&&!lifts)throw Error('Sun Peaks report format changed');
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:snow?cmToIn(snow[1]):null,baseDepthIn:base?cmToIn(base[1]):null,baseDepthRangeIn:null,newSnowLocation:'Mid mountain reporting station',...counts(lifts?.[1],lifts?.[2])};
 }
 function parsePanorama(html){
  const p=plain(html),m=p.match(/Updated at\s+(\d{1,2}):(\d{2})\s*(AM|PM)\s+(\d{1,2})\s+([A-Za-z]+),\s*(\d{4})/i),lifts=p.match(/(\d+)\s*\/\s*(\d+)\s+Lifts Open/i);if(!m||!lifts)throw Error('Panorama operations report unavailable');
  const updatedAt=zoneDate([m[6],month(m[5]),m[4],hour(m[1],m[3]),m[2]],'America/Vancouver');
  // A current weather timestamp is not a new snow/operations observation. Keep the explicit report date.
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:null,baseDepthIn:null,baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',...counts(lifts[1],lifts[2])};
 }
 function scheduledNamedLifts(message,names){
  if(!message||!Array.isArray(names)||!names.length)return null;
  const found=new Set();
  for(const sentence of message.split(/[.!?](?:\s|$)/)){
   const marker=sentence.match(/\b(?:are|is) scheduled to (?:start spinning|open|operate)\b/i);if(!marker)continue;
   const prefix=sentence.slice(0,marker.index).split('\n').at(-1).replace(/^\s*(?:The\s+)?/i,'');
   const listed=prefix.split(/,\s*(?:and\s+)?|\s+and\s+/i).map(x=>x.trim()).filter(Boolean);
   if(!listed.length||listed.some(x=>!names.some(n=>n.toLowerCase()===x.toLowerCase())))continue;
   for(const name of listed)found.add(name.toLowerCase());
  }
  return found.size||null;
 }
 function parseDorMarkdown(raw,c={}){
  const m=raw.match(/Published Date:\s*(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})/);if(!m)throw Error('Daily report timestamp unavailable');const updatedAt=zoneDate(m.slice(1),'America/Denver');
  const value=label=>numeric(raw.match(new RegExp('(?:^|\\n)'+label+':\\s*(\\d+(?:\\.\\d+)?)','i'))?.[1]),message=raw.split('Written Report Information:')[1]?.split(/\*\*[^\n]*Snow Totals:/)[0]?.trim().replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*/g,'')||null;
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:value('24 Hour Total'),baseDepthIn:value('Base Depth'),baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',liftsOpen:null,liftsTotal:null,liftsReportValue:scheduledNamedLifts(message,c.liftNames),reportMessage:message};
 }
 function parseWordpressSnow(html,c={},checkedAt=new Date().toISOString()){
  const p=plain(html),m=p.match(/Last Updated:\s*([A-Za-z]+) (\d{1,2}), (\d{4}) at (\d{1,2}):(\d{2})\s*(am|pm)/i);if(!m)throw Error('Snow report timestamp unavailable');const updatedAt=zoneDate([m[3],month(m[1]),m[2],hour(m[4],m[6]),m[5]],'America/Denver'),snow=p.match(/Last 24 hours\s+(\d+(?:\.\d+)?)/i),base=p.match(/Snow depth\s+(\d+(?:\.\d+)?)/i),notice=c.statusNotice?parseSeasonNotice(html,c,checkedAt):{};
  const table=[...html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)].map(m=>m[0]).find(t=>/tsr-report-app-icon-/.test(t)&&/Free Gondola/.test(t));
  const items=table?[...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m=>{const cells=[...m[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(m=>m[1]);return {name:plain(cells[1]||''),status:cells[0]?.match(/tsr-report-app-icon-(open|closed|hold)\b/i)?.[1]?.toLowerCase()}}).filter(r=>r.name):[];
  const unique=[...new Map(items.map(r=>[r.name.toLowerCase(),r])).values()],summary=p.match(/Lifts Status\s+(\d+)\s*\/\s*(\d+)\s+lifts open/i),complete=unique.length>0&&summary&&unique.length===+summary[2]&&unique.every(r=>r.status),ski=unique.filter(r=>!/^Free Gondola\b/i.test(r.name)),open=complete?ski.filter(r=>r.status==='open').length:null;
  return {updatedAt,liftsUpdatedAt:updatedAt,newSnow24In:numeric(snow?.[1]),baseDepthIn:numeric(base?.[1]),baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',liftsOpen:open,liftsTotal:complete?ski.length:null,liftsReportValue:notice.operatingStatus==='Preseason'&&open===0?0:null,transportLiftsExcluded:complete?unique.length-ski.length:0,...notice};
 }
 function winterSummary(open,updatedAt){return numeric(open)>0?{operatingStatus:'Season Open',statusUpdatedAt:updatedAt,statusEvidence:'dated-winter-trails'}:{}}
 function parseSeasonNotice(html,c,checkedAt,now=Date.now()){
  const p=plain(html).replace(/&#(?:x27|39);|&apos;|’/gi,"'"),notice=c.statusNotice||c;
  if(notice.openPattern&&new RegExp(notice.openPattern,'i').test(p))return {operatingStatus:'Season Open',statusUpdatedAt:checkedAt,statusTimestampKind:'checked',statusEvidence:'official-season-notice',statusSourceUrl:notice.sourceUrl||c.sourceUrl};
  const opening=notice.openingDate,earliest=notice.previewDate||opening;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(opening||'')||!/^\d{4}-\d{2}-\d{2}$/.test(earliest||''))return {};
  const localDate=new Intl.DateTimeFormat('en-CA',{timeZone:notice.timeZone||'America/Denver',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));
  if(earliest<=localDate||Date.parse(opening+'T12:00:00Z')-now>180*86400000||!notice.confirmPattern||!new RegExp(notice.confirmPattern,'i').test(p))return {};
  return {operatingStatus:'Preseason',nextOpeningDate:opening,previewOpeningDate:notice.previewDate||null,statusUpdatedAt:checkedAt,statusTimestampKind:'checked',statusEvidence:'official-opening-notice',statusSourceUrl:notice.sourceUrl||c.sourceUrl,operatingStatusNote:notice.note||'Opening date is tentative.'};
 }
 function parseStatusPage(html,c,checkedAt){const notice=parseSeasonNotice(html,c,checkedAt);if(!notice.operatingStatus)throw Error('Current season notice unavailable');return {updatedAt:checkedAt,timestampKind:'checked',newSnow24In:null,baseDepthIn:null,baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',liftsOpen:null,liftsTotal:null,...notice}}
 function parseTaos(html,checkedAt,c){const p=plain(html),start=p.indexOf('WEATHER CONDITIONS'),block=p.slice(start,p.indexOf('Live Cams',start)),lift=block.match(/Lifts\s+(\d+)\s*\/\s*(\d+)/i),trails=block.match(/Slopes\s+(\d+)\s*\/\s*(\d+)/i);if(start<0||!lift)throw Error('Taos winter summary unavailable');const n=counts(lift[1],lift[2]);return {updatedAt:checkedAt,timestampKind:'checked',newSnow24In:null,baseDepthIn:null,baseDepthRangeIn:null,newSnowLocation:'Resort reporting station',...n,liftsReportValue:n.liftsOpen,liftsUpdatedAt:checkedAt,liftsTimestampKind:'checked',trailsOpen:numeric(trails?.[1]),trailsTotal:numeric(trails?.[2]),...parseSeasonNotice(html,c,checkedAt)}}
 function parseKillington(html){
  const p=plain(html),datePattern='([A-Za-z]+)\\s+(\\d{1,2}),\\s*(\\d{4})\\s+(\\d{1,2}):(\\d{2})\\s*(AM|PM)',snow=p.match(new RegExp('Snow Report Updated\\s+'+datePattern,'i')),daily=p.match(new RegExp('Daily Report\\s+'+datePattern,'i'));
  if(!snow||!daily)throw Error('Killington report dates unavailable');
  const date=m=>zoneDate([m[3],month(m[1]),m[2],hour(m[4],m[6]),m[5]],'America/New_York'),updatedAt=date(snow),dailyAt=date(daily);
  const summary=p.match(/Mountain Status Tap a status bar[\s\S]*?Scheduled Lifts\s+(\d+)\s*\/\s*(\d+)\s+Open Trails\s+(\d+)\s*\/\s*(\d+)/i),snowBlock=p.slice(p.indexOf(snow[0])),newSnow=snowBlock.match(/24 Hour\s+(\d+(?:\.\d+)?)\s*["”″]/i);
  const start=p.indexOf(daily[0])+daily[0].length,end=p.indexOf('Current Weather & Forecast',start),message=p.slice(start,end>start?end:start+1600).trim().slice(0,1600);
  return {updatedAt,newSnow24In:numeric(newSnow?.[1]),newSnowLocation:'Resort reporting station',baseDepthIn:null,baseDepthRangeIn:null,liftsOpen:summary?numeric(summary[1]):null,liftsTotal:summary?numeric(summary[2]):null,liftsReportValue:summary?numeric(summary[1]):null,liftsUpdatedAt:dailyAt,trailsOpen:summary?numeric(summary[3]):null,trailsTotal:summary?numeric(summary[4]):null,reportMessage:message,reportMessageUpdatedAt:dailyAt,...(summary&&+summary[3]>0&&/ski(?:ing)? (?:and|&amp;) (?:ride|riding)|winter is officially underway/i.test(p)?{operatingStatus:'Season Open',statusUpdatedAt:dailyAt,statusEvidence:'winter-report'}:{})};
 }
 function adapter(provider,loader){return async(request,ctx,id,c)=>{const data=await cached(request,ctx,provider+'-'+(c.feedUrl||c.sourceUrl),600000,21600000,async()=>({raw:await loader(c)}));const parsed=provider==='official-status-page'?parseStatusPage(data.raw,c,data.fetchedAt):provider==='taos-page'?parseTaos(data.raw,data.fetchedAt,c):provider==='killington-page'?parseKillington(data.raw):provider==='dor-markdown'?parseDorMarkdown(data.raw,c):provider==='wordpress-snow-page'?parseWordpressSnow(data.raw,c,data.fetchedAt):provider==='louise-page'?parseLouise(data.raw):provider==='sunpeaks-page'?parseSunPeaks(data.raw,c.reportYear):provider==='panorama-page'?parsePanorama(data.raw):provider==='rcr-json'?parseRcr(data.raw,c):provider==='skibig3-xml'?parseSkiBig3(data.raw,c):provider==='aspen-json'?parseAspen(data.raw):provider==='alta-page'?parseAlta(data.raw,data.fetchedAt):provider==='holding-page'?parseHolding(data.raw,c.area):parseBoyne(data.raw,c.timeZone||'America/Denver');return {resortId:id,resort:c.name||id,source:provider==='skibig3-xml'?'SkiBig3':provider==='rcr-json'?'RCR report':'Resort report',sourceUrl:c.sourceUrl,...parsed,fetchedAt:data.fetchedAt,refreshFailed:data.stale||false}}}
 return {_statusNotice:async(request,ctx,id,c)=>{const data=await cached(request,ctx,'season-notice-v1-'+c.statusNotice.sourceUrl,600000,21600000,async()=>({raw:await read(c.statusNotice.sourceUrl)}));return data.stale?{}:parseSeasonNotice(data.raw,c,data.fetchedAt)},'official-status-page':adapter('official-status-page',c=>read(c.sourceUrl)),'taos-page':adapter('taos-page',c=>read(c.sourceUrl)),'killington-page':adapter('killington-page',c=>read(c.sourceUrl)),'dor-markdown':adapter('dor-markdown',c=>read(c.feedUrl)),'wordpress-snow-page':adapter('wordpress-snow-page',c=>read(c.sourceUrl)),'louise-page':adapter('louise-page',c=>read(c.sourceUrl)),'sunpeaks-page':adapter('sunpeaks-page',c=>read(c.sourceUrl)),'panorama-page':adapter('panorama-page',c=>read(c.sourceUrl)),'rcr-json':adapter('rcr-json',c=>read(c.feedUrl,true)),'skibig3-xml':adapter('skibig3-xml',c=>read(c.feedUrl)),'aspen-json':adapter('aspen-json',c=>read(c.feedUrl,true)),'alta-page':adapter('alta-page',c=>read(c.sourceUrl)),'holding-page':adapter('holding-page',c=>read(c.sourceUrl)),'boyne-print':adapter('boyne-print',c=>read(c.feedUrl||c.sourceUrl)),_parsers:{winterSummary,parseSeasonNotice,parseStatusPage,parseTaos,parseKillington,scheduledNamedLifts,parseDorMarkdown,parseWordpressSnow,parseLouise,parseSunPeaks,parsePanorama,parseRcr,parseSkiBig3,cmToIn,parseAspen,parseAlta,parseHolding,parseBoyne,zoneDate}};
}
