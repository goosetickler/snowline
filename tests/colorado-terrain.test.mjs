import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const resorts=read('public/resorts.json').resorts;
const names=id=>read('public/'+resorts.find(r=>r.id===id).map.data.replace('./','')).features.map(f=>f.properties.name);
test('Colorado maps retain attribution, valid geometry and consistent counts',()=>{
 for(const r of resorts.filter(r=>r.id.includes('-co-')&&r.map?.data)){
  const g=read('public/'+r.map.data.replace('./',''));
  assert.equal(g.license,'ODbL-1.0');assert.ok(g.attribution.includes('OpenStreetMap'));
  assert.equal(r.terrain.runs,g.features.filter(f=>f.properties.kind==='trail').length);
  assert.equal(r.terrain.lifts,g.features.filter(f=>f.properties.kind==='lift').length);
  assert.equal(new Set(g.features.map(f=>f.properties.id)).size,g.features.length);
  assert.ok(g.features.every(f=>f.geometry.coordinates.length>=2&&f.geometry.coordinates.every(p=>p.every(Number.isFinite))));
 }
});
test('Breck includes newer northern lifts without neighboring Copper lifts',()=>{
 const n=names('epic-co-breckenridge');
 for(const lift of ['Kensho SuperChair','Zendo Chair','Freedom Superchair','Imperial SuperChair'])assert.ok(n.includes(lift),lift);
 for(const lift of ['Super Bee','Resolution','Alpine'])assert.ok(!n.includes(lift),lift);
 assert.ok(names('epic-co-vail').includes('Gondola One'));
 assert.ok(names('ikon-co-copper-mountain-resort').includes('Super Bee'));
 assert.ok(!names('ikon-co-copper-mountain-resort').includes('Kensho SuperChair'));
});
test('first Colorado terrain totals have official source and map links',()=>{
 for(const id of ['epic-co-vail','epic-co-breckenridge','ikon-co-copper-mountain-resort','ikon-co-winter-park-resort']){
 const r=resorts.find(r=>r.id===id);assert.equal(r.officialTerrain.stats.length,3);assert.ok(r.officialTerrain.sourceUrl.startsWith('https://'));assert.ok(r.trailMap.startsWith('https://'));
 }
});

test('all Colorado resorts expose official terrain info and official map fallback',()=>{
 const co=resorts.filter(r=>r.id.includes('-co-'));assert.equal(co.length,15);
 for(const r of co){assert.ok(r.officialTerrain.stats.length>=2,r.id);assert.ok(r.trailMap?.startsWith('https://'),r.id);}
});
test('Aspen group maps keep neighboring resort lift inventories separate',()=>{
 assert.ok(names('ikon-co-aspen-mountain').includes('Silver Queen'));
 assert.ok(!names('ikon-co-aspen-mountain').includes('Cloud Nine'));
 assert.ok(names('ikon-co-aspen-highlands').includes('Cloud Nine'));
 assert.ok(!names('ikon-co-aspen-highlands').includes('Summit Express'));
 assert.ok(names('ikon-co-buttermilk').includes('Tiehack Express'));
 assert.ok(!names('ikon-co-buttermilk').includes('Silver Queen'));
 assert.ok(names('ikon-co-snowmass').includes('Elk Camp Gondola'));
 assert.ok(!names('ikon-co-snowmass').includes('Tiehack Express'));
});
test('Keystone excludes A-Basin and includes Bergman expansion lift',()=>{
 const n=names('epic-co-keystone');assert.ok(n.includes('Bergman Express'));assert.ok(n.includes('River Run Gondola'));assert.ok(!n.includes('Black Mountain Express'));assert.ok(!n.includes('Pallavicini'));
 const b=names('epic-co-beaver-creek');assert.ok(b.includes('Arrow Bahn Express Lift'));assert.ok(b.includes('Mccoy Park Express Lift'));assert.ok(!b.includes('Gondola One'));
});
test('all 15 Colorado integrated maps are connected and listed in coverage',()=>{
 const co=resorts.filter(r=>r.id.includes('-co-'));for(const r of co)assert.ok(r.map?.data,r.id);
 const c=read('public/data/terrain-coverage.json');assert.equal(c.colorado.pendingLocalMaps.length,0);
 assert.equal(c.colorado.officialTerrainResorts.length,15);
 const n=names('ikon-co-steamboat');for(const lift of ['Mahogany Ridge Express','Wild Blue Gondola I','Wild Blue Gondola II'])assert.ok(n.includes(lift));
 assert.ok(!n.includes('Howelsen Hill'));assert.ok(!n.includes('Howelsen Chair'));
 assert.ok(names('ikon-co-eldora-mountain-resort').includes('Alpenglow'));
 assert.ok(names('epic-co-telluride').includes('Gold Hill Express'));
 assert.ok(names('epic-co-crested-butte').includes('Silver Queen Express Lift'));assert.ok(names('epic-co-crested-butte').includes('The High Lift'));assert.ok(names('epic-co-crested-butte').includes('North Face Lift'));
});
