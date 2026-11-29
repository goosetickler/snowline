"""Rebuild verified Colorado maps offline from retained OSM snapshots."""
import json,subprocess,sys,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
manifest=json.loads((ROOT/'config/terrain-cache/colorado-manifest.json').read_text())
bounds=json.loads((ROOT/'config/terrain-bounds.json').read_text())
with tempfile.TemporaryDirectory() as tmp:
 for id,entry in manifest.items():
  snapshot=ROOT/'config/terrain-cache'/entry.get('snapshot',id.removeprefix('ikon-ut-')+'-2026-11-21.json')
  box=Path(tmp)/'bounds.json';filtered=Path(tmp)/'filtered.json'
  if entry.get('boundaryName'):
   subprocess.run([sys.executable,str(ROOT/'scripts/filter-terrain-boundary.py'),str(snapshot),entry['boundaryName'],str(filtered),str(box),id],check=True);snapshot=filtered
  else:box.write_text(json.dumps({id:bounds[id]}))
  subprocess.run([sys.executable,str(ROOT/'scripts/build-resort-terrain.py'),str(snapshot),str(box)],check=True)
subprocess.run([sys.executable,str(ROOT/'scripts/update-terrain-coverage.py')],check=True)
