// Optional public Worker origin, e.g. https://snowline-api.example.workers.dev
// Empty means static-only hosting: maps and directory work; live API panels use their unavailable states.
window.SNOWLINE_API_BASE = '';
if (window.SNOWLINE_API_BASE) {
 const nativeFetch=window.fetch.bind(window),apiPath=new URL('api/',document.baseURI).pathname;
 window.fetch=(input,options)=>{
  const requested=new URL(typeof input==='string'?input:input.url,document.baseURI);
  if(requested.origin===location.origin&&requested.pathname.startsWith(apiPath)){
   const target=new URL('api/'+requested.pathname.slice(apiPath.length),window.SNOWLINE_API_BASE.replace(/\/?$/,'/'));
   target.search=requested.search;
   return nativeFetch(target,options);
  }
  return nativeFetch(input,options);
 };
}
