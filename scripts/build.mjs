import {readdir,readFile,mkdir,writeFile,rm} from 'node:fs/promises';
import path from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.geojson':'application/geo+json; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const assets={};
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())await walk(file);else assets['/'+path.relative('public',file).split(path.sep).join('/')]=[types[path.extname(file)]||'application/octet-stream',(await readFile(file)).toString('base64')];}}
await walk('public');
const reportSnapshots=JSON.parse(await readFile('config/report-snapshots.json','utf8'));
const serviceConfig=JSON.parse(await readFile('config/resort-services.json','utf8'));
assets['/services-config.js']=['application/javascript; charset=utf-8',Buffer.from('window.RESORT_SERVICES='+JSON.stringify(serviceConfig)+';').toString('base64')];await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
await writeFile('dist/server/index.js','const REPORT_SNAPSHOTS='+JSON.stringify(reportSnapshots)+';\nconst ASSETS='+JSON.stringify(assets)+';\nconst SERVICE_CONFIG='+JSON.stringify(serviceConfig)+';\n'+await readFile('worker/report-adapters.js','utf8')+'\n'+await readFile('worker/road-service.js','utf8')+'\n'+await readFile('worker/weather-service.js','utf8')+'\n'+await readFile('worker/services.js','utf8')+'\n'+await readFile('worker/index.js','utf8'));
await writeFile('dist/.openai/hosting.json',await readFile('.openai/hosting.json'));
console.log('Built Worker with '+Object.keys(assets).length+' bundled assets.');
