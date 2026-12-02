(()=>{
const configKey='recall-cloud-config',sessionKey='recall-cloud-session';
let cfg={},auth=null,busy=false,timer=null;
try{cfg=JSON.parse(localStorage.getItem(configKey)||'{}');auth=JSON.parse(localStorage.getItem(sessionKey)||'null')}catch{}
const status=t=>{$('syncstatus').textContent=t};
$('syncurl').value=cfg.url||'';$('synckey').value=cfg.key||'';$('syncemail').value=cfg.email||'';
function persist(){localStorage.setItem(configKey,JSON.stringify(cfg));if(auth)localStorage.setItem(sessionKey,JSON.stringify(auth));else localStorage.removeItem(sessionKey)}
async function request(path,method='GET',body,token){
 const res=await fetch(cfg.url+path,{method,headers:{apikey:cfg.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!res.ok){let msg;try{const j=await res.json();msg=j.message||j.msg||j.error_description||j.error}catch{}throw Error(msg||'HTTP '+res.status)}
 return res.status===204?null:res.json().catch(()=>null);
}
async function token(){if(!auth)throw Error('Sign in first');if((auth.expires_at||0)<Date.now()/1000+90){auth=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:auth.refresh_token});persist()}return auth.access_token}
async function sync(){
 if(!auth||busy)return;busy=true;status('Synchronising…');
 try{
 const t=await token(),snapshot={...state.cards},keys=Object.keys(snapshot);
 for(let i=0;i<keys.length;i+=200){const payload=Object.fromEntries(keys.slice(i,i+200).map(k=>[k,snapshot[k]]));await request('/rest/v1/rpc/merge_recall_cards','POST',{payload},t)}
 const remote={cards:{}};let offset=0;
 for(;;){const rows=await request('/rest/v1/recall_cards?select=card_key,card&order=card_key&limit=200&offset='+offset,'GET',undefined,t);for(const row of rows)remote.cards[row.card_key]=row.card;if(rows.length<200)break;offset+=rows.length}
 state=mergeProgress(state,remote);recomputeTotals(state);localStorage.setItem('french-recall-v1',JSON.stringify(state));stats();status('Synced at '+new Date().toLocaleTimeString());
 }catch(e){status('Sync failed — local progress retained. '+e.message)}finally{busy=false}
}
window.cloudLinked=()=>!!auth;
window.queueProgressSync=()=>{if(auth){clearTimeout(timer);timer=setTimeout(sync,1500)}};
$('signin').onclick=async()=>{
 if(busy)return;
 try{
 const url=new URL($('syncurl').value.trim());if(url.protocol!=='https:'||!url.hostname.endsWith('.supabase.co')||url.pathname!=='/'||url.username||url.password||url.search||url.hash)throw Error('Enter your HTTPS Supabase project URL');
 const key=$('synckey').value.trim();if(!key)throw Error('Enter the publishable or anon key');if(key.startsWith('sb_secret_'))throw Error('Never use a secret key');if(key.split('.').length===3){try{if(JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='service_role')throw Error('Never use a service-role key')}catch(e){if(e.message.includes('service-role'))throw e}}
 if(auth)throw Error('Sign out before switching accounts');
 if(!confirm('Merge local study history into this account?'))return;
 cfg={url:url.origin,key,email:$('syncemail').value.trim()};
 auth=await request('/auth/v1/token?grant_type=password','POST',{email:cfg.email,password:$('syncpassword').value});$('syncpassword').value='';persist();await sync();
 }catch(e){status(e.message)}
};
$('syncnow').onclick=()=>auth?sync():status('Sign in first.');
$('signout').onclick=async()=>{if(busy)return;if(!confirm('Sign out? Local history remains on this device.'))return;clearTimeout(timer);auth=null;persist();status('Signed out. Local history retained.')};
window.addEventListener('online',sync);window.addEventListener('focus',sync);setInterval(sync,30000);if(auth)sync();
})();