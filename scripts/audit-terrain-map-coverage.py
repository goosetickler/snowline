import json,pathlib,collections,os,sys
root=pathlib.Path(__file__).resolve().parent.parent;os.chdir(root);rs=json.load(open('public/resorts.json'))['resorts'];cs=json.load(open('config/resort-services.json'))['resorts'];rows=[]
for r in rs:
 m=r.get('map',{}).get('data');t=r.get('terrain');facts=r.get('officialTerrain');issues=[];count=0;lift=0;run=0;named=0
 if m:
  f=root/'public'/m.removeprefix('./')
  try:
   g=json.loads(f.read_text());features=g['features'];count=len(features);lift=sum(x.get('properties',{}).get('kind')=='lift' for x in features);run=sum(x.get('properties',{}).get('kind') in ('run','trail') for x in features);named=sum(bool(x.get('properties',{}).get('name')) for x in features)
   if not count:issues.append('Empty local geometry')
   if any(not x.get('geometry',{}).get('coordinates') for x in features):issues.append('Missing geometry coordinates')
  except Exception as e:issues.append('Local map missing/unreadable: '+str(e))
  if not t:issues.append('Map exists but terrain summary missing')
 if t:
  if not isinstance(t.get('difficulty'),dict):issues.append('Terrain renderer difficulty counts unavailable')
  if not t.get('dataset'):issues.append('Terrain source dataset missing')
 if facts and (not facts.get('stats') or not facts.get('sourceUrl')):issues.append('Official terrain facts incomplete')
 rows.append({'id':r['id'],'name':r['name'],'region':r['state'],'country':r['country'],'terrainPanelEnabled':True,'terrainDataEnabled':bool(t or facts),'mappedTerrain':bool(t),'officialTerrainFacts':bool(facts),'officialTerrainSource':facts.get('sourceUrl') if facts else None,'localMap':bool(m),'mapPath':m,'features':count,'liftFeatures':lift,'runFeatures':run,'namedFeatures':named,'officialTrailMap':r.get('trailMap'),'needsAssembly':not bool(m),'needsOfficialMapLink':not bool(r.get('trailMap')),'operatingTerrainStatusEnabled':bool(r.get('terrainAvailability',{}).get('operatingStatus',False)),'issues':issues})
a={'summary':{'resorts':len(rows),'terrainPanelEnabled':len(rows),'terrainDataEnabled':sum(r['terrainDataEnabled'] for r in rows),'mappedTerrain':sum(r['mappedTerrain'] for r in rows),'officialTerrainFacts':sum(r['officialTerrainFacts'] for r in rows),'localMaps':sum(r['localMap'] for r in rows),'needsAssembly':sum(r['needsAssembly'] for r in rows),'officialMapLinks':sum(bool(r['officialTrailMap']) for r in rows),'missingOfficialMapLinks':sum(r['needsOfficialMapLink'] for r in rows),'assetIssues':sum(bool(r['issues']) for r in rows)},'resorts':rows};pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'config/audits/terrain-map-audit.json').write_text(json.dumps(a,indent=2));print(a['summary']);print('ISSUES',[(r['name'],r['issues']) for r in rows if r['issues']]);print('pending by region',dict(collections.Counter(r['region'] for r in rows if r['needsAssembly'])))
