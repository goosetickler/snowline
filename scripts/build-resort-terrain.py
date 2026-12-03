"""Build small per-resort maps from a cached Overpass snapshot (no browser queries)."""
import argparse,collections,datetime,json,math,sys,re
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('snapshot',help='Cached Overpass JSON; this script never queries a public API')
parser.add_argument('bounds',nargs='?',default=str(ROOT/'config/terrain-bounds.json'))
parser.add_argument('--additions',help='Write only keyed resort patches to this file instead of editing resorts.json')
args=parser.parse_args()
raw=json.loads(Path(args.snapshot).read_text());boxes=json.loads(Path(args.bounds).read_text())
patches={}
ex_path=ROOT/'config/terrain-way-exclusions.json'
way_exclusions=json.loads(ex_path.read_text()) if ex_path.exists() else {}
exclusions=json.loads((ROOT/'config/terrain-exclusions.json').read_text())
directory=ROOT/'public/data/maps';directory.mkdir(exist_ok=True)
resorts=json.loads((ROOT/'public/resorts.json').read_text())
def length(coords):
 total=0
 for a,b in zip(coords,coords[1:]):
  lat1,lat2=map(math.radians,[a[1],b[1]]);dlat=lat2-lat1;dlon=math.radians(b[0]-a[0]);h=math.sin(dlat/2)**2+math.cos(lat1)*math.cos(lat2)*math.sin(dlon/2)**2;total+=6371*2*math.asin(min(1,math.sqrt(h)))
 return total
lift_types={'t-bar','chair_lift','gondola','cable_car','mixed_lift','t_bar','j_bar','platter','rope_tow','magic_carpet','drag_lift','funicular'}
for resort in resorts['resorts']:
 legacy_key=re.sub(r'^(?:ikon|epic)-[a-z]{2}-','',resort['id'])
 key=resort['id'] if resort['id'] in boxes else legacy_key
 if key not in boxes:continue
 if legacy_key=='mammoth-mountain':
  geo=json.loads((ROOT/'public/data/mammoth-trails.geojson').read_text());date=resort['terrain']['osmDate'];provider='OpenSkiData / OpenSkiMap.org';attribution="Data from OpenSkiData / OpenSkiMap.org, © OpenStreetMap contributors (ODbL), Skimap.org, Who’s On First, © Mapterhorn"
 else:
  w,s,e,n=boxes[key];features=[]
  for item in raw['elements']:
   if item['id'] in way_exclusions.get(key,[]):continue
   tags=item.get('tags',{});coords=[[round(p['lon'],6),round(p['lat'],6)] for p in item.get('geometry',[])];lift=tags.get('aerialway') in lift_types
   if any(any(boxes[other][0]<=x<=boxes[other][2] and boxes[other][1]<=y<=boxes[other][3] for x,y in coords) for other in exclusions.get(key,[]) if other in boxes):continue
   if len(coords)<2 or tags.get('area')=='yes' or not any(w<=x<=e and s<=y<=n for x,y in coords):continue
   if not lift and not any(t in tags.get('piste:type','').split(';') for t in ['downhill','snow_park']):continue
   if tags.get('disused')=='yes' or tags.get('abandoned')=='yes':continue
   name=tags.get('name') or tags.get('piste:name') or (('Lift '+tags['ref']) if lift and tags.get('ref') else 'Unnamed lift' if lift else 'Unnamed trail')
   features.append({'type':'Feature','properties':{'id':'way/'+str(item['id']),'name':name,'kind':'lift' if lift else 'trail','difficulty':tags.get('piste:difficulty','unrated'),'liftType':('t_bar' if tags.get('aerialway')=='t-bar' else tags.get('aerialway')) if lift else None},'geometry':{'type':'LineString','coordinates':coords}})
  date=raw['osm3s']['timestamp_osm_base'][:10];provider='OpenStreetMap';attribution='© OpenStreetMap contributors · ODbL';geo={'type':'FeatureCollection','features':features}
 if not geo['features']:
  print('No cached terrain geometry for '+resort['id']+'; leaving existing data unchanged',file=sys.stderr)
  continue
 geo.update({'source':provider,'license':'ODbL-1.0','attribution':attribution,'osmDate':date,'scope':'Mapped ski features in the resort vicinity; not live operating status'})
 path='./data/maps/'+key+'.geojson';(directory/(key+'.geojson')).write_text(json.dumps(geo,separators=(',',':'),ensure_ascii=False))
 trails=[f for f in geo['features'] if f['properties']['kind']=='trail'];lifts=[f for f in geo['features'] if f['properties']['kind']=='lift'];difficulty=collections.Counter()
 for f in trails:
  d=f['properties'].get('difficulty','other');d='advanced' if d in ['expert','freeride','extreme','advanced'] else d if d in ['easy','novice','intermediate'] else 'other';difficulty[d]+=1
 resort['terrain']={'runs':len(trails),'lifts':len(lifts),'lengthKm':round(sum(length(f['geometry']['coordinates']) for f in trails),2),'difficulty':dict(difficulty),'osmDate':date,'dataset':path,'provider':provider,'attribution':attribution}
 resort['map']={**resort.get('map',{}),'data':path}
 patches[resort['id']]={'terrain':resort['terrain'],'map':resort['map']}
 print(resort['name'],len(trails),len(lifts),resort['terrain']['lengthKm'],flush=True)
if args.additions:
 Path(args.additions).write_text(json.dumps(patches,indent=2,ensure_ascii=False)+'\n')
else:
 (ROOT/'public/resorts.json').write_text(json.dumps(resorts,indent=2,ensure_ascii=False)+'\n')
