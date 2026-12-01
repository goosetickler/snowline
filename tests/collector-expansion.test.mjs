import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const numeric=v=>v==null||v===''||!Number.isFinite(+v)||+v<0?null:+v;
const text=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const ctx={Intl,Date};
const sandbox={...ctx,numeric,text};vm.runInNewContext(fs.readFileSync('worker/report-adapters.js','utf8')+';globalThis.p=createExtendedReportProviders({numeric,text})._parsers',sandbox);const p=sandbox.p;
const at='2026-11-29T06:20:00Z';
const lift=(name,status)=>({name,status});
const pal={name:'Snoqualmie',updated:at,liftsUpdated:at,commentsUpdated:at,currentConditions:{resortwide:{numLiftsOpen:3,numLiftsTotal:25},resortLocations:{location:[]}},facilities:{areas:{area:[{name:'Alpental',lifts:{lift:[lift('Armstrong','Open'),lift('Edelweiss','Closed')]}},{name:'Summit Central',lifts:{lift:[lift('Central','Scheduled'),lift('Triple','Open')]}}]}},comments:{comment:[]}};
test('shared ReportPal feed scopes Summit and Alpental without borrowing combined counts',()=>{
 const summit=p.parseReportPal(pal,{feedName:'Snoqualmie',excludeAreas:['Alpental']});const alpental=p.parseReportPal(pal,{feedName:'Snoqualmie',area:'Alpental'});
 assert.equal(summit.liftsOpen,2);assert.equal(summit.liftsTotal,2);assert.equal(summit.liftsReportValue,2);assert.equal(alpental.liftsOpen,1);assert.equal(alpental.liftsTotal,2);assert.equal(alpental.liftsReportValue,null);
 assert.throws(()=>p.parseReportPal(pal,{feedName:'Other'}),/identity/);assert.throws(()=>p.parseReportPal(pal,{feedName:'Snoqualmie',area:'Missing'}),/area/);
});
test('unrecognized ReportPal statuses cannot silently become zero',()=>{
 const raw=structuredClone(pal);raw.facilities.areas.area[0].lifts.lift[0].status='Unavailable';assert.throws(()=>p.parseReportPal(raw,{feedName:'Snoqualmie',area:'Alpental'}),/Incomplete/);
});
test('Midwest collector refuses a positive lift summary with no winter trails and refuses shutdown zero',()=>{
 const raw='Lifts Open 1 /10 Trails Primary 0 /53 Anticipated opening day: 12/05/2026';assert.equal(p.parseMidwest(raw,{},at).liftsOpen,null);
 const open=p.parseMidwest('Lifts Open 2 /7 Trails Primary 3 /62 Daily Mountain Report Open Lifts: Comet Chairlift Blizzard Carpet Hours of Operation: 10:00 AM - 4:00 PM',{},at);assert.equal(open.liftsReportValue,2);assert.equal(open.operatingStatus,'Season Open');
 assert.equal(p.parseMidwest('Lifts Open 0 /9 Trails Primary 1 /58 Daily Mountain Report Our winter season begins today',{},at).liftsReportValue,null);
});
test('SilverStar converts dated snow and excludes lifts serving Nordic access only',()=>{
 const r=p.parseSilverstar({snow:[{location:{name:'Primary'},date:'2026-11-28 05:30:00',unit_of_measurement:'cm',computed:{'24_hour':2},base_depth:40,report:'Nordic terrain only'}],terrain:{lift:[{season:'winter',status:'closed',updated:1795908056,notes:'',sector:{name:'Alpine'}},{season:'all',status:'open',updated:1795908056,notes:'Currently open for Nordic skiing only.',sector:{name:'Alpine'}}]}});
 assert.equal(r.newSnow24In,0.8);assert.equal(r.baseDepthIn,15.7);assert.equal(r.liftsTotal,1);assert.equal(r.liftsOpen,0);assert.equal(r.operatingStatus,undefined);assert.equal(r.updatedAt,'2026-11-28T12:30:00.000Z');
});
test('RED blank offseason lift statuses stay unknown and preserve actual report date',()=>{
 const r=p.parseRed({MountainReport:{DateTime:'2026-11-22T21:11:31-08:00',Metric24hours:0,MetricAlpineSnowDepth:18,Lifts:[{Name:'Grey',Status:''}],Notes:''}});assert.equal(r.liftsOpen,null);assert.equal(r.newSnow24In,0);assert.equal(r.updatedAt,'2026-11-23T05:11:31.000Z');
});
test('Jackson separates current lift check from snow observation and excludes season snowfall',()=>{
 const r=p.parseJackson({lastModified:'2026-11-28T07:18:00-07:00',snow:{midMountain:{newSnowLast24H:{unit:'INCH',value:'12'},totalSnowDepth:{unit:'INCH',value:'16'},seasonTotalSnow:{value:'35'}}},liftStatus:{openLifts:0,totalLifts:13,expectedOpenLifts:0}},at);assert.equal(r.updatedAt,'2026-11-28T14:18:00.000Z');assert.equal(r.liftsUpdatedAt,at);assert.equal(r.liftsReportValue,null);assert.equal(r.newSnow24In,12);assert.equal(r.baseDepthIn,16);
});
test('Quebec literal assignments retain stale source dates, day counts and real zero snowfall',()=>{
 const raw="if(parent.document.getElementById('applicationDate')){parent.document.getElementById('applicationDate').innerHTML='2026-11-11 9:38 am';}\nif(parent.document.getElementById('conditions-day-element')){parent.document.getElementById('conditions-day-element').innerHTML='<div>Lifts Operating 0 / 9</div>';}\nif(parent.document.getElementById('dropheaderlast24')){parent.document.getElementById('dropheaderlast24').innerHTML='0';}";
 const r=p.parseQuebecRefresh(raw,{});assert.equal(r.liftsTotal,9);assert.equal(r.liftsReportValue,0);assert.equal(r.newSnow24In,0);assert.equal(r.updatedAt,'2026-11-11T14:38:00.000Z');assert.throws(()=>p.parseQuebecRefresh(raw.replaceAll('applicationDate','missing'),{}),/date/);
});
test('checked page collectors publish no undated snow measurements',()=>{
 const norquay=Array.from({length:6},(_,i)=>`<div class="jet-toggle__label-text">Chair ${i} Chair <span class="lift-status is-${i<2?'open':'closed'}">`).join('');const r=p.parseNorquay(norquay,at);assert.equal(r.liftsOpen,2);assert.equal(r.timestampKind,'checked');assert.equal(r.updatedAt,at);assert.equal(r.newSnow24In,null);
 const massif=p.parseMassif('Remontées ouvertes 0 /8',at);assert.equal(massif.liftsOpen,0);assert.equal(massif.liftsTotal,8);assert.equal(massif.newSnow24In,null);assert.equal(massif.liftsTimestampKind,'checked');
});
test('Pico and Camelback preserve old source timestamps rather than refreshing observation dates',()=>{
 const pico=p.parsePico('Snow Report Updated November 15, 2026 10:44 AM 24 Hour 0" Open Lifts 0/7');assert.equal(pico.updatedAt,'2026-11-15T15:44:00.000Z');assert.equal(pico.liftsTotal,7);
 const camel=p.parseCamelback('Snow Report Updated: 10:15am, November 05, 2026 Base Depth in. Open Lifts 0 Lifts Past 24 Hours in.');assert.equal(camel.updatedAt,'2026-11-05T15:15:00.000Z');assert.equal(camel.baseDepthIn,null);assert.equal(camel.newSnow24In,null);
});

test('dated beginner-only narrative recovers a surface lift without borrowing the chairlift denominator',()=>{
 const config={sourceUrl:'https://official.example',timeZone:'America/Chicago',surfaceLiftName:'Flapjack Conveyor'};
 const html="Lifts Open 0 /9 Trails Primary 1 /58 Daily Mountain Report Operation update for Sunday, November 29, 2026 The Flapjack Conveyor will be operating today and tomorrow. We aren't quite riding chairlifts yet. Operating Hours: 9:00 AM – 4:00 PM Lifts 0 /9 Primary Trails 1 /58";
 const r=p.parseMidwest(html,config,'2026-11-30T03:00:00Z');assert.equal(r.liftsReportValue,1);assert.equal(r.liftsTotal,null);assert.equal(r.liftType,'surface');assert.equal(r.operatingStatus,'Surface lifts only');assert.equal(r.reportMessageUpdatedAt,'2026-11-29T06:00:00.000Z');assert.equal(r.baseDepthIn,null);assert.equal(r.newSnow24In,null);
 const stale=p.parseMidwest(html,config,'2026-12-01T07:00:00Z');assert.equal(stale.liftsReportValue,null);assert.notEqual(stale.operatingStatus,'Surface lifts only');
 const undated=p.parseMidwest(html.replace('Operation update for Sunday, November 29, 2026',''),config,'2026-11-30T03:00:00Z');assert.equal(undated.liftsReportValue,null);
});
test('Boyne scheduled lifts require a complete unique lift inventory and never use trail statuses',()=>{
 const header='Snow Report for Sunday, November 29, 2026, at 3:50 PM OPEN LIFTS 0 LIFTS OF 2 Open Trails 4 TRAILS OF 176 BASE DEPTH 0" SNOWFALL 0" Over Night Hours 10:00 AM - 4:00 PM';
 const row=(name,status)=>'<li><div><img alt="'+status+'" /></div><div>'+name+'</div></li>';
 const list='<h3>Lift Schedule</h3><ul>'+row('SuperQuad','Scheduled')+row('Skyline','Closed')+'</ul>';
 const r=p.parseBoyne(header+list,'America/New_York');assert.equal(r.liftsReportValue,1);assert.equal(r.operatingHours.label,'10:00 AM–4:00 PM');assert.equal(r.newSnow24In,null);
 assert.equal(p.parseBoyne(header+list.replace(row('Skyline','Closed'),''),'America/New_York').liftsReportValue,undefined);
 assert.equal(p.parseBoyne(header+list.replace('Skyline','SuperQuad'),'America/New_York').liftsReportValue,undefined);
 assert.equal(p.parseBoyne(header+'<h3>Trails</h3><ul>'+row('Trail','Scheduled')+'</ul>','America/New_York').liftsReportValue,undefined);
});
