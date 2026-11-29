"""Isolate cached OSM ways using an explicitly named winter-sport boundary."""
import json,sys,math
from pathlib import Path
snapshot,name,outfile,boundsfile,resortid=sys.argv[1:]
r=json.loads(Path(snapshot).read_text());polys=[e for e in r['elements'] if e.get('tags',{}).get('landuse')=='winter_sports' and e.get('tags',{}).get('name')==name]
assert len(polys)==1,'Expected one named resort boundary'
poly=[(p['lon'],p['lat']) for p in polys[0]['geometry']];assert poly[0]==poly[-1]
def inside(x,y):
 hit=False
 for (a,b),(c,d) in zip(poly,poly[1:]):
  if (b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a:hit=not hit
 return hit
def mid(g):
 # Midpoint by approximate ground distance rather than vertex density.
 c=[(p['lon'],p['lat']) for p in g];ds=[math.hypot((b[0]-a[0])*math.cos(math.radians(a[1])),b[1]-a[1]) for a,b in zip(c,c[1:])];half=sum(ds)/2
 for a,b,d in zip(c,c[1:],ds):
  if half<=d and d:return (a[0]+(b[0]-a[0])*half/d,a[1]+(b[1]-a[1])*half/d)
  half-=d
 return c[0]
r['elements']=[e for e in r['elements'] if e.get('tags',{}).get('landuse')!='winter_sports' and len(e.get('geometry',[]))>=2 and inside(*mid(e['geometry']))]
Path(outfile).write_text(json.dumps(r));b=[min(x for x,y in poly),min(y for x,y in poly),max(x for x,y in poly),max(y for x,y in poly)];Path(boundsfile).write_text(json.dumps({resortid:b}));print(name,len(r['elements']),'ways; boundary',polys[0]['id'],b)
