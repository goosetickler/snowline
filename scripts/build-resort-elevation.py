"""Build a masked offline elevation grid from a cached USGS 3DEP export.
Usage: python scripts/build-resort-elevation.py <dem.tif> <source.json> <trails.geojson> <output.json>
Download the source metadata's requestUrl to reproduce the cached TIFF.
"""
import json,sys,math
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
dem_path,source_path,trails_path,out_path=sys.argv[1:]
meta=json.loads(Path(source_path).read_text())
im=Image.open(dem_path)
w,h=im.size
assert (w,h)==(meta['width'],meta['height']),'DEM dimensions do not match source metadata'
west,south,east,north=meta['bounds']
mask=Image.new('L',(w,h))
draw=ImageDraw.Draw(mask)
geo=json.loads(Path(trails_path).read_text())
for f in geo['features']:
 pts=[((p[0]-west)/(east-west)*(w-1),(north-p[1])/(north-south)*(h-1))for p in f['geometry']['coordinates']]
 assert all(0<=x<w and 0<=y<h for x,y in pts),'Trail outside DEM bounds'
 draw.line(pts,fill=255,width=5)
mask=mask.filter(ImageFilter.GaussianBlur(1.2))
elev=[round(float(v))for v in im.getdata()]
assert all(math.isfinite(v)and -500<v<9000 for v in elev),'Invalid DEM samples'
meta.update({'elevationsM':elev,'mask':list(mask.getdata()),'note':'Resampled bare-earth elevation. Overlay limited to the vicinity of mapped ski features; not a resort boundary.'})
Path(out_path).write_text(json.dumps(meta,separators=(',',':'))+'\n')
print(w,h,min(elev),max(elev))
