import http from 'node:http';
import worker from '../dist/server/index.js';
const portIndex=process.argv.indexOf('--port');const port=Number(portIndex>=0?process.argv[portIndex+1]:process.env.PORT||5173);
http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://'+req.headers.host);const response=await worker.fetch(new Request(url,{method:req.method}),{}, {waitUntil:p=>p.catch(console.error)});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(error){console.error(error);res.writeHead(500);res.end('Preview error')}}).listen(port,'0.0.0.0',()=>console.log('Snowline preview on '+port));
