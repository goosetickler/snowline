function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})}
export default {async fetch(request,env,ctx){
 const url=new URL(request.url),isRoad=/^\/api\/resorts\/[^/]+\/roads$/.test(url.pathname);
 const origin=request.headers.get('Origin');
 const allowedOrigin=origin==='https://goosetickler.github.io';
 const cors=response=>{
  if(!isRoad||!allowedOrigin)return response;
  const headers=new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin',origin);
  headers.set('Access-Control-Allow-Methods','GET, HEAD, OPTIONS');
  headers.set('Access-Control-Max-Age','600');
  headers.append('Vary','Origin');
  return new Response(request.method==='HEAD'?null:response.body,{status:response.status,headers});
 };
 if(isRoad&&origin&&!allowedOrigin&&origin!==url.origin)return new Response('Origin not allowed',{status:403});
 if(request.method==='OPTIONS'&&isRoad&&allowedOrigin)return cors(new Response(null,{status:204}));
 if(!['GET','HEAD'].includes(request.method))return cors(new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD, OPTIONS'}}));
 if((url.pathname.startsWith('/api/resorts/')||url.pathname==='/api/reports')){const result=await resortServices.handle(request,ctx,env);if(result)return cors(result);}
 if(url.pathname==='/api/mammoth-report'){url.pathname='/api/resorts/ikon-ca-mammoth-mountain/report';return resortServices.handle(new Request(url,request),ctx);}
 const key=url.pathname==='/'?'/index.html':url.pathname,asset=ASSETS[key];
 if(!asset)return new Response('Not found',{status:404});
 const bytes=Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0));
 return new Response(request.method==='HEAD'?null:bytes,{headers:{'content-type':asset[0],'cache-control':key.startsWith('/vendor/')?'public, max-age=86400':'no-cache','x-content-type-options':'nosniff'}});
}};
