"""Refresh terrain coverage from local assets; never requests external map data."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
def read(p):return json.loads((ROOT/p).read_text())
def write(p,d,ascii=False):(ROOT/p).write_text(json.dumps(d,indent=2,ensure_ascii=ascii)+'\n')
r=read('public/resorts.json')['resorts'];c=read('public/data/terrain-coverage.json');c['mappedResorts']=[x['id'] for x in r if x.get('map',{}).get('data')];c['pendingResorts']=[x['id'] for x in r if not x.get('map',{}).get('data')];c['utah']={'officialTerrainResorts':[x['id'] for x in r if '-ut-' in x['id'] and x.get('officialTerrain')],'pendingLocalMaps':[x['id'] for x in r if '-ut-' in x['id'] and not x.get('map',{}).get('data')]};c['colorado']={'officialTerrainResorts':[x['id'] for x in r if '-co-' in x['id'] and x.get('officialTerrain')],'pendingLocalMaps':[x['id'] for x in r if '-co-' in x['id'] and not x.get('map',{}).get('data')]};write('public/data/terrain-coverage.json',c)
c=read('public/data/coverage.json');c['mappedResorts']=sum(bool(x.get('map',{}).get('data')) for x in r);c['officialTrailMapLinks']=sum(bool(x.get('trailMap')) for x in r);write('public/data/coverage.json',c)
s=read('config/resort-services.json')
for x in r:
 if '-ut-' in x['id'] or '-co-' in x['id']:s['resorts'][x['id']]['availability']['terrain']='local-map' if x.get('map',{}).get('data') else 'official-map' if x.get('trailMap') else 'not-connected'
write('config/resort-services.json',s,True)
