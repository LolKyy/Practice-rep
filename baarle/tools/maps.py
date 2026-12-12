"""Rebuild local map layers from the stored UTM 31N geometry."""
from pathlib import Path
import json
import shapely as s
root=Path(__file__).resolve().parents[1]
data=root/'tools'/'data'
m=s.from_wkb((data/'border').read_bytes())
buildings=s.from_wkb((data/'houses').read_bytes())
def path(r):
    return 'M'+' '.join('%.1f,%.1f'%(540+(x-634070)*.77,900-(y-5700510)*.77) for x,y in r.coords)+'Z'
border=''.join(path(p.exterior)+''.join(path(i) for i in p.interiors) for p in m.geoms)
houses=''.join(path(p.exterior) for p in buildings.geoms if p.area>4)
target=root/'public'/'ink.svg'
svg=target.read_text()
prefix,suffix=svg.split('<defs>')[0],svg.split('<pattern')[1]
target.write_text(prefix+f'<defs><path id="b" fill-rule="evenodd" d="{border}"/><path id="h" d="{houses}"/><pattern'+suffix)
geo=root/'geo.json'
d=json.loads(geo.read_text())
d['holes']=[path(r) for p in m.geoms if p.bounds[1]>5699000 for r in p.interiors]
d['isles']=[path(p.exterior) for p in m.geoms if p.bounds[1]>5699000]
assert len(d['holes'])==7
geo.write_text(json.dumps(d))
