function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})}
export default {async fetch(request,env,ctx){
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 const url=new URL(request.url);
 if((url.pathname.startsWith('/api/resorts/')||url.pathname==='/api/reports')){const result=await resortServices.handle(request,ctx,env);if(result)return result;}
 if(url.pathname==='/api/mammoth-report'){url.pathname='/api/resorts/ikon-ca-mammoth-mountain/report';return resortServices.handle(new Request(url,request),ctx);}
 const key=url.pathname==='/'?'/index.html':url.pathname,asset=ASSETS[key];
 if(!asset)return new Response('Not found',{status:404});
 const bytes=Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0));
 return new Response(request.method==='HEAD'?null:bytes,{headers:{'content-type':asset[0],'cache-control':key.startsWith('/vendor/')?'public, max-age=86400':'no-cache','x-content-type-options':'nosniff'}});
}};
