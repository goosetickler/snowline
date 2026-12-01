// Three collections per Pacific day; camera discovery only on the morning run.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
function schedules(now){
 const offset=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'shortOffset'}).formatToParts(now).find(p=>p.type==='timeZoneName').value;
 return offset==='GMT-7'?['0 14 * * *','0 17 * * *','0 21 * * *']:['0 15 * * *','0 18 * * *','0 22 * * *'];
}
export function shouldCollect(event,schedule,now=new Date()){
 return (event==='workflow_dispatch'||event==='push')||event==='schedule'&&schedules(now).includes(schedule);
}
export function collectCameras(event,schedule,now=new Date()){
 return (event==='workflow_dispatch'||event==='push')||event==='schedule'&&schedule===schedules(now)[0];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const event=JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')),now=new Date();
 console.log('run='+shouldCollect(process.env.GITHUB_EVENT_NAME,event.schedule,now));
 console.log('cameras='+(collectCameras(process.env.GITHUB_EVENT_NAME,event.schedule,now)?'1':'0'));
}
