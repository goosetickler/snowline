// UTC triggers avoid relying on GitHub timezone extensions. Only one collects.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
export function shouldCollect(event,schedule,now=new Date()){
 if(event==='workflow_dispatch')return true;
 if(event!=='schedule')return false;
 const offset=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'shortOffset'}).formatToParts(now).find(p=>p.type==='timeZoneName').value;
 return schedule===(offset==='GMT-7'?'30 13 * * *':'30 14 * * *');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const event=JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8'));
 console.log('run='+shouldCollect(process.env.GITHUB_EVENT_NAME,event.schedule));
}
