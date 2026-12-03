/* Live road requests use the protected-key backend; weather and report snapshots stay local. */
(()=>{
 const backend='https://snowline-california.mkrystek.chatgpt.site',pending=new Map();
 async function load(id){
  const config=window.RESORT_SERVICES?.resorts[id]?.roads;
  if(!config)throw Error('Road service not configured');
  const useRemote=window.SnowlineStatic?.enabled();
  if(useRemote&&config.provider==='link')return window.SnowlineStatic.roads(id);
  if(pending.has(id))return pending.get(id);
  const path='/api/resorts/'+encodeURIComponent(id)+'/roads';
  const url=useRemote?backend+path:new URL('.'+path,location.href).href;
  const task=(async()=>{
   const response=await fetch(url,{method:'GET',credentials:useRemote?'omit':'same-origin',headers:{Accept:'application/json'},signal:AbortSignal.timeout(28000),cache:'no-store'});
   if(!response.ok)throw Error('Live road service unavailable');
   const value=await response.json();
   if(value.resortId!==id||!Array.isArray(value.routes))throw Error('Invalid road report');
   return value;
  })().finally(()=>pending.delete(id));
  pending.set(id,task);return task;
 }
 window.SnowlineRoadAPI={load};
})();

