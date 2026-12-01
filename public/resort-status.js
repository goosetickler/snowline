/* Winter status uses explicit reports or identified open ski trails, never bare lift counts. */
(()=>{
 const MAX_REPORT_AGE=86400000;
 function resolve(config,report,now=Date.now()){
  const snapshot=report?.snapshotStatus,snapshotAge=now-Date.parse(snapshot?.checkedAt);
 if(snapshot&&!report?.refreshFailed&&snapshotAge>=-300000&&snapshotAge<MAX_REPORT_AGE&&['open','preview','limited','temporary-closed','preseason','season-closed','closed'].includes(snapshot.state))return {...snapshot};
 const season=config.seasonStatus,age=now-Date.parse(report?.updatedAt),fresh=age>=-300000&&age<MAX_REPORT_AGE;
  const reportPlanFresh=!report?.refreshFailed&&now-Date.parse(report?.statusUpdatedAt)>=-300000&&now-Date.parse(report?.statusUpdatedAt)<MAX_REPORT_AGE,plan=reportPlanFresh&&report?.openingDateTba?null:((reportPlanFresh&&report?.nextOpeningDate)||season?.openingDate),plannedFuture=(reportPlanFresh&&report?.nextOpeningDate||season?.openingKind!=='projected')&&plan&&/^\d{4}-\d{2}-\d{2}$/.test(plan)&&plan>new Date(now).toISOString().slice(0,10);
  const dateLabel=plan?new Date(plan+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):'';
  const result=(state,label,sourceUrl,checkedAt,note='')=>({state,label,sourceUrl,checkedAt,note});
  const statusAge=now-Date.parse(report?.statusUpdatedAt||report?.updatedAt),statusFresh=statusAge>=-300000&&statusAge<(/^season open$/i.test(report?.operatingStatus||'')?172800000:MAX_REPORT_AGE)&&!report?.refreshFailed;
  const raw=statusFresh&&(!report?.statusValidUntil||now<Date.parse(report.statusValidUntil))?String(report?.operatingStatus||'').trim():'';
  if(raw){
   const url=report.statusSourceUrl||report.sourceUrl,date=report.statusUpdatedAt||report.updatedAt;
   if(/^conflicting reports$/i.test(raw))return result('unknown','Status needs confirmation',url,date,report.operatingStatusNote||'Official sources disagree; confirm with the resort.');
   if(/^jib park only$/i.test(raw))return result('limited','Jib park only',url,date,report.operatingStatusNote||'Limited pop-up park; main ski areas are not open.');
   if(/^surface lifts only$/i.test(raw))return result('limited','Beginner terrain only',url,date,report.operatingStatusNote||'Surface lift only; chairlifts are not operating.');
   if(/^hike-only$/i.test(raw))return result('limited','Hike-only · no lifts',url,date,report.operatingStatusNote||'Lift-served skiing is not open.');
   if(/^season open$/i.test(raw))return result('open',statusAge>=MAX_REPORT_AGE?'Season open · last report':'Season open',url,date,'Winter season confirmed; daily lift operations may change.');
   if(/^open$/i.test(raw))return result(/preview\s+weekend/i.test(report.reportMessage||'')?'preview':'open',/preview\s+weekend/i.test(report.reportMessage||'')?'Preview open':'Open · reported',url,date);
   if(/temporarily\s+closed|on hold|delayed/i.test(raw))return result('temporary-closed','Temporarily closed'+(report.openingDateEstimated&&plannedFuture?' · est. reopen '+dateLabel:''),url,date,report.operatingStatusNote||'');
   if(/pre.?season|not yet open/i.test(raw)||(/closed/i.test(raw)&&plannedFuture))return result('preseason',(report.openingDateTba?'Opening date TBA':report.openingDateEstimated&&plannedFuture?'Estimated opening · '+dateLabel:'Preseason'+(plannedFuture&&dateLabel?' · '+dateLabel:'')),url,date,report.operatingStatusNote||'Opening date is tentative.');
   if(/closed.*(?:end|season)/i.test(raw))return result('season-closed','Season closed',url,date);
   if(/^closed$/i.test(raw))return result('closed','Closed · reported',url,date);
  }
  const checked=Date.parse(season?.checkedAt),expires=Date.parse(season?.validUntil),verified=checked<=now+300000&&expires>now;
  if(verified){
   if(season.openingKind==='projected'&&plan)return result('projected','Projected opening · '+dateLabel,season.sourceUrl,season.checkedAt,'OnTheSnow projection; not a confirmed opening or operating status.');
   if(season.openingTba)return result('unknown','Opening date TBA',season.sourceUrl,season.checkedAt,'No opening date announced on the pass list.');
   if(season.openingKind==='tentative'&&plan&&!plannedFuture)return result('unknown','Opening unconfirmed',season.sourceUrl,season.checkedAt,'Last tentative opening: '+dateLabel+'. Check current resort operations.');
   if(season.state==='open')return result('open','Season open',season.sourceUrl,season.checkedAt,'Season opening confirmed; daily operations may change.');
   if(season.state==='preseason'&&(!plan||plannedFuture))return result('preseason','Preseason'+(plannedFuture&&dateLabel?' · '+dateLabel:''),season.sourceUrl,season.checkedAt,plan?'Opening date is tentative.':'Opening date not announced.');
   if(season.state==='temporary-closed')return result('temporary-closed','Temporarily closed'+(season.estimatedReopening&&plannedFuture?' · est. reopen '+dateLabel:''),season.sourceUrl,season.checkedAt,season.note||'');
  }
  return result('unknown','Status unconfirmed',config.report?.sourceUrl,null,report?.liftsOpen>0?'Lift count is reported; current lift-served skiing is not yet confirmed.':plan?'Last announced opening: '+dateLabel+' (tentative).':'Check the official resort report.');
 }
 globalThis.SnowlineStatus={resolve};
})();
