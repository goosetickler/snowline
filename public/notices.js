/* Message identity ignores source timestamps so routine report refreshes stay quiet. */
(()=>{
 const seen=new Map();
 function fingerprint(message){let h=2166136261;for(const c of String(message||'').replace(/\s+/g,' ').trim()){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(36)}
 function unread(id,message){const key='snowline-notice-v1-'+id;let value=seen.get(key);if(!value)try{value=localStorage.getItem(key)}catch{}return value!==fingerprint(message)}
 function markRead(id,message){const key='snowline-notice-v1-'+id,value=fingerprint(message);seen.set(key,value);try{localStorage.setItem(key,value)}catch{}}
 function roadAlert(value){return (value?.routes||[]).some(r=>r.chainStatus==='restrictions'||r.points?.length||(r.notices||[]).some(n=>{const t=String(n.text||'').trim();if(!t||/^(?:no (?:traffic |travel )?restrictions|no (?:chain controls|closures|incidents)|normal conditions|bare and dry|dry pavement)/i.test(t))return false;return /clos(?:ed|ure)|chain|restrict|delay|collision|crash|hazard|ice|icy|snow|flood|avalanche|construction|roadwork|wind|reduced visibility/i.test(t)}))}
 window.SnowlineNotices={fingerprint,unread,markRead,roadAlert};
})();
