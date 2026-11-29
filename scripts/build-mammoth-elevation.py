"""Build a small offline USGS elevation grid, masked around Mammoth's mapped ski features."""
import json
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
root=Path(__file__).resolve().parent.parent
meta=json.loads((root/'config/terrain-cache/mammoth-usgs-dem-source.json').read_text());im=Image.open(root/'config/terrain-cache/mammoth-usgs-dem.tif');w,h=im.size;west,south,east,north=meta['bounds'];mask=Image.new('L',(w,h));draw=ImageDraw.Draw(mask)
g=json.loads((root/'public/data/maps/mammoth-mountain.geojson').read_text())
for f in g['features']:
 pts=[((p[0]-west)/(east-west)*w,(north-p[1])/(north-south)*h) for p in f['geometry']['coordinates']];draw.line(pts,fill=255,width=5)
mask=mask.filter(ImageFilter.GaussianBlur(1.2));elev=[round(float(v)) for v in im.getdata()];assert all(2000<v<3600 for v in elev)
meta.update({'elevationsM':elev,'mask':list(mask.getdata()),'note':'Resampled bare-earth elevation (~50–70 m grid). Overlay limited to the vicinity of mapped ski features; not a resort boundary.'})
(root/'public/data/mammoth-elevation.json').write_text(json.dumps(meta,separators=(',',':'))+'\n');print(w,h,min(elev),max(elev))
